import sys
from PyQt6.QtWidgets import QApplication
from ui.main_window import MainWindow
from config import Config

def main():
    app = QApplication(sys.argv)
    
    # Load stylesheet
    try:
        with open(f"{Config.RESOURCES_DIR}/styles.qss", "r") as f:
            app.setStyleSheet(f.read())
    except FileNotFoundError:
        print("Stylesheet not found, using defaults.")
    
    window = MainWindow()
    window.show()
    
    sys.exit(app.exec())

if __name__ == "__main__":
    main()
