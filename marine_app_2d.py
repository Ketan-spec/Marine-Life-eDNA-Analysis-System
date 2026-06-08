import sys
import matplotlib
matplotlib.use('QtAgg')
from matplotlib.backends.backend_qtagg import FigureCanvasQTAgg as FigureCanvas
from matplotlib.figure import Figure
import seaborn as sns
import numpy as np
import pandas as pd
from PyQt6.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout, 
                            QHBoxLayout, QPushButton, QLabel, QFileDialog, 
                            QComboBox, QMessageBox, QGroupBox, QTabWidget, 
                            QTableWidget, QTableWidgetItem, QTextEdit, QHeaderView,
                            QCheckBox)
from PyQt6.QtCore import Qt, QThread, pyqtSignal
from bio_controller import BioController

class AnalysisWorker(QThread):
    finished = pyqtSignal(dict) # Returns results dictionary
    error = pyqtSignal(str)

    def __init__(self, controller, seq_col, class_col, model_type):
        super().__init__()
        self.controller = controller
        self.seq_col = seq_col
        self.class_col = class_col
        self.model_type = model_type

    def run(self):
        try:
            results = self.controller.process_and_train(self.seq_col, self.class_col, model_type=self.model_type)
            self.finished.emit(results)
        except Exception as e:
            self.error.emit(str(e))

class MplCanvas(FigureCanvas):
    def __init__(self, parent=None, width=5, height=4, dpi=100):
        # Dark theme setup
        with matplotlib.rc_context({'axes.edgecolor': 'white', 'xtick.color': 'white', 
                                   'ytick.color': 'white', 'figure.facecolor': '#1e1e2e', 
                                   'axes.facecolor': '#1e1e2e', 'text.color': 'white',
                                   'axes.labelcolor': 'white'}):
            self.fig = Figure(figsize=(width, height), dpi=dpi)
            self.axes = self.fig.add_subplot(111)
        super().__init__(self.fig)
        self.setParent(parent)

class MarineDashboard2D(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Marine Ecoscan AI - Advanced Dashboard")
        self.resize(1300, 850)
        self.setStyleSheet("""
            QMainWindow { background-color: #1e1e2e; }
            QLabel { color: #cdd6f4; font-size: 14px; }
            QGroupBox { 
                color: #89b4fa; font-weight: bold; border: 1px solid #45475a; 
                margin-top: 10px; border-radius: 5px; 
            }
            QGroupBox::title { subcontrol-origin: margin; left: 10px; padding: 0 5px; }
            QPushButton {
                background-color: #89b4fa; color: #1e1e2e; border-radius: 5px; 
                padding: 8px; font-weight: bold;
            }
            QPushButton:hover { background-color: #b4befe; }
            QPushButton:disabled { background-color: #45475a; color: #6c7086; }
            QComboBox { 
                background-color: #313244; color: white; border: 1px solid #45475a; padding: 5px; 
            }
            QCheckBox { color: #cdd6f4; }
            QTabWidget::pane { border: 1px solid #45475a; }
            QTabBar::tab {
                background: #313244; color: #cdd6f4; padding: 10px; margin-right: 2px;
            }
            QTabBar::tab:selected { background: #89b4fa; color: #1e1e2e; }
            QTableWidget { background-color: #313244; color: white; gridline-color: #45475a; }
            QHeaderView::section { background-color: #1e1e2e; color: white; padding: 4px; }
            QTextEdit { background-color: #313244; color: #cdd6f4; border: 1px solid #45475a; }
        """)
        
        self.controller = BioController()
        # Store results for toggling views without re-running
        self.last_results = None 
        
        # Main Layout
        central = QWidget()
        self.setCentralWidget(central)
        main_layout = QHBoxLayout(central)
        
        # --- Sidebar ---
        sidebar = QWidget()
        sidebar.setFixedWidth(280)
        side_layout = QVBoxLayout(sidebar)
        
        # Header
        title = QLabel("🌊 ECOSCAN AI")
        title.setStyleSheet("font-size: 24px; font-weight: bold; color: #89b4fa; margin-bottom: 20px;")
        title.setAlignment(Qt.AlignmentFlag.AlignCenter)
        side_layout.addWidget(title)
        
        # Controls
        ctrl_group = QGroupBox("Configuration")
        ctrl_layout = QVBoxLayout()
        
        self.btn_load = QPushButton("📂 Load CSV Data")
        self.btn_load.clicked.connect(self.load_data)
        
        self.lbl_status = QLabel("No Data Loaded")
        self.lbl_status.setWordWrap(True)
        self.lbl_status.setStyleSheet("color: #a6adc8; font-size: 11px;")
        
        ctrl_layout.addWidget(self.btn_load)
        ctrl_layout.addWidget(self.lbl_status)
        
        ctrl_layout.addWidget(QLabel("Sequence Column:"))
        self.combo_seq = QComboBox()
        ctrl_layout.addWidget(self.combo_seq)
        
        ctrl_layout.addWidget(QLabel("Class Column:"))
        self.combo_cls = QComboBox()
        ctrl_layout.addWidget(self.combo_cls)
        
        ctrl_layout.addWidget(QLabel("AI Model:"))
        self.combo_model = QComboBox()
        self.combo_model.addItems(["XGBoost", "Logistic Regression", "Ensemble"])
        ctrl_layout.addWidget(self.combo_model)
        
        self.btn_run = QPushButton("🚀 Run Analysis")
        self.btn_run.clicked.connect(self.run_analysis)
        self.btn_run.setEnabled(False)
        ctrl_layout.addWidget(self.btn_run)
        
        ctrl_group.setLayout(ctrl_layout)
        side_layout.addWidget(ctrl_group)
        
        # Visual Config
        vis_group = QGroupBox("Visualization")
        vis_layout = QVBoxLayout()
        self.chk_clusters = QCheckBox("Show Unsupervised Clusters (HDBSCAN)")
        self.chk_clusters.toggled.connect(self.update_plots)
        self.chk_clusters.setEnabled(False)
        vis_layout.addWidget(self.chk_clusters)
        vis_group.setLayout(vis_layout)
        side_layout.addWidget(vis_group)
        
        # Performance Box
        perf_group = QGroupBox("Model Metrics")
        perf_layout = QVBoxLayout()
        self.lbl_acc = QLabel("Accuracy: --%")
        self.lbl_f1 = QLabel("F1 Score: --")
        self.lbl_acc.setStyleSheet("font-size: 18px; color: #a6e3a1; font-weight: bold;")
        self.lbl_f1.setStyleSheet("color: #94e2d5;")
        perf_layout.addWidget(self.lbl_acc)
        perf_layout.addWidget(self.lbl_f1)
        perf_group.setLayout(perf_layout)
        side_layout.addWidget(perf_group)
        
        # Conservation Box
        cons_group = QGroupBox("Ecological Status")
        cons_layout = QVBoxLayout()
        self.lbl_shannon = QLabel("Shannon Index: --")
        self.lbl_richness = QLabel("Species Richness: --")
        self.lbl_anomalies = QLabel("Potential New Species: --")
        self.lbl_shannon.setStyleSheet("color: #fab387; font-weight: bold;")
        self.lbl_anomalies.setStyleSheet("color: #f38ba8; font-weight: bold;")
        
        cons_layout.addWidget(self.lbl_shannon)
        cons_layout.addWidget(self.lbl_richness)
        cons_layout.addWidget(self.lbl_anomalies)
        cons_group.setLayout(cons_layout)
        side_layout.addWidget(cons_group)
        
        side_layout.addStretch()
        main_layout.addWidget(sidebar)
        
        # --- Main Content Area (Tabs) ---
        self.tabs = QTabWidget()
        
        # Tab 1: 2D Landscape (PCA + Decision Surface)
        self.tab_pca = QWidget()
        pca_layout = QVBoxLayout(self.tab_pca)
        self.canvas_pca = MplCanvas(self, width=5, height=4, dpi=100)
        pca_layout.addWidget(self.canvas_pca)
        self.tabs.addTab(self.tab_pca, "🧬 Genetic Landscape")
        
        # Tab 2: Distribution
        self.tab_dist = QWidget()
        dist_layout = QVBoxLayout(self.tab_dist)
        self.canvas_dist = MplCanvas(self, width=5, height=4, dpi=100)
        dist_layout.addWidget(self.canvas_dist)
        self.tabs.addTab(self.tab_dist, "📊 Species Distribution")
        
        # Tab 3: Model Insights (New)
        self.tab_insights = QWidget()
        insights_layout = QVBoxLayout(self.tab_insights)
        self.canvas_insights = MplCanvas(self, width=5, height=4, dpi=100)
        insights_layout.addWidget(self.canvas_insights)
        self.tabs.addTab(self.tab_insights, "🧠 Model Insights")
        
        # Tab 4: New Organism Discovery
        self.tab_anom = QWidget()
        anom_layout = QVBoxLayout(self.tab_anom)
        anom_label = QLabel("🦠 Potential New Organisms (Low Confidence Predictions)")
        anom_label.setStyleSheet("font-size: 16px; font-weight: bold; margin-bottom: 10px;")
        anom_layout.addWidget(anom_label)
        
        self.table_anom = QTableWidget()
        self.table_anom.setColumnCount(4)
        self.table_anom.setHorizontalHeaderLabels(["Index", "Predicted Class", "Confidence", "Sequence Snippet"])
        self.table_anom.horizontalHeader().setSectionResizeMode(QHeaderView.ResizeMode.Stretch)
        anom_layout.addWidget(self.table_anom)
        self.tabs.addTab(self.tab_anom, "🔍 New Organism Discovery")
        
        # Tab 5: Custom Sequence Search
        self.tab_query = QWidget()
        query_layout = QVBoxLayout(self.tab_query)
        
        query_title = QLabel("🔮 Custom Sequence Identification")
        query_title.setStyleSheet("font-size: 16px; font-weight: bold; margin-bottom: 10px; color: #89b4fa;")
        query_layout.addWidget(query_title)
        
        self.txt_seq_input = QTextEdit()
        self.txt_seq_input.setPlaceholderText("Paste your DNA/RNA sequence here (A, C, G, T, U characters only)...")
        self.txt_seq_input.setMaximumHeight(150)
        self.txt_seq_input.setStyleSheet("background-color: #313244; color: white; padding: 10px; border-radius: 5px;")
        query_layout.addWidget(self.txt_seq_input)
        
        self.btn_predict = QPushButton("🔮 Predict Species")
        self.btn_predict.setEnabled(False)
        self.btn_predict.clicked.connect(self.predict_custom_sequence)
        query_layout.addWidget(self.btn_predict)
        
        # Results Group
        res_group = QGroupBox("Analysis Result")
        res_layout = QVBoxLayout()
        
        self.lbl_pred_status = QLabel("Status: Model not trained yet. Run analysis first.")
        self.lbl_pred_status.setStyleSheet("color: #a6adc8; font-size: 14px;")
        self.lbl_pred_class = QLabel("Predicted Species/Taxa: --")
        self.lbl_pred_class.setStyleSheet("color: #cdd6f4; font-size: 14px;")
        self.lbl_pred_conf = QLabel("Confidence Score: --%")
        self.lbl_pred_conf.setStyleSheet("color: #cdd6f4; font-size: 14px;")
        
        res_layout.addWidget(self.lbl_pred_status)
        res_layout.addWidget(self.lbl_pred_class)
        res_layout.addWidget(self.lbl_pred_conf)
        
        res_group.setLayout(res_layout)
        query_layout.addWidget(res_group)
        query_layout.addStretch()
        
        self.tabs.addTab(self.tab_query, "🔮 Sequence Query")
        
        main_layout.addWidget(self.tabs)

    def load_data(self):
        fpath, _ = QFileDialog.getOpenFileName(self, "Open CSV", "", "CSV Files (*.csv)")
        if fpath:
            valid, head, cols = self.controller.load_csv(fpath)
            if valid:
                self.lbl_status.setText(f"Loaded: {fpath.split('/')[-1]}")
                self.combo_seq.clear()
                self.combo_cls.clear()
                self.combo_seq.addItems(cols)
                self.combo_cls.addItems(cols)
                
                # Auto detect
                s, c = self.controller.detect_columns()
                if s: self.combo_seq.setCurrentText(s)
                if c: self.combo_cls.setCurrentText(c)
                
                self.btn_run.setEnabled(True)

    def run_analysis(self):
        self.btn_run.setEnabled(False)
        self.btn_predict.setEnabled(False)
        self.chk_clusters.setEnabled(False)
        self.lbl_status.setText("⏳ Analyzing... Please Wait")
        QApplication.setOverrideCursor(Qt.CursorShape.WaitCursor)
        self.lbl_acc.setText("Accuracy: ...")
        self.lbl_f1.setText("F1 Score: ...")

        seq = self.combo_seq.currentText()
        cls = self.combo_cls.currentText()
        model_type = self.combo_model.currentText()
        
        # Start Worker Thread
        self.worker = AnalysisWorker(self.controller, seq, cls, model_type)
        self.worker.finished.connect(self.on_analysis_finished)
        self.worker.error.connect(self.on_analysis_error)
        self.worker.start()

    def on_analysis_finished(self, results):
        try:
            self.last_results = results
            # Re-enable UI
            self.btn_run.setEnabled(True)
            self.btn_predict.setEnabled(True)
            self.lbl_pred_status.setText("Status: Model trained. Ready for custom query.")
            self.lbl_pred_status.setStyleSheet("color: #89b4fa; font-size: 14px;")
            self.chk_clusters.setEnabled(True)
            self.lbl_status.setText("✅ Analysis Complete")
            QApplication.restoreOverrideCursor()
            
            # Unpack Results
            acc = results['accuracy']
            f1 = results.get('f1_score', 0)
            df = results['plot_df']
            shannon = results['shannon_index']
            richness = results['species_richness']
            anomalies = results['anomaly_count']
            conf_mat = results.get('confusion_matrix')
            proxy_model = results.get('proxy_model')
            classes = results.get('classes')
            
            # Update Metrics
            self.lbl_acc.setText(f"Accuracy: {acc:.1%}")
            self.lbl_f1.setText(f"F1 Score: {f1:.2f}")
            self.lbl_shannon.setText(f"Shannon Index: {shannon:.2f}")
            self.lbl_richness.setText(f"Species Richness: {richness}")
            self.lbl_anomalies.setText(f"Potential New Species: {anomalies}")
            
            self.update_plots() # Draws the plots
            
            # --- Tab 4: Anomalies Table ---
            self.table_anom.setRowCount(0)
            anom_df = df[df['is_anomaly']]
            if not anom_df.empty:
                anom_df = anom_df.head(100)
                self.table_anom.setRowCount(len(anom_df))
                for i, (idx, row) in enumerate(anom_df.iterrows()):
                    self.table_anom.setItem(i, 0, QTableWidgetItem(str(idx)))
                    self.table_anom.setItem(i, 1, QTableWidgetItem(str(row['predicted_label'])))
                    self.table_anom.setItem(i, 2, QTableWidgetItem(f"{row['confidence']:.2f}"))
                    self.table_anom.setItem(i, 3, QTableWidgetItem("Sequence data..."))
            
            QMessageBox.information(self, "Success", "Analysis Complete!")
            
        except Exception as e:
            self.on_analysis_error(str(e))
    
    def update_plots(self):
        if not self.last_results: return
        
        results = self.last_results
        df = results['plot_df']
        proxy_model = results.get('proxy_model')
        anomalies = results['anomaly_count']
        conf_mat = results.get('confusion_matrix')
        classes = results.get('classes')
        
        show_clusters = self.chk_clusters.isChecked()

        # --- Plot 1: PCA Landscape ---
        self.canvas_pca.axes.cla()
        
        if show_clusters:
            # Color by Unsupervised Cluster ID using a categorical palette
            # Handle noise (-1) by coloring it Black/Grey
            unique_clusters = df['cluster_id'].unique()
            palette = sns.color_palette("tab10", len(unique_clusters))
            
            sns.scatterplot(
                data=df, x='x', y='y', hue='cluster_id', 
                ax=self.canvas_pca.axes, palette='tab10', s=60, alpha=0.8,
                edgecolor='white', linewidth=0.5, legend='full'
            )
            self.canvas_pca.axes.set_title("Unsupervised Clusters (HDBSCAN)", color='white')
        
        else:
            # Generate background grid (Decision Surface) for SUPERVISED
            if proxy_model:
                x_min, x_max = df['x'].min() - 1, df['x'].max() + 1
                y_min, y_max = df['y'].min() - 1, df['y'].max() + 1
                xx, yy = np.meshgrid(np.arange(x_min, x_max, 0.1),
                                     np.arange(y_min, y_max, 0.1))
                Z = proxy_model.predict(np.c_[xx.ravel(), yy.ravel()])
                Z = Z.reshape(xx.shape)
                self.canvas_pca.axes.contourf(xx, yy, Z, alpha=0.3, cmap='viridis')
            
            # Plot scatter points (Supervised Label)
            sns.scatterplot(
                data=df[~df['is_anomaly']], x='x', y='y', hue='label', 
                ax=self.canvas_pca.axes, palette='viridis', s=60, alpha=0.8,
                edgecolor='white', linewidth=0.5, legend=False
            )
             # Highlight anomalies
            if anomalies > 0:
                self.canvas_pca.axes.scatter(
                    df[df['is_anomaly']]['x'], df[df['is_anomaly']]['y'],
                    color='red', s=100, marker='x', label='Anomaly'
                )
            self.canvas_pca.axes.set_title("Supervised Classification & Anomalies", color='white')

        self.canvas_pca.fig.tight_layout()
        self.canvas_pca.draw()
        
        # --- Plot 2: Dist ---
        self.canvas_dist.axes.cla()
        if show_clusters:
            # Show distribution of clusters
            top_clusters = df['cluster_id'].value_counts().head(10)
            sns.barplot(x=top_clusters.values, y=top_clusters.index.astype(str), ax=self.canvas_dist.axes, palette='tab10')
            self.canvas_dist.axes.set_title("Cluster Size Distribution", color='white')
        else:
            top_classes = df['label'].value_counts().head(10)
            sns.barplot(
                x=top_classes.values, y=top_classes.index, 
                ax=self.canvas_dist.axes, palette='magma'
            )
            self.canvas_dist.axes.set_title("Top 10 Taxonomic Classes", color='white')
        self.canvas_dist.fig.tight_layout()
        self.canvas_dist.draw()
        
        # --- Plot 3: Insights ---
        # Confusion Matrix only makes sense for supervised
        self.canvas_insights.axes.cla()
        if not show_clusters and conf_mat is not None:
             sns.heatmap(conf_mat, ax=self.canvas_insights.axes, annot=False, cmap='Blues',
                            xticklabels=False, yticklabels=False)
             self.canvas_insights.axes.set_title("Confusion Matrix Heatmap", color='white')
        else:
             self.canvas_insights.axes.text(0.5, 0.5, "Switch to Supervised View\nfor Confusion Matrix", 
                                                ha='center', va='center', color='white')
        self.canvas_insights.fig.tight_layout()
        self.canvas_insights.draw()


    def predict_custom_sequence(self):
        seq = self.txt_seq_input.toPlainText().strip()
        if not seq:
            QMessageBox.warning(self, "Warning", "Please enter a sequence first.")
            return
            
        res = self.controller.predict_single(seq)
        if "error" in res:
            QMessageBox.critical(self, "Error", res["error"])
            return
            
        status = res["status"]
        pred_class = res["predicted_class"]
        conf = res["confidence"]
        
        self.lbl_pred_status.setText(f"Status: {status}")
        if status == "Known Species":
            self.lbl_pred_status.setStyleSheet("color: #a6e3a1; font-weight: bold; font-size: 14px;")
        else:
            self.lbl_pred_status.setStyleSheet("color: #f38ba8; font-weight: bold; font-size: 14px;")
            
        self.lbl_pred_class.setText(f"Predicted Species/Taxa: {pred_class}")
        self.lbl_pred_conf.setText(f"Confidence Score: {conf:.1%}")

    def on_analysis_error(self, err_msg):
        self.btn_run.setEnabled(True)
        self.btn_predict.setEnabled(self.last_results is not None)
        self.lbl_status.setText("❌ Error")
        QApplication.restoreOverrideCursor()
        import traceback
        traceback.print_exc()
        QMessageBox.critical(self, "Analysis Failed", err_msg)

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = MarineDashboard2D()
    window.show()
    sys.exit(app.exec())
