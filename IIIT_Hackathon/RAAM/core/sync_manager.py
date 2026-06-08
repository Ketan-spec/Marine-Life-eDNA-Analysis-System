import sqlite3
import time
import threading
import requests
from config import Config

class SyncManager:
    def __init__(self):
        self.conn = sqlite3.connect(Config.DB_PATH, check_same_thread=False)
        self.create_tables()
        self.is_running = False

    def create_tables(self):
        cursor = self.conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS emergency_requests (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                type TEXT NOT NULL,
                latitude REAL,
                longitude REAL,
                timestamp REAL,
                status TEXT DEFAULT 'PENDING'
            )
        ''')
        self.conn.commit()

    def log_request(self, request_type, location):
        """
        Logs a request locally.
        location: dict with 'lat', 'lon'
        """
        cursor = self.conn.cursor()
        cursor.execute('''
            INSERT INTO emergency_requests (type, latitude, longitude, timestamp)
            VALUES (?, ?, ?, ?)
        ''', (request_type, location['lat'], location['lon'], time.time()))
        self.conn.commit()
        print(f"Logged request: {request_type} at {location}")
        
    def attempt_sync(self):
        """
        Tries to push pending requests to a server.
        For this prototype, it just simulates a success if online.
        """
        if Config.SIMULATE_OFFLINE:
            print("Offline mode simulated. Sync deferred.")
            return

        cursor = self.conn.cursor()
        cursor.execute("SELECT * FROM emergency_requests WHERE status='PENDING'")
        pending_requests = cursor.fetchall()
        
        if not pending_requests:
            return

        try:
            # Simulate network check
            # In real app: requests.post(API_URL, json=payload)
            print("Network available. Syncing...")
            time.sleep(1) # Sim latency
            
            ids_to_update = [r[0] for r in pending_requests]
            cursor.execute(f"UPDATE emergency_requests SET status='SYNCED' WHERE id IN ({','.join(['?']*len(ids_to_update))})", ids_to_update)
            self.conn.commit()
            print(f"Synced {len(pending_requests)} requests.")
            
        except Exception as e:
            print(f"Sync failed: {e}")

    def close(self):
        self.conn.close()
