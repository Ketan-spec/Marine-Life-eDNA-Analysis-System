import sqlite3
from datetime import datetime

DB_NAME = "emergency_logs.db"


def init_db():
    """Create database and table if not exists"""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS emergency_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT,
            query TEXT,
            response TEXT,
            event_type TEXT
        )
    """)

    conn.commit()
    conn.close()


def save_log(query, response, event_type="user_emergency"):
    """Insert a new emergency record"""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO emergency_logs (timestamp, query, response, event_type)
        VALUES (?, ?, ?, ?)
    """, (
        datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        query,
        response,
        event_type
    ))

    conn.commit()
    conn.close()
