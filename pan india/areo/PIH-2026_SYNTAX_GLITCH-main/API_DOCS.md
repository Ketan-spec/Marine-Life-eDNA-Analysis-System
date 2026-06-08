
# LungIQ Backend API Documentation 🫁

## Base URL
https://marleen-unbeneficent-prognosticatively.ngrok-free.dev/
## Important Header
Add this to EVERY request:
ngrok-skip-browser-warning: true

---

## Endpoint 1 — Check API Status
GET /

Response:
{"message": "✅ Lung Risk API Running!"}

---

## Endpoint 2 — Predict Lung Risk
GET /predict

Parameters:
| Name       | Type    | Example |
|------------|---------|---------|
| aqi        | int     | 250     |
| spo2       | float   | 94.0    |
| age        | int     | 45      |
| smoker     | bool    | true    |
| asthma     | bool    | true    |
| heart_rate | int     | 88      |

Example URL:
/predict?aqi=250&spo2=94&age=45&smoker=true&asthma=true&heart_rate=88

Response:
{"risk_level": "CRITICAL"}

Risk Levels: LOW, MODERATE, HIGH, CRITICAL

---

## Endpoint 3 — India Cities AQI
GET /cities-aqi

Response:
[
  {"city": "Mumbai",    "aqi": 71},
  {"city": "Delhi",     "aqi": 107},
  {"city": "Pune",      "aqi": 232},
  {"city": "Bangalore", "aqi": 68},
  {"city": "Chennai",   "aqi": 30},
  {"city": "Kolkata",   "aqi": 165}
]

---

## Endpoint 4 — World Cities AQI
GET /world-aqi

Response:
[
  {"city": "Pune", "country": "India",
   "aqi": 232, "level": "Very Unhealthy"},
  ...29 cities sorted by AQI
]

---

## Endpoint 5 — AI Health Advice
GET /health-advice

Parameters:
| Name       | Type    | Example    |
|------------|---------|------------|
| aqi        | int     | 232        |
| spo2       | float   | 94.0       |
| age        | int     | 45         |
| smoker     | bool    | true       |
| asthma     | bool    | true       |
| heart_rate | int     | 88         |
| risk_level | string  | CRITICAL   |

Response:
{
  "status": "success",
  "advice": {
    "situation": "You are at critical risk...",
    "tips": ["tip1", "tip2", "tip3"],
    "food": "drink recommendation",
    "warning": "warning sign"
  }
}

---

## React Code Examples

### Fetch Cities AQI:
const BASE_URL = "https://marleen-unbeneficent-prognosticatively.ngrok-free.dev/"
const HEADERS = { "ngrok-skip-browser-warning": "true" }

const getCitiesAQI = async () => {
  const res = await fetch(`${BASE_URL}/cities-aqi`,
    { headers: HEADERS })
  return await res.json()
}

### Predict Risk:
const predictRisk = async (userData) => {
  const params = new URLSearchParams(userData)
  const res = await fetch(`${BASE_URL}/predict?${params}`,
    { headers: HEADERS })
  return await res.json()
}

### Get AI Advice:
const getAdvice = async (userData) => {
  const params = new URLSearchParams(userData)
  const res = await fetch(`${BASE_URL}/health-advice?${params}`,
    { headers: HEADERS })
  return await res.json()
}

### Get World AQI:
const getWorldAQI = async () => {
  const res = await fetch(`${BASE_URL}/world-aqi`,
    { headers: HEADERS })
  return await res.json()
}
