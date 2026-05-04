from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import pandas as pd
import numpy as np
from datetime import datetime
import random
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="ThriveGuard AI API",
    description="Zimbabwe School Climate-Health Early Warning System",
    version="1.0.0"
)

# CORS for dashboard
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SchoolRisk(BaseModel):
    school_id: str
    school_name: str
    district: str
    risk_score: float  # 0-1
    risk_level: str
    predicted_attendance_drop: int
    main_threat: str
    recommendation: str
    lat: float
    lon: float
    last_updated: str

# Mock Zimbabwe schools database (add real from EMIS CSV later)
schools_db = [
    {"id": "SCH001", "name": "Marondera Rural Primary School", "district": "Mashonaland East", "lat": -18.20, "lon": 31.50},
    {"id": "SCH002", "name": "Chipinge High School", "district": "Manicaland", "lat": -20.10, "lon": 32.60},
    {"id": "SCH003", "name": "Bulawayo Primary", "district": "Bulawayo", "lat": -17.83, "lon": 31.03},
    {"id": "SCH004", "name": "Mutare Secondary", "district": "Manicaland", "lat": -18.97, "lon": 32.63},
    {"id": "SCH005", "name": "Gweru Adventist", "district": "Midlands", "lat": -19.42, "lon": 29.83},
    {"id": "SCH006", "name": "Hwange Colliery", "district": "Matabeleland North", "lat": -18.35, "lon": 26.50},
]

def generate_mock_ai_prediction():
    """Mock LSTM + GEE predictions (replace with real model)"""
    predictions = []
    threats = ["Drought/Malnutrition", "Flood/WASH Outbreak", "Heatwave Illness", "Combined"]
    recommendations = {
        "Drought/Malnutrition": "Pre-position RUTF & school feeding",
        "Flood/WASH Outbreak": "Water purification tablets & cholera alerts",
        "Heatwave Illness": "Hydration stations & early dismissal",
        "Combined": "Multi-hazard response - activate district EOC"
    }
    
    for school in schools_db:
        risk = round(np.random.uniform(0.15, 0.95), 3)
        level = "High" if risk > 0.7 else "Medium" if risk > 0.4 else "Low"
        dropout_pct = int(risk * np.random.uniform(20, 50))
        threat = np.random.choice(threats)
        rec = recommendations.get(threat, "Monitor closely")
        
        predictions.append(SchoolRisk(
            school_id=school["id"],
            school_name=school["name"],
            district=school["district"],
            risk_score=risk,
            risk_level=level,
            predicted_attendance_drop=dropout_pct,
            main_threat=threat,
            recommendation=rec,
            lat=school["lat"],
            lon=school["lon"],
            last_updated=datetime.now().isoformat()
        ))
    return predictions

@app.get("/api/risks", response_model=List[SchoolRisk])
async def get_school_risks():
    """Get all school risk predictions"""
    return generate_mock_ai_prediction()

@app.get("/api/schools/{school_id}", response_model=SchoolRisk)
async def get_school_risk(school_id: str):
    """Get specific school risk"""
    predictions = generate_mock_ai_prediction()
    school_risk = next((p for p in predictions if p.school_id == school_id), None)
    if not school_risk:
        raise HTTPException(status_code=404, detail="School not found")
    return school_risk

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "ThriveGuard AI Backend",
        "timestamp": datetime.now().isoformat(),
        "schools_monitored": len(schools_db)
    }

@app.get("/")
async def root():
    return {"message": "ThriveGuard AI Backend - API ready", "docs": "/docs"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
