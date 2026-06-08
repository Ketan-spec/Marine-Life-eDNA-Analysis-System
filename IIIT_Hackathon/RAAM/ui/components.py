from PyQt6.QtWidgets import QPushButton, QToolButton,  QVBoxLayout, QWidget, QLabel
from PyQt6.QtCore import Qt, QSize
from PyQt6.QtGui import QIcon

class BigButton(QPushButton):
    """
    A large, touch-friendly button for the dashboard.
    """
    def __init__(self, text, icon_name=None, color=None, parent=None):
        super().__init__(text, parent)
        self.setCursor(Qt.CursorShape.PointingHandCursor)
        
        # Base styling
        style = """
            QPushButton {
                border-radius: 12px;
                padding: 10px;
                font-size: 20px;
                font-weight: bold;
                background-color: #2c2c2c; /* Default dark grey */
                color: white;
                border: 2px solid #333;
            }
            QPushButton:hover {
                background-color: #3d3d3d;
                border-color: #555;
            }
            QPushButton:pressed {
                background-color: #1a1a1a;
            }
        """
        
        if color:
            style += f"""
                QPushButton {{
                    background-color: {color};
                    border: none;
                }}
                QPushButton:hover {{
                    background-color: {self._adjust_color(color, 1.1)};
                }}
            """
            
        self.setStyleSheet(style)
        self.setMinimumHeight(120)
        
    def _adjust_color(self, hex_color, factor):
        # A simple placeholder for color manipulation 
        return hex_color 

class StatusBadge(QWidget):
    """
    A small status indicator (e.g. GPS: ON)
    """
    def __init__(self, label_text, status_text="OFF", parent=None):
        super().__init__(parent)
        layout = QVBoxLayout(self)
        layout.setContentsMargins(5,5,5,5)
        
        self.lbl_title = QLabel(label_text.upper())
        self.lbl_title.setStyleSheet("font-size: 10px; color: #888;")
        self.lbl_title.setAlignment(Qt.AlignmentFlag.AlignCenter)
        
        self.lbl_status = QLabel(status_text)
        self.lbl_status.setStyleSheet("font-size: 14px; font-weight: bold; color: #aaa;")
        self.lbl_status.setAlignment(Qt.AlignmentFlag.AlignCenter)
        
        layout.addWidget(self.lbl_title)
        layout.addWidget(self.lbl_status)
        
        self.setStyleSheet("background-color: #222; border-radius: 5px;")
        
    def set_status(self, text, active=True):
        self.lbl_status.setText(text)
        color = "#00e676" if active else "#ff1744"
        self.lbl_status.setStyleSheet(f"font-size: 14px; font-weight: bold; color: {color};")

