import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix
from collections import Counter
import math

class BioPipeline:
    def __init__(self, k_mer_size=4, confidence_threshold=0.6, model_type='Random Forest'):
        self.k = k_mer_size
        self.confidence_threshold = confidence_threshold
        self.model_type = model_type
        
        self.rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.lr_model = LogisticRegression(max_iter=1000, multi_class='ovr', solver='lbfgs')
        
        # Determine main model reference (for single model usage)
        if self.model_type == 'Logistic Regression':
            self.model = self.lr_model
        elif self.model_type == 'Ensemble':
            self.model = None # Uses both
        else: # Default Random Forest
            self.model = self.rf_model
            
        self.all_kmers = None
        self.is_trained = False
        self.classes_ = None

    def extract_kmers(self, sequences):
        """
        Extracts k-mer frequency features from a list of DNA sequences.
        Returns a DataFrame where rows are sequences and columns are k-mers.
        """
        feature_list = []
        
        for seq in sequences:
            # Simple cleaning
            seq = str(seq).upper().strip()
            kmers = [seq[i:i+self.k] for i in range(len(seq) - self.k + 1)]
            counts = Counter(kmers)
            
            # Normalize counts to frequencies
            total = sum(counts.values())
            if total > 0:
                freqs = {k: v / total for k, v in counts.items()}
            else:
                freqs = {}
            
            feature_list.append(freqs)
            
        df_features = pd.DataFrame(feature_list).fillna(0)
        
        if not self.is_trained:
            self.all_kmers = df_features.columns.tolist()
        else:
            # Align with training features
            # Add missing columns with 0
            for col in self.all_kmers:
                if col not in df_features.columns:
                    df_features[col] = 0
            # Keep only training columns and in correct order
            df_features = df_features[self.all_kmers]
            
        return df_features

    def train_model(self, sequences, labels):
        """
        Trains the selected model(s) on the provided sequences and labels.
        """
        print(f"Extracting features for {len(sequences)} sequences...")
        X = self.extract_kmers(sequences)
        y = labels
        self.classes_ = np.unique(y)
        
        if self.model_type == 'Ensemble':
            print("Training Random Forest...")
            self.rf_model.fit(X, y)
            print("Training Logistic Regression...")
            self.lr_model.fit(X, y)
            score = (self.rf_model.score(X, y) + self.lr_model.score(X, y)) / 2
        else:
            print(f"Training {self.model_type}...")
            self.model.fit(X, y)
            score = self.model.score(X, y)
            
        self.is_trained = True
        return score

    def predict(self, sequences, y_true=None):
        """
        Predicts classes for new sequences.
        Returns a DataFrame with 'Predicted_Class', 'Confidence', and 'Status'.
        """
        if not self.is_trained:
            raise Exception("Model is not trained yet.")
            
        X = self.extract_kmers(sequences)
        
        if self.model_type == 'Ensemble':
            probs_rf = self.rf_model.predict_proba(X)
            probs_lr = self.lr_model.predict_proba(X)
            probs = (probs_rf + probs_lr) / 2
            classes = self.rf_model.classes_ 
        else:
            probs = self.model.predict_proba(X)
            classes = self.model.classes_
            
        max_probs = np.max(probs, axis=1)
        pred_indices = np.argmax(probs, axis=1)
        pred_classes = classes[pred_indices]
        
        results = []
        for cls, conf in zip(pred_classes, max_probs):
            status = "Known" if conf >= self.confidence_threshold else "Unknown/Anomaly"
            final_cls = cls if status == "Known" else f"Unknown (resembles {cls})"
            results.append({
                "Predicted_Class": final_cls,
                "Raw_Class": cls,
                "Confidence": conf,
                "Status": status
            })
            
        results_df = pd.DataFrame(results)
        
        metrics = {}
        if y_true is not None:
             # Calculate metrics on the fly if labels are provided
             metrics['Accuracy'] = accuracy_score(y_true, pred_classes)
             metrics['F1_Score'] = f1_score(y_true, pred_classes, average='weighted')
             metrics['Confusion_Matrix'] = confusion_matrix(y_true, pred_classes, labels=classes)
             metrics['Classes'] = classes
             
        return results_df, metrics

    def get_feature_importance(self, top_n=10):
        """
        Returns feature importances. 
        For RF: Feature Importances.
        For LR: Top positive/negative coefficients for each class.
        """
        if self.model_type == 'Random Forest':
             importances = self.rf_model.feature_importances_
             indices = np.argsort(importances)[::-1][:top_n]
             return pd.DataFrame({
                 'Feature': [self.all_kmers[i] for i in indices],
                 'Importance': importances[indices]
             })
        elif self.model_type == 'Logistic Regression':
             # For LR, coefficients are (n_classes, n_features)
             # We can just return the overall magnitude or per class.
             # Let's average magnitude for global importance
             coefs = np.mean(np.abs(self.lr_model.coef_), axis=0) # Average abs impact across classes
             indices = np.argsort(coefs)[::-1][:top_n]
             return pd.DataFrame({
                 'Feature': [self.all_kmers[i] for i in indices],
                 'Importance': coefs[indices]
             })
        elif self.model_type == 'Ensemble':
             # Return RF by default for simplicity or average?
             # Let's return RF
             return self.get_feature_importance_rf(top_n)
        return pd.DataFrame()

    def get_feature_importance_rf(self, top_n=10):
         importances = self.rf_model.feature_importances_
         indices = np.argsort(importances)[::-1][:top_n]
         return pd.DataFrame({
             'Feature': [self.all_kmers[i] for i in indices],
             'Importance': importances[indices]
         })

    def compute_biodiversity_indices(self, predictions_df):
        """
        Computes Shannon Diversity Index and Species Richness.
        input: DataFrame with 'Raw_Class' column
        """
        counts = predictions_df['Raw_Class'].value_counts()
        total = counts.sum()
        
        # Species Richness (S)
        richness = len(counts)
        
        # Shannon Index (H)
        # H = -sum(pi * ln(pi))
        proportions = counts / total
        shannon_index = -sum(proportions * np.log(proportions))
        
        return {
            "Species_Richness": richness,
            "Shannon_Index": shannon_index
        }
