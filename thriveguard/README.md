# ThriveGuard AI - Zimbabwe School Climate-Health Early Warning System

## 🚀 Quick Start (MVP)

1. **Clone/Setup:**
   ```
   cd thriveguard
   ```

2. **Backend (FastAPI):**
   ```
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```
   API Docs: http://localhost:8000/docs

3. **Dashboard (Next.js):**
   ```
   cd dashboard
   npm install
   npm run dev
   ```
   Visit: http://localhost:3000

4. **Docker (One-Click):**
   ```
   docker compose up --build
   ```

## 📁 Structure
```
thriveguard/
├── backend/          # FastAPI + Mock AI + GEE ready
├── dashboard/        # Next.js 15 + shadcn + Leaflet map
├── mobile/           # Flutter offline-first (coming)
├── data/             # Jupyter + ML pipelines
├── docker-compose.yml
└── README.md
```

## 🛠 Tech Stack
- **Backend:** FastAPI, TensorFlow, Google Earth Engine
- **Frontend:** Next.js 15, Tailwind, shadcn/ui, Leaflet
- **Mobile:** Flutter + offline sync (Isar/Supabase)
- **Data:** PostgreSQL/PostGIS + TimescaleDB
- **Alerts:** Africa's Talking USSD/SMS

## 📈 Features (Live MVP)
✅ Stunning dark-mode dashboard  
✅ Interactive risk map (Zimbabwe schools)  
✅ Real-time mock AI predictions  
✅ Responsive school risk table  
✅ KPI cards (high-risk count, avg risk)  
✅ GEE data extraction ready  
✅ Docker Compose orchestration  
✅ API-first (Swagger docs)  

## 🚀 Next Phases
1. [ ] Real GEE + LSTM model  
2. [ ] PostgreSQL + Supabase integration  
3. [ ] Flutter mobile app  
4. [ ] Africa's Talking USSD/SMS  
5. [ ] Background ML jobs (Celery)  

**Earth Engine Setup:** `pip install earthengine-api && earthengine authenticate`

Built for UNICEF Zimbabwe pilot. 🇿🇼✨
