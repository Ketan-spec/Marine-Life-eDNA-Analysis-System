
import nest_asyncio
import uvicorn
import threading
import time
import os
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pyngrok import ngrok
import requests as req
import aiohttp
import asyncio

from plsi_engine import PLSICalculator

nest_asyncio.apply()

# ================================
# Create App
# ================================
app = FastAPI()

# ✅ Allow React frontend to call API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================================
# Initialize AI Engines
# ================================
print("⏳ Loading ML Models...")
calculator = PLSICalculator()
print("✅ ML Models loaded successfully!")

# ================================
# AQI Cache (reduces latency)
# ================================
cache = {"data": None, "timestamp": 0}

# ================================
# API Routes
# ================================
@app.get("/")
def home():
    return {"message": "✅ Lung Risk API Running!"}

@app.get("/predict")
def predict(aqi: int, spo2: float, age: int,
            smoker: bool, asthma: bool, heart_rate: int):
    # Construct required payload format for advanced ML calculation
    pollutants = {
        "pm25": aqi,  # We'll map AQI loosely to PM2.5 for calculation purposes here
        "pm10": 0,
        "o3": 0,
        "no2": 0
    }
    
    physiology = {
        "heart_rate": heart_rate,
        "spo2": spo2,
        "breathing_rate_lpm": 16, # Assume standard if not provided
        "systolic_bp": 120,
        "diastolic_bp": 80
    }
    
    profile = {
        "age": age,
        "pre_existing_conditions": ["asthma"] if asthma else [],
        "smoking_history": "active" if smoker else "none"
    }

    try:
        # Calculate Risk using Advanced ML
        print("🔍 Predicting Risk with PlsiEngine...")
        result = calculator.calculate(pollutants, physiology["breathing_rate_lpm"], profile, physiology)
        
        # Map Plsi Interpretation back to the 4 classes React expects
        interpretation = result.get('interpretation', 'Low')
        
        # Mapping Low, Mild, Medium, High, Extreme to LOW, MODERATE, HIGH, CRITICAL
        mapping = {
            "Low": "LOW",
            "Mild": "LOW",
            "Medium": "MODERATE",
            "High": "HIGH",
            "Extreme": "CRITICAL"
        }
        
        final_risk = mapping.get(interpretation, "MODERATE")
        
        return {
            "risk_level": final_risk,
            "detailed_analysis": result # Adding this in case frontend wants to consume more
        }
    except Exception as e:
        print(f"❌ Error in predict: {e}")
        return {"risk_level": "MODERATE", "error": str(e)}

# ================================
# Auth Routes (Mocked for Demo)
# ================================
from pydantic import BaseModel

class LoginRequest(BaseModel):
    email: str
    password: str

@app.post("/api/auth/login")
async def login(request: LoginRequest):
    # Only accept specific hardcoded credentials as requested
    if request.email == "test@example.com" and request.password == "1234":
        return {
            "token": "demo_secure_token_99x",
            "message": "Login successful"
        }
    return {"error": "Invalid credentials"}

@app.post("/api/auth/logout")
async def logout():
    return {"message": "Logged out"}

# ================================
# Dashboard Data Mocks
# ================================

@app.get("/api/dashboard/stats")
async def get_dashboard_stats():
    return {
        "total_users": 15420,
        "users_trend": "+12% this week",
        "avg_aqi": 128,
        "aqi_status": "Moderate",
        "active_alerts": 3,
        "hospital_admissions": 412,
        "admissions_trend": "trending_down"
    }

@app.get("/api/dashboard/health-trends")
async def get_health_trends():
    return [
        {"name": "Week 1", "health": 85, "pollution": 40},
        {"name": "Week 2", "health": 82, "pollution": 55},
        {"name": "Week 3", "health": 88, "pollution": 30},
        {"name": "Week 4", "health": 79, "pollution": 80},
    ]

@app.get("/api/dashboard/pollutants")
async def get_pollutants():
    # Use OpenWeatherMap for live pollutant data (Using Mumbai coords)
    url = "http://api.openweathermap.org/data/2.5/air_pollution?lat=19.0144&lon=72.8479&appid=552ed4fcdc04fa91b1506de56d1e1fe4"
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(url) as response:
                 data = await response.json()
                 comps = data["list"][0]["components"]
                 return [
                     {"name": "PM2.5", "value": round(comps.get("pm2_5", 45), 1), "fill": "#3b82f6"},
                     {"name": "PM10", "value": round(comps.get("pm10", 25), 1), "fill": "#22c55e"},
                     {"name": "O3", "value": round(comps.get("o3", 15), 1), "fill": "#a855f7"},
                     {"name": "NO2", "value": round(comps.get("no2", 15), 1), "fill": "#f59e0b"}
                 ]
    except Exception as e:
        print(f"Pollutant error: {e}")
        return [
            {"name": "PM2.5", "value": 45, "fill": "#3b82f6"},
            {"name": "PM10", "value": 25, "fill": "#22c55e"},
            {"name": "O3", "value": 15, "fill": "#a855f7"},
            {"name": "NO2", "value": 15, "fill": "#f59e0b"}
        ]

@app.get("/api/health/demographics")
async def get_health_demographics(condition: str = None, age: str = None):
    return [
        {"name": "North", "age0_17": 120, "age18_64": 300, "age65_plus": 80},
        {"name": "South", "age0_17": 90, "age18_64": 250, "age65_plus": 110},
        {"name": "East", "age0_17": 150, "age18_64": 400, "age65_plus": 90},
        {"name": "West", "age0_17": 80, "age18_64": 200, "age65_plus": 150},
    ]

@app.get("/api/health/correlation")
async def get_health_correlation():
    return [
        {"name": "Low AQI", "aqi": 30, "score": 95},
        {"name": "Med AQI", "aqi": 80, "score": 85},
        {"name": "High AQI", "aqi": 150, "score": 60},
        {"name": "Crit AQI", "aqi": 300, "score": 25},
    ]

@app.get("/api/alerts/active")
async def get_active_alerts():
    return [
        {"id": "a1", "severity": "CRITICAL", "title": "Industrial Smog", "location": "Sector 7", "population": 45000, "color": "red"},
        {"id": "a2", "severity": "HIGH", "title": "Ozone Levels Peaking", "location": "Downtown", "population": 120000, "color": "orange"},
    ]

@app.post("/api/alerts/{id}/acknowledge")
async def acknowledge_alert(id: str):
    return {"message": f"Alert {id} acknowledged"}

@app.post("/api/alerts/{id}/advisory")
async def issue_alert_advisory(id: str):
    return {"message": f"Advisory issued for alert {id}"}

@app.get("/api/analytics/historical")
async def get_historical_analytics(range: str = "12m"):
    return [
        {"month": "Jan", "pm25": 40, "o3": 20, "no2": 15, "respiratory": 100},
        {"month": "Feb", "pm25": 45, "o3": 25, "no2": 18, "respiratory": 110},
        {"month": "Mar", "pm25": 60, "o3": 35, "no2": 25, "respiratory": 150},
        {"month": "Apr", "pm25": 80, "o3": 50, "no2": 40, "respiratory": 200},
        {"month": "May", "pm25": 55, "o3": 30, "no2": 20, "respiratory": 130},
    ]

@app.get("/api/analytics/yoy")
async def get_yoy_analytics():
    return [
        {"aqi": 50, "admissions": 10},
        {"aqi": 100, "admissions": 45},
        {"aqi": 150, "admissions": 120},
        {"aqi": 200, "admissions": 250},
        {"aqi": 300, "admissions": 500},
    ]

class UserProfileData(BaseModel):
    name: str = "Dr. Jane Doe"
    role: str = "Pulmonologist"
    email: str = "jane.doe@example.com"
    avatar: str = ""
    avatar_url: str = "https://i.pravatar.cc/150?img=5"

profile_db = UserProfileData()

@app.get("/api/users/profile")
async def get_profile():
    return profile_db.model_dump()

@app.put("/api/users/profile")
async def update_profile(profile: UserProfileData):
    global profile_db
    profile_db = profile
    return {"message": "Profile updated", "data": profile_db.model_dump()}

@app.get("/api/workspaces/current")
async def get_workspace():
    return {
        "name": "Central Hospital Region 1",
        "timezone": "America/New_York",
        "primary_region": "New York City"
    }

@app.put("/api/workspaces/current")
async def update_workspace(workspace: dict):
    return {"message": "Workspace updated", "data": workspace}

@app.put("/api/users/notifications")
async def update_notifications(settings: dict):
    return {"message": "Notifications updated", "data": settings}

@app.get("/api/team/members")
async def get_team_members():
    return [
        {"id": "t1", "name": "Dr. Smith", "email": "smith@example.com", "role": "Admin"},
        {"id": "t2", "name": "Nurse Joy", "email": "joy@example.com", "role": "Viewer"},
    ]

class InviteRequest(BaseModel):
    email: str
    role: str

@app.post("/api/team/invite")
async def invite_member(req: InviteRequest):
    return {"message": f"Invited {req.email} as {req.role}"}

class ChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str

@app.post("/api/auth/password/change")
async def change_password(req: ChangePasswordRequest):
    return {"message": "Password changed successfully"}

@app.get("/api/map/sensors/live")
async def get_live_sensors():
    # Fetch live sensor data from OpenAQ API
    headers = {"X-API-Key": "58ff97a7fa9886353b93b115eb4eb31b11d74de7f6cd9c0918ea7d6a58f8e0b2"}
    try:
        async with aiohttp.ClientSession() as session:
             async with session.get("https://api.openaq.org/v3/locations/2178/latest", headers=headers) as response:
                 data = await response.json()
                 pm25_val = 12
                 lat = 35.1353
                 lng = -106.5847
                 
                 for res in data.get("results", []):
                     coords = res.get("coordinates", {})
                     lat = coords.get("latitude", lat)
                     lng = coords.get("longitude", lng)
                     # Look for PM2.5 
                     if res.get("sensorsId") == 3920 or res.get("sensorsId") == 5:
                         pm25_val = res.get("value", 12)
                 
                 return [{"id": "openaq-2178", "lat": lat, "lng": lng, "aqi": int(pm25_val * 3), "pm25": pm25_val}]
    except Exception as e:
         print(f"OpenAQ error: {e}")
         return [
             {"id": "s1", "lat": 40.7128, "lng": -74.0060, "aqi": 55, "pm25": 12},
             {"id": "s2", "lat": 40.7580, "lng": -73.9855, "aqi": 120, "pm25": 45},
         ]

@app.get("/api/map/zones")
async def get_zones():
    return [
        {"id": "z1", "name": "Industrial Sector", "severity": "HIGH", "polygon": [[40.7, -74.0], [40.75, -73.9], [40.6, -73.8]]}
    ]

@app.get("/cities-aqi")
async def get_cities_aqi():
    # ✅ Return cache if less than 5 mins old
    current_time = time.time()
    if cache["data"] and (current_time - cache["timestamp"]) < 300:
        print("⚡ Returning cached data!")
        return cache["data"]

    # Using OpenWeatherMap token for geolocated cities
    TOKEN = "552ed4fcdc04fa91b1506de56d1e1fe4"
    CITIES = {
        "mumbai": (19.0760, 72.8777),
        "delhi": (28.7041, 77.1025),
        "pune": (18.5204, 73.8567),
        "bangalore": (12.9716, 77.5946),
        "chennai": (13.0827, 80.2707),
        "kolkata": (22.5726, 88.3639)
    }

    # Fetch using OpenWeatherMap Air Pollution
    async def fetch_city(session, city, lat, lon):
        try:
            url = f"http://api.openweathermap.org/data/2.5/air_pollution?lat={lat}&lon={lon}&appid={TOKEN}"
            async with session.get(url) as response:
                data = await response.json()
                pm25 = data["list"][0]["components"].get("pm2_5", 15)
                return {
                    "city": city.capitalize(),
                    "aqi": int(pm25 * 3) # Approximate US AQI index from PM2.5 for dashboard
                }
        except:
            return {"city": city.capitalize(), "aqi": 0}

    async with aiohttp.ClientSession() as session:
        tasks = [fetch_city(session, city, coord[0], coord[1]) for city, coord in CITIES.items()]
        results = await asyncio.gather(*tasks)

    # Save to cache
    cache["data"] = list(results)
    cache["timestamp"] = current_time

    return cache["data"]

# ================================
# Start Server
# ================================
os.system("lsof -ti:8000 | xargs kill -9")
time.sleep(2)

def run():
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")

run()
# thread = threading.Thread(target=run, daemon=True)
# thread.start()
# time.sleep(4)
# print("✅ Server started!")

# ngrok.kill()
# time.sleep(1)
# ngrok.set_auth_token("3AIeg3zS439bMVIX9YTeRmJD1NT_2sa46BHKviVP2N9DmiPV1")  # ← your real token
# tunnel = ngrok.connect(8000)
# public_url = tunnel.public_url
# print(f"✅ Live at: {public_url}")
