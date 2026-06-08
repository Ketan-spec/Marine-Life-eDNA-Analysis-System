import sys
import sqlite3
import random
from datetime import datetime

from PyQt6.QtWidgets import (
    QApplication, QWidget, QVBoxLayout, QHBoxLayout,
    QTextEdit, QPushButton, QLabel, QGroupBox
)
from PyQt6.QtCore import Qt
from PyQt6.QtGui import QFont

from helpline_ai import get_ai_response
from tts_engine import text_to_speech
from stt_engine import speech_to_text


class HelplineUI(QWidget):
    def __init__(self):
        super().__init__()

        self.setWindowTitle("RAAM - Road Accident Assistant Mechanism")
        self.setGeometry(200, 100, 900, 750)

        self.setFont(QFont("Segoe UI", 10))

        self.conversation_history = []

        self.init_database()
        self.init_ui()
        self.apply_styles()

    # ---------------- DATABASE ----------------
    def init_database(self):
        self.conn = sqlite3.connect("emergency_logs.db")
        self.cursor = self.conn.cursor()

        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS emergency_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                event_type TEXT,
                message TEXT,
                ai_response TEXT,
                latitude REAL,
                longitude REAL
            )
        """)
        self.conn.commit()

    def generate_demo_gps(self):
        lat = round(random.uniform(8.0, 37.0), 6)
        lon = round(random.uniform(68.0, 97.0), 6)
        return lat, lon

    def log_to_database(self, event_type, message, ai_response):
        lat, lon = self.generate_demo_gps()
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        self.cursor.execute("""
            INSERT INTO emergency_logs
            (timestamp, event_type, message, ai_response, latitude, longitude)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (timestamp, event_type, message, ai_response, lat, lon))

        self.conn.commit()
        return lat, lon

    # ---------------- UI ----------------
    def init_ui(self):
        main_layout = QVBoxLayout()
        main_layout.setSpacing(20)
        main_layout.setContentsMargins(30, 30, 30, 30)

        # Header
        header = QLabel("Road Accident Assistant Mechanism")
        header.setAlignment(Qt.AlignmentFlag.AlignCenter)
        header.setFont(QFont("Segoe UI", 18, QFont.Weight.Bold))
        header.setObjectName("header")
        main_layout.addWidget(header)

        # Team name
        team_label = QLabel("By Team Dr. M.S.Swaminathan (RAAM)")
        team_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        team_label.setFont(QFont("Segoe UI", 12))
        team_label.setObjectName("teamLabel")
        main_layout.addWidget(team_label)

        # Input section
        input_label = QLabel("Describe Your Emergency")
        input_label.setObjectName("sectionLabel")
        self.input_box = QTextEdit()
        self.input_box.setPlaceholderText("Type or speak your emergency here...")
        self.input_box.setMaximumHeight(100)

        btn_layout = QHBoxLayout()

        self.speak_btn = QPushButton("Voice Input")
        self.speak_btn.clicked.connect(self.handle_speech_input)

        self.send_btn = QPushButton("Get Help")
        self.send_btn.clicked.connect(self.process_query)

        self.clear_btn = QPushButton("Clear")
        self.clear_btn.clicked.connect(self.clear_inputs)

        btn_layout.addWidget(self.speak_btn)
        btn_layout.addWidget(self.send_btn)
        btn_layout.addWidget(self.clear_btn)

        response_label = QLabel("Helpline Response & History")
        response_label.setObjectName("sectionLabel")
        self.response_box = QTextEdit()
        self.response_box.setReadOnly(True)
        self.response_box.setMinimumHeight(250)

        main_layout.addWidget(input_label)
        main_layout.addWidget(self.input_box)
        main_layout.addLayout(btn_layout)
        main_layout.addWidget(response_label)
        main_layout.addWidget(self.response_box)

        # Car simulator section
        car_group = QGroupBox("Car Simulator - Trigger Failures")
        car_layout = QHBoxLayout()

        self.engine_fail_btn = QPushButton("Engine Failure")
        self.engine_fail_btn.clicked.connect(
            lambda: self.trigger_car_failure("Engine failure detected! Car stopped on highway.")
        )

        self.tire_burst_btn = QPushButton("Tire Burst")
        self.tire_burst_btn.clicked.connect(
            lambda: self.trigger_car_failure("Tire burst! Vehicle immobilized.")
        )

        self.brake_fail_btn = QPushButton("Brake Failure")
        self.brake_fail_btn.clicked.connect(
            lambda: self.trigger_car_failure("Brake failure! Unable to stop vehicle.")
        )

        self.accident_btn = QPushButton("Accident Detected")
        self.accident_btn.clicked.connect(
            lambda: self.trigger_car_failure("Major accident occurred! Immediate assistance required.")
        )

        car_layout.addWidget(self.engine_fail_btn)
        car_layout.addWidget(self.tire_burst_btn)
        car_layout.addWidget(self.brake_fail_btn)
        car_layout.addWidget(self.accident_btn)

        car_group.setLayout(car_layout)
        main_layout.addWidget(car_group)

        self.setLayout(main_layout)

    # ---------------- STYLES ----------------
    def apply_styles(self):
        self.setStyleSheet("""
            QWidget { 
                background-color: #FFFFFF;
                color: #000000;
            }
            
            #header {
                color: #000000;
            }
            
            #teamLabel {
                color: #333333;
                margin-bottom: 10px;
            }
            
            #sectionLabel {
                color: #000000;
                font-weight: bold;
            }
            
            QTextEdit {
                border: 2px solid #000000;
                border-radius: 8px;
                padding: 10px;
                background-color: #FFFFFF;
                color: #000000;
            }
            
            QPushButton {
                background-color: #000000;
                color: #FFFFFF;
                padding: 10px;
                border-radius: 6px;
                font-weight: bold;
            }
            
            QPushButton:hover { 
                background-color: #333333;
            }
            
            QPushButton:pressed {
                background-color: #555555;
            }
            
            QGroupBox {
                border: 2px solid #000000;
                border-radius: 8px;
                padding-top: 20px;
                font-weight: bold;
                color: #000000;
                margin-top: 10px;
            }
            
            QGroupBox::title {
                color: #000000;
                subcontrol-origin: margin;
                left: 10px;
                padding: 0 5px 0 5px;
            }
            
            QLabel {
                color: #000000;
            }
        """)

    # ---------------- ACTIONS ----------------
    def clear_inputs(self):
        self.input_box.clear()
        self.input_box.setFocus()

    def handle_speech_input(self):
        self.response_box.append("\n[Listening...]\n")
        QApplication.processEvents()

        try:
            spoken_text = speech_to_text()
            self.input_box.setText(spoken_text)
            self.process_query()
        except Exception as e:
            self.response_box.append(f"[ERROR] Speech error: {e}\n")

    def process_query(self):
        user_text = self.input_box.toPlainText().strip()
        if not user_text:
            self.response_box.append("[WARNING] Please enter emergency details.\n")
            return

        self.response_box.append(f"\n[EMERGENCY] {user_text}\n")
        self.response_box.append("[Processing...]\n")
        QApplication.processEvents()

        ai_response = get_ai_response(user_text)

        lat, lon = self.log_to_database(
            event_type="manual",
            message=user_text,
            ai_response=ai_response
        )

        self.response_box.append("\n[AI RESPONSE]\n")
        self.response_box.append(ai_response)
        self.response_box.append(f"\n[LOCATION] GPS: {lat}, {lon}\n")

        text_to_speech(ai_response)
        self.input_box.clear()

    def trigger_car_failure(self, failure_text):
        self.response_box.append(f"\n[SYSTEM ALERT] {failure_text}\n")
        self.response_box.append("[Contacting services...]\n")
        QApplication.processEvents()

        ai_response = get_ai_response(failure_text)

        lat, lon = self.log_to_database(
            event_type="car_failure",
            message=failure_text,
            ai_response=ai_response
        )

        self.response_box.append("\n[AI RESPONSE]\n")
        self.response_box.append(ai_response)
        self.response_box.append(f"\n[VEHICLE LOCATION] GPS: {lat}, {lon}\n")

        self.response_box.append(
            "\n[SERVICES CONTACTED]\n"
            "- Garage alerted (demo)\n"
            "- Ambulance alerted (demo)\n"
            "- Police notified (demo)\n"
        )

        text_to_speech(ai_response)
        self.input_box.clear()


# ---------------- MAIN ----------------
if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = HelplineUI()
    window.show()
    sys.exit(app.exec())