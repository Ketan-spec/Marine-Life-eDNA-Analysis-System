import sys
import rerun as rr
from PyQt6.QtWidgets import (QApplication, QMainWindow, QWidget, QVBoxLayout, 
                            QHBoxLayout, QPushButton, QLabel, QFileDialog, 
                            QComboBox, QMessageBox, QGroupBox)
from PyQt6.QtCore import Qt
from bio_controller import BioController

class MarineApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Marine Ecoscan 3D")
        self.setGeometry(100, 100, 500, 400)
        
        self.controller = BioController()
        
        # Main Widget
        central_widget = QWidget()
        self.setCentralWidget(central_widget)
        layout = QVBoxLayout(central_widget)
        
        # 1. Header
        header_label = QLabel("🌊 Marine Biodiversity 3D Analyzer")
        header_label.setStyleSheet("font-size: 20px; font-weight: bold; color: #004d99;")
        header_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        layout.addWidget(header_label)
        
        # 2. File Upload Section
        file_group = QGroupBox("1. Data Loading")
        file_layout = QVBoxLayout()
        
        self.files_btn = QPushButton("📂 Open CSV File")
        self.files_btn.clicked.connect(self.browse_file)
        self.files_btn.setStyleSheet("padding: 10px; font-size: 14px;")
        
        self.file_status = QLabel("No file loaded")
        self.file_status.setAlignment(Qt.AlignmentFlag.AlignCenter)
        
        file_layout.addWidget(self.files_btn)
        file_layout.addWidget(self.file_status)
        file_group.setLayout(file_layout)
        layout.addWidget(file_group)
        
        # 3. Column Mapping Section
        map_group = QGroupBox("2. Column Mapping")
        map_layout = QVBoxLayout()
        
        map_h_layout = QHBoxLayout()
        map_h_layout.addWidget(QLabel("Sequence Column:"))
        self.seq_combo = QComboBox()
        map_h_layout.addWidget(self.seq_combo)
        
        map_h_layout_2 = QHBoxLayout()
        map_h_layout_2.addWidget(QLabel("Class/Label Column:"))
        self.class_combo = QComboBox()
        map_h_layout_2.addWidget(self.class_combo)
        
        map_layout.addLayout(map_h_layout)
        map_layout.addLayout(map_h_layout_2)
        map_group.setLayout(map_layout)
        layout.addWidget(map_group)
        
        # 4. Action Section
        action_group = QGroupBox("3. Analysis & Visualization")
        action_layout = QVBoxLayout()
        
        self.run_btn = QPushButton("🚀 Run 3D Analysis")
        self.run_btn.clicked.connect(self.run_analysis)
        self.run_btn.setEnabled(False)
        self.run_btn.setStyleSheet("""
            QPushButton {
                background-color: #0077be; 
                color: white; 
                padding: 12px; 
                font-weight: bold;
                border-radius: 5px;
            }
            QPushButton:disabled {
                background-color: #cccccc;
            }
        """)
        
        action_layout.addWidget(self.run_btn)
        action_group.setLayout(action_layout)
        layout.addWidget(action_group)
        
        layout.addStretch()

    def browse_file(self):
        filename, _ = QFileDialog.getOpenFileName(self, "Open CSV", "", "CSV Files (*.csv)")
        if filename:
            success, result, cols = self.controller.load_csv(filename)
            if success:
                self.file_status.setText(f"Loaded: {result.shape[0] if hasattr(result, 'shape') else 'rows'} rows")
                self.populate_combos(cols)
                self.run_btn.setEnabled(True)
                
                # Auto-detect
                seq_col, class_col = self.controller.detect_columns()
                if seq_col: self.seq_combo.setCurrentText(seq_col)
                if class_col: self.class_combo.setCurrentText(class_col)
            else:
                QMessageBox.critical(self, "Error", f"Failed to load file: {result}")

    def populate_combos(self, columns):
        self.seq_combo.clear()
        self.class_combo.clear()
        self.seq_combo.addItems(columns)
        self.class_combo.addItems(columns)

    def run_analysis(self):
        seq_col = self.seq_combo.currentText()
        class_col = self.class_combo.currentText()
        
        if not seq_col:
            QMessageBox.warning(self, "Warning", "Please select a sequence column.")
            return

        try:
            QApplication.setOverrideCursor(Qt.CursorShape.WaitCursor)
            
            # Process Data
            result_df, kmer_names = self.controller.process_data(seq_col, class_col)
            
            # Initialize Rerun
            rr.init("Marine_Biodiversity_3D", spawn=True)
            
            # Log Points
            rr.log("sequences", rr.Points3D(
                positions=result_df[['x', 'y', 'z']].values,
                class_ids=result_df['class_id'],
                labels=result_df['label']
            ))
            
            # Log Annotation Context (if class col exists)
            if 'class_id' in result_df.columns:
                 # Create a mapping list
                unique_labels = result_df[['class_id', 'label']].drop_duplicates().sort_values('class_id')
                class_descs = [(row['class_id'], row['label']) for _, row in unique_labels.iterrows()]
                
                # Rerun 0.9+ annotation context
                rr.log("/", rr.AnnotationContext(class_descs))

            QApplication.restoreOverrideCursor()
            self.file_status.setText("✅ Analysis Loaded in Rerun Viewer")
            
        except Exception as e:
            QApplication.restoreOverrideCursor()
            QMessageBox.critical(self, "Analysis Error", str(e))
            import traceback
            traceback.print_exc()

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = MarineApp()
    window.show()
    sys.exit(app.exec())
