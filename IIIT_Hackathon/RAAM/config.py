import os

class Config:
    APP_NAME = "RAAM"
    WINDOW_TITLE = "RAAM - Road Accident Assistance Mechanism"
    WINDOW_SIZE = (1024, 768)
    
    # Paths
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    DB_PATH = os.path.join(BASE_DIR, 'data', 'app.db')
    RESOURCES_DIR = os.path.join(BASE_DIR, 'resources')
    
    # Feature Flags
    ENABLE_VOICE = True
    SIMULATE_OFFLINE = False
    
    # Colors
    COLOR_BG = "#1e1e1e"
    COLOR_PRIMARY = "#2979ff"
    COLOR_DANGER = "#ff1744"
    COLOR_TEXT = "#ffffff"
    COLOR_ACCENT = "#00e676"
