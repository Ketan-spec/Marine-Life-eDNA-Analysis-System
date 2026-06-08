import random
import time

class LocationService:
    def __init__(self):
        self.latitude = 12.9716  # Default: Bangalore
        self.longitude = 77.5946
        self.is_simulated = True

    def get_current_location(self):
        """
        Simulates GPS drift to make it feel alive.
        Returns: (lat, lon, accuracy_meters)
        """
        # Add random drift
        lat_drift = random.uniform(-0.0001, 0.0001)
        lon_drift = random.uniform(-0.0001, 0.0001)
        
        self.latitude += lat_drift
        self.longitude += lon_drift
        
        return {
            "lat": round(self.latitude, 6),
            "lon": round(self.longitude, 6),
            "accuracy": random.randint(5, 20),
            "timestamp": time.time()
        }

    def get_address_string(self):
        # In a real app, reverse geocoding would happen here.
        # For offline/simulation, we return a mock address.
        addresses = [
            "MG Road, Bangalore",
            "Indiranagar 100ft Road",
            "Koramangala 4th Block",
            "Outer Ring Road, Marathahalli"
        ]
        return random.choice(addresses)
