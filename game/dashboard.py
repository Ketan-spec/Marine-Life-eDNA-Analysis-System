import sys
import sqlite3
import random
from PyQt6.QtWidgets import (
    QApplication, QWidget, QVBoxLayout, QLabel,
    QPushButton, QTableWidget, QTableWidgetItem, QHeaderView
)
from PyQt6.QtGui import QFont
from PyQt6.QtCore import Qt

DB_NAME = "helpline_logs.db"


def generate_random_gps():
    """Generate demo GPS coordinates (India range)"""
    latitude = round(random.uniform(8.0, 37.0), 6)
    longitude = round(random.uniform(68.0, 97.0), 6)
    return f"{latitude}, {longitude}"


class HelplineDashboard(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("RAAM – Emergency Monitoring Dashboard")
        self.setGeometry(300, 150, 1200, 600)
        self.init_ui()
        self.load_data()

    def init_ui(self):
        layout = QVBoxLayout()
        layout.setContentsMargins(25, 25, 25, 25)
        layout.setSpacing(15)

        # Header
        title = QLabel("🚨 RAAM Emergency Dashboard")
        title.setFont(QFont("Segoe UI", 18, QFont.Weight.Bold))
        title.setAlignment(Qt.AlignmentFlag.AlignCenter)
        layout.addWidget(title)

        subtitle = QLabel("Live view of logged emergencies, AI responses & GPS (Demo)")
        subtitle.setAlignment(Qt.AlignmentFlag.AlignCenter)
        subtitle.setStyleSheet("color: #555555;")
        layout.addWidget(subtitle)

        # Refresh Button
        self.refresh_btn = QPushButton("🔄 Refresh Logs")
        self.refresh_btn.setFixedHeight(40)
        self.refresh_btn.clicked.connect(self.load_data)
        layout.addWidget(self.refresh_btn)

        # Table
        self.table = QTableWidget()
        self.table.setColumnCount(6)
        self.table.setHorizontalHeaderLabels([
            "ID",
            "Timestamp",
            "Event Type",
            "Emergency Description",
            "AI Response",
            "GPS Coordinates (Demo)"
        ])

        self.table.horizontalHeader().setSectionResizeMode(
            QHeaderView.ResizeMode.Stretch
        )
        self.table.setEditTriggers(QTableWidget.EditTrigger.NoEditTriggers)
        self.table.setSelectionBehavior(QTableWidget.SelectionBehavior.SelectRows)
        self.table.setAlternatingRowColors(True)

        layout.addWidget(self.table)
        self.setLayout(layout)

        self.apply_styles()

    def apply_styles(self):
        self.setStyleSheet("""
            QWidget {
                background-color: #FFFFFF;
                color: #000000;
                font-family: Segoe UI;
            }

            QTableWidget {
                background-color: #FAFAFA;
                border: 2px solid #E0E0E0;
                border-radius: 8px;
                gridline-color: #DDDDDD;
            }

            QHeaderView::section {
                background-color: #000000;
                color: #FFFFFF;
                padding: 6px;
                border: none;
                font-weight: bold;
            }

            QPushButton {
                background-color: #000000;
                color: #FFFFFF;
                border-radius: 6px;
                font-weight: 600;
            }

            QPushButton:hover {
                background-color: #333333;
            }
        """)

    def load_data(self):
        """Load emergency logs from SQLite DB"""
        conn = sqlite3.connect(DB_NAME)
        cursor = conn.cursor()

        cursor.execute("""
            SELECT id, timestamp, event_type, query, response
            FROM emergency_logs
            ORDER BY id DESC
        """)

        records = cursor.fetchall()
        conn.close()

        self.table.setRowCount(len(records))

        for row_idx, row_data in enumerate(records):
            gps = generate_random_gps()

            for col_idx, value in enumerate(row_data):
                item = QTableWidgetItem(str(value))
                item.setTextAlignment(Qt.AlignmentFlag.AlignLeft | Qt.AlignmentFlag.AlignVCenter)
                self.table.setItem(row_idx, col_idx, item)

            # GPS column (last)
            gps_item = QTableWidgetItem(gps)
            gps_item.setTextAlignment(Qt.AlignmentFlag.AlignCenter)
            self.table.setItem(row_idx, 5, gps_item)


if __name__ == "__main__":
    app = QApplication(sys.argv)
    dashboard = HelplineDashboard()
    dashboard.show()
    sys.exit(app.exec())
