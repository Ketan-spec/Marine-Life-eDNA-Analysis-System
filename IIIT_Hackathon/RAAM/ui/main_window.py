from PyQt6.QtWidgets import (QMainWindow, QWidget, QVBoxLayout, QHBoxLayout, 
                             QGridLayout, QLabel, QMessageBox, QFrame)
from PyQt6.QtCore import Qt, QTimer, pyqtSlot
from config import Config
from ui.components import BigButton, StatusBadge
from core.voice_engine import VoiceEngine
from core.location_service import LocationService
from core.sync_manager import SyncManager
from core.safety_logic import SafetyLogic
import time

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle(Config.WINDOW_TITLE)
        self.resize(*Config.WINDOW_SIZE)
        
        # Init Core Services
        self.location_service = LocationService()
        self.sync_manager = SyncManager()
        self.voice_engine = VoiceEngine()
        self.safety_logic = SafetyLogic()

        # Connect Safety Logic
        self.safety_logic.countdown_tick.connect(self.update_countdown)
        self.safety_logic.emergency_activated.connect(self.on_emergency_confirmed)
        self.safety_logic.emergency_cancelled.connect(self.on_emergency_cancelled)
        
        # State
        self.emergency_mode = False
        
        self.setup_ui()
        self.start_systems()

    def setup_ui(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)
        main_layout = QVBoxLayout(central_widget)
        main_layout.setContentsMargins(20, 20, 20, 20)
        
        # --- Top Bar (Status) ---
        top_bar = QHBoxLayout()
        
        self.status_gps = StatusBadge("GPS Status", "SEARCHING...")
        self.status_net = StatusBadge("Network", "CONNECTED") 
        self.status_voice = StatusBadge("Voice Command", "LISTENING")
        
        top_bar.addWidget(StatusBadge("PROJECT", "RAAM"))
        top_bar.addStretch()
        top_bar.addWidget(self.status_gps)
        top_bar.addWidget(self.status_net)
        top_bar.addWidget(self.status_voice)
        
        main_layout.addLayout(top_bar)
        
        # --- Header ---
        self.header_label = QLabel("Say 'HELP' or Press an Option")
        self.header_label.setStyleSheet("font-size: 24px; color: #ddd; margin-top: 20px;")
        self.header_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        main_layout.addWidget(self.header_label)

        # --- Grid ---
        grid_layout = QGridLayout()
        grid_layout.setSpacing(20)
        
        # Buttons
        self.btn_accident = BigButton("ACCIDENT", color="#d32f2f") # Red
        self.btn_engine = BigButton("ENGINE FAILURE", color="#f57c00") # Orange
        self.btn_fuel = BigButton("FUEL EMPTY", color="#fbc02d") # Yellow
        self.btn_puncture = BigButton("TYRE PUNCTURE", color="#7b1fa2") # Purple
        self.btn_battery = BigButton("BATTERY ISSUE", color="#388e3c") # Green
        self.btn_medical = BigButton("MEDICAL", color="#1976d2") # Blue
        
        # Connect
        self.btn_accident.clicked.connect(lambda: self.trigger_emergency("ACCIDENT"))
        self.btn_engine.clicked.connect(lambda: self.trigger_emergency("ENGINE_FAILURE"))
        self.btn_fuel.clicked.connect(lambda: self.trigger_emergency("FUEL_EMPTY"))
        self.btn_puncture.clicked.connect(lambda: self.trigger_emergency("TYRE_PUNCTURE"))
        self.btn_battery.clicked.connect(lambda: self.trigger_emergency("BATTERY_ISSUE"))
        self.btn_medical.clicked.connect(lambda: self.trigger_emergency("MEDICAL"))

        grid_layout.addWidget(self.btn_accident, 0, 0)
        grid_layout.addWidget(self.btn_medical, 0, 1)
        grid_layout.addWidget(self.btn_engine, 1, 0)
        grid_layout.addWidget(self.btn_fuel, 1, 1)
        grid_layout.addWidget(self.btn_puncture, 2, 0)
        grid_layout.addWidget(self.btn_battery, 2, 1)
        
        main_layout.addLayout(grid_layout)
        
        # --- SOS Sphere (Bottom Center) ---
        bottom_bar = QHBoxLayout()
        bottom_bar.addStretch()
        
        self.sos_button = BigButton("SOS", color="#b71c1c")
        self.sos_button.setFixedSize(150, 150)
        self.sos_button.setStyleSheet("""
            QPushButton {
                background-color: #b71c1c; 
                color: white; 
                border-radius: 75px; 
                font-size: 36px; 
                font-weight: bold;
                border: 4px solid #ff5252;
            }
            QPushButton:hover {
                background-color: #f44336;
            }
            QPushButton:pressed {
                background-color: #8a0000;
            }
        """)
        self.sos_button.clicked.connect(lambda: self.trigger_emergency("SOS_PANIC"))
        
        bottom_bar.addWidget(self.sos_button)
        bottom_bar.addStretch()
        
        main_layout.addLayout(bottom_bar)

    def start_systems(self):
        # Update connection status loop
        self.timer = QTimer()
        self.timer.timeout.connect(self.update_status)
        self.timer.start(2000)
        
        # Start Voice Listening
        self.voice_engine.start_recognition_thread(self.handle_voice_command)
        self.status_voice.set_status("LISTENING", True)

    def update_status(self):
        # 1. Update GPS
        loc = self.location_service.get_current_location()
        self.status_gps.set_status(f"{loc['lat']:.4f}, {loc['lon']:.4f}", True)
        
        # 2. Sync Offline Data
        self.sync_manager.attempt_sync()
        
    @pyqtSlot(str)
    def handle_voice_command(self, text):
        print(f"Voice Command Received: {text}")
        if "help" in text or "emergency" in text or "accident" in text:
             # Map voice to type if possible, else generic
            self.trigger_emergency("VOICE_ACCIDENT")
        elif "cancel" in text:
            self.cancel_emergency()
        
    def trigger_emergency(self, type_str):
        self.safety_logic.trigger(type_str)

    def update_countdown(self, seconds):
        self.header_label.setText(f"SENDING ALERT IN {seconds}...")
        self.header_label.setStyleSheet("color: #ff1744; font-size: 36px; font-weight: bold;")
        self.voice_engine.speak(str(seconds))

    def on_emergency_confirmed(self, type_str):
        self.voice_engine.speak(f"Emergency Triggered. Type: {type_str}")
        
        loc = self.location_service.get_current_location()
        self.sync_manager.log_request(type_str, loc)
        
        self.header_label.setText(f"ALERT SENT: {type_str}")
        self.header_label.setStyleSheet("color: #ff1744; font-size: 30px; font-weight: bold;")
        
        # Visual feedback
        self.setStyleSheet("background-color: #2b0000;") # Red tint bg

    def on_emergency_cancelled(self):
        self.header_label.setText("Cancelled. Standing by.")
        self.header_label.setStyleSheet("font-size: 24px; color: #ddd; margin-top: 20px;")
        self.setStyleSheet(f"background-color: {Config.COLOR_BG};")
        self.voice_engine.speak("Emergency Cancelled")

    def cancel_emergency(self):
        self.safety_logic.cancel()

    def closeEvent(self, event):
        self.voice_engine.stop_recognition()
        self.sync_manager.close()
        event.accept()
