import pandas as pd
import numpy as np
import joblib
import os
import re
from collections import Counter
from sklearn.decomposition import TruncatedSVD
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
import sklearn.cluster as cluster
import sys

# Robust Model Import
try:
    from xgboost import XGBClassifier
    XGB_AVAILABLE = True
except (ImportError, OSError) as e:
    print(f"Warning: XGBoost could not be loaded ({e}).")
    XGB_AVAILABLE = False
    from sklearn.ensemble import GradientBoostingClassifier

class BioController:
    def __init__(self):
        self.df = None
        self.pca = TruncatedSVD(n_components=2) # Efficient SVD for sparse data
        
        # Models
        self.xgb_model = None
        self.lr_model = LogisticRegression(max_iter=1000) 
        self.proxy_model = KNeighborsClassifier(n_neighbors=5) # For decision landscape
        
        self.model = None # Active model
        self.model_type = "XGBoost" 
            
        self.vectorizer = None # Not used in new manual vectorization logic
        self.all_kmers = [] # Vocabulary for vectorization
        self.label_encoder = LabelEncoder()
        self.classes_ = None
        
        self.k = 4 # Default k-mer size

    def load_csv(self, filepath):
        """Loads CSV and returns preview and columns."""
        try:
            self.df = pd.read_csv(filepath)
            self.df = self.df.dropna(how='all')
            return True, self.df.head(), self.df.columns.tolist()
        except Exception as e:
            return False, str(e), []

    def parse_fastq(self, file_content):
        """
        Parses FASTQ content (string) and extracts sequences.
        Returns a DataFrame with 'sequence' and placeholder 'class'.
        """
        sequences = []
        lines = file_content.strip().split('\n')
        # FASTQ format: 4 lines per record. Line 2 is sequence.
        for i in range(1, len(lines), 4):
            if i < len(lines):
                seq = lines[i].strip()
                if seq:
                    sequences.append(seq)
        
        df = pd.DataFrame({'sequence': sequences})
        df['class'] = 'Unknown_FASTQ' # Placeholder for unsupervised analysis
        return df

    def detect_columns(self):
        if self.df is None: return None, None
        cols = self.df.columns.tolist()
        seq, cls = None, None
        for c in cols:
            if 'seq' in c.lower() and not seq: seq = c
            if any(x in c.lower() for x in ['class', 'tax', 'label']) and not cls: cls = c
        return seq, cls

    # --- Custom Vectorization Logic (Normalized) ---
    def _clean_sequence(self, seq):
        if pd.isna(seq): return ""
        seq = str(seq).upper()
        # Keep only ACGTU
        seq = re.sub(r"[^ACGTU]", "", seq)
        return seq

    def _get_kmer_counts(self, seq):
        return Counter(seq[i:i+self.k] for i in range(len(seq)-self.k+1))

    def _vectorize_seq(self, seq, vocabulary):
        counts = self._get_kmer_counts(seq)
        total = sum(counts.values()) + 1e-8
        return [counts.get(k, 0) / total for k in vocabulary]

    def process_and_train(self, seq_col, class_col, k=4, model_type='XGBoost'):
        """
        1. Custom Vectorization (Normalized Freq, Optimized with CountVectorizer).
        2. Trains selected model on 80% split (IF >1 CLASS).
        3. Projects data to 2D using PCA.
        4. Runs UNCOMPROMISED CLUSTERING (HDBSCAN).
        5. Returns metrics, processed DF.
        """
        if self.df is None: raise ValueError("No data")
        self.model_type = model_type
        self.k = k
        
        print("\n--- Starting Analysis Pipeline ---")
        print("Step 1/5: Cleaning and filtering sequences...")
        # 1. Feature Extraction (Custom Logic)
        sequences_raw = self.df[seq_col].astype(str).tolist()
        # Clean sequences
        sequences_all = [self._clean_sequence(s) for s in sequences_raw]
        # Filter too short
        valid_indices = [i for i, s in enumerate(sequences_all) if len(s) >= k]
        sequences_all = [sequences_all[i] for i in valid_indices]
        labels_all = [str(self.df[class_col].iloc[i]) for i in valid_indices]
        
        # Keep full labels for biodiversity calculations
        print("Step 2/5: Calculating biodiversity metrics on full dataset...")
        shannon, richness = self.calculate_biodiversity_metrics(labels_all)
        
        # Downsample for dashboard speed and responsiveness if dataset is large
        max_samples = 2000
        if len(sequences_all) > max_samples:
            print(f"  Dataset has {len(sequences_all)} rows. Downsampling to {max_samples} for fast visualization & model training...")
            np.random.seed(42)
            sample_indices = np.random.choice(len(sequences_all), max_samples, replace=False)
            sequences = [sequences_all[i] for i in sample_indices]
            labels = [labels_all[i] for i in sample_indices]
        else:
            sequences = sequences_all
            labels = labels_all

        print(f"Step 3/5: Vectorizing {len(sequences)} sequences using {k}-mers...")
        from sklearn.feature_extraction.text import CountVectorizer
        
        # Fast k-mer counting using scikit-learn's CountVectorizer
        vectorizer = CountVectorizer(analyzer=lambda s: [s[i:i+k] for i in range(len(s)-k+1)])
        X_sparse = vectorizer.fit_transform(sequences)
        self.all_kmers = vectorizer.get_feature_names_out().tolist()
        
        # Convert to relative frequencies
        X = X_sparse.toarray()
        row_sums = X.sum(axis=1, keepdims=True) + 1e-8
        X = X / row_sums
        
        # Check class diversity
        unique_labels = list(set(labels))
        is_supervised_possible = len(unique_labels) >= 2
        
        y_train = []
        y_test = []
        acc, f1, conf_mat = 0.0, 0.0, None
        whole_preds_code = np.zeros(len(labels), dtype=int)
        confidences = np.zeros(len(labels))

        if is_supervised_possible:
            print(f"Step 4/5: Training AI model ({model_type}) on {len(unique_labels)} classes...")
            # 2. Train/Test Split
            X_train, X_test, y_train_raw, y_test_raw = train_test_split(X, labels, test_size=0.2, random_state=42)
            
            # Robustness Check
            train_unique = set(y_train_raw)
            if len(train_unique) < 2:
                print("Warning: Training split has <2 classes. Aborting supervised training.")
                is_supervised_possible = False
            else:
                y_train = self.label_encoder.fit_transform(y_train_raw)
                self.classes_ = self.label_encoder.classes_
                
                # Align test set encoding 
                train_classes = set(self.classes_)
                test_mask = [y in train_classes for y in y_test_raw]
                X_test_filtered = X_test[test_mask]
                y_test_filtered_raw = np.array(y_test_raw)[test_mask]
                
                if len(y_test_filtered_raw) > 0:
                    y_test = self.label_encoder.transform(y_test_filtered_raw)
                else:
                    y_test = []
                    
                # 3. Model Training
                if model_type == 'Logistic Regression':
                    self.model = self.lr_model
                    self.model.fit(X_train, y_train)
                elif model_type == 'Ensemble':
                    self.lr_model.fit(X_train, y_train)
                    if XGB_AVAILABLE:
                        # Reduced estimators/depth to ensure fast training
                        self.xgb_model = XGBClassifier(
                            n_estimators=100, 
                            max_depth=5, 
                            learning_rate=0.1,
                            eval_metric="mlogloss",
                            use_label_encoder=False
                        )
                        self.xgb_model.fit(X_train, y_train)
                    else:
                        self.xgb_model = GradientBoostingClassifier(n_estimators=50, max_depth=4, random_state=42)
                        self.xgb_model.fit(X_train, y_train)
                    self.model = None 
                else: # XGBoost
                    if XGB_AVAILABLE:
                        # Reduced estimators/depth to ensure fast training
                        self.model = XGBClassifier(
                            n_estimators=100, 
                            max_depth=5, 
                            learning_rate=0.1,
                            eval_metric="mlogloss",
                            use_label_encoder=False
                        )
                    else:
                        self.model = GradientBoostingClassifier(n_estimators=50, max_depth=4, random_state=42)
                    self.model.fit(X_train, y_train)
                
                # Evaluate
                if len(y_test) > 0:
                    if model_type == 'Ensemble':
                        p1 = self.lr_model.predict_proba(X_test_filtered)
                        p2 = self.xgb_model.predict_proba(X_test_filtered)
                        probs = (p1 + p2) / 2
                        preds = np.argmax(probs, axis=1)
                    else:
                        preds = self.model.predict(X_test_filtered)
                        
                    acc = accuracy_score(y_test, preds)
                    f1 = f1_score(y_test, preds, average='weighted')
                    conf_mat = confusion_matrix(y_test, preds)
                    
                # Full Predictions
                if model_type == 'Ensemble':
                    full_p1 = self.lr_model.predict_proba(X)
                    full_p2 = self.xgb_model.predict_proba(X)
                    full_probs = (full_p1 + full_p2) / 2
                    whole_preds_code = np.argmax(full_probs, axis=1)
                    confidences = np.max(full_probs, axis=1)
                else:
                    whole_preds_code = self.model.predict(X)
                    if hasattr(self.model, "predict_proba"):
                        confidences = np.max(self.model.predict_proba(X), axis=1)
                    else:
                        confidences = np.ones(len(whole_preds_code))

        if not is_supervised_possible:
            print("Step 4/5: Skipping model training (insufficient class diversity)...")
            self.classes_ = np.array(unique_labels)
            self.label_encoder.fit(unique_labels)
            whole_preds_code = np.zeros(len(labels), dtype=int)
            confidences = np.zeros(len(labels))

        print("Step 5/5: Running Dimensionality Reduction (PCA) and Clustering...")
        # 4. Dimensionality Reduction
        pca_coords = self.pca.fit_transform(X)
        
        # Prepare Result DF
        plot_df = pd.DataFrame(pca_coords, columns=['x', 'y'])
        plot_df['label'] = labels
        plot_df['prediction_code'] = whole_preds_code
        if is_supervised_possible:
            plot_df['predicted_label'] = self.label_encoder.inverse_transform(whole_preds_code)
        else:
            plot_df['predicted_label'] = "Unknown" 

        plot_df['is_correct'] = plot_df['label'] == plot_df['predicted_label']
        plot_df['confidence'] = confidences
        
        if is_supervised_possible:
            self.proxy_model.fit(pca_coords, whole_preds_code)

        # 5. UNSUPERVISED LEARNING (HDBSCAN)
        try:
            hdb = cluster.HDBSCAN(min_cluster_size=5, min_samples=3)
            cluster_labels = hdb.fit_predict(pca_coords)
        except AttributeError:
             db = cluster.DBSCAN(eps=0.5, min_samples=5)
             cluster_labels = db.fit_predict(pca_coords)
             
        plot_df['cluster_id'] = cluster_labels
        
        anom_idx = np.where(confidences < 0.6)[0]
        plot_df['is_anomaly'] = False
        plot_df.iloc[anom_idx, plot_df.columns.get_loc('is_anomaly')] = True
        
        print("--- Analysis Complete! ---\n")
        results = {
            "accuracy": acc,
            "f1_score": f1,
            "confusion_matrix": conf_mat,
            "plot_df": plot_df,
            "shannon_index": shannon,
            "species_richness": richness,
            "anomaly_count": len(anom_idx),
            "total_samples": len(labels),
            "proxy_model": self.proxy_model if is_supervised_possible else None, 
            "classes": self.classes_,
            "is_supervised": is_supervised_possible
        }
        
        return results

    def predict_single(self, sequence):
        """Predicts class for a single manual input sequence."""
        if not self.model and not self.xgb_model:
             return {"error": "Model not trained."}
             
        # STRICT INPUT VALIDATION
        # Must only contain A, C, G, T, U (and whitespace to be stripped)
        clean_s = sequence.strip().upper().replace(" ", "")
        if re.search(r"[^ACGTU]", clean_s):
             return {"error": "Invalid Input: Sequence contains characters other than A, C, G, T, U."}
        
        if len(clean_s) < self.k:
             return {"error": f"Invalid Input: Sequence too short (min {self.k} bases)."}

        # Vectorize using custom logic (Normalized)
        X = np.array([self._vectorize_seq(clean_s, self.all_kmers)])
        
        if self.model_type == 'Ensemble':
             p1 = self.lr_model.predict_proba(X)
             p2 = self.xgb_model.predict_proba(X)
             probs = (p1 + p2) / 2
        else:
             probs = self.model.predict_proba(X)
             
        max_prob = np.max(probs)
        idx = np.argmax(probs)
        pred_label = self.label_encoder.inverse_transform([idx])[0]
        
        is_anomaly = max_prob < 0.6 
        status = "Unknown/Anomaly" if is_anomaly else "Known Species"
        
        return {
            "predicted_class": pred_label,
            "confidence": float(max_prob),
            "status": status
        }

    def save_model(self, path="marine_model.joblib"):
        joblib.dump(self, path)
        return path

    def load_model_from_disk(self, path="marine_model.joblib"):
        loaded = joblib.load(path)
        self.__dict__.update(loaded.__dict__)
        return True

    def calculate_biodiversity_metrics(self, labels):
        counts = pd.Series(labels).value_counts()
        total = counts.sum()
        proportions = counts / total
        shannon_index = -np.sum(proportions * np.log(proportions))
        richness = len(counts)
        return shannon_index, richness
