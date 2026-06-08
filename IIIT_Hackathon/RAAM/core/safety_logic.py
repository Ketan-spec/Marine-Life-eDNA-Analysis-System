from PyQt6.QtCore import QObject, QTimer, pyqtSignal

class SafetyLogic(QObject):
    """
    Manages the emergency state machine:
    IDLE -> COUNTDOWN -> EMERGENCY_ACTIVE
    """
    countdown_tick = pyqtSignal(int)
    emergency_activated = pyqtSignal(str) # type
    emergency_cancelled = pyqtSignal()
    
    def __init__(self):
        super().__init__()
        self.state = "IDLE"
        self.timer = QTimer()
        self.timer.timeout.connect(self._on_tick)
        self.countdown_val = 5
        self.current_type = None

    def trigger(self, emergency_type):
        if self.state == "IDLE":
            self.state = "COUNTDOWN"
            self.current_type = emergency_type
            self.countdown_val = 5
            self.countdown_tick.emit(self.countdown_val)
            self.timer.start(1000)

    def cancel(self):
        self.state = "IDLE"
        self.timer.stop()
        self.emergency_cancelled.emit()

    def _on_tick(self):
        self.countdown_val -= 1
        if self.countdown_val > 0:
            self.countdown_tick.emit(self.countdown_val)
        else:
            self.timer.stop()
            self.confirm_emergency()

    def confirm_emergency(self):
        self.state = "EMERGENCY_ACTIVE"
        self.emergency_activated.emit(self.current_type)
