# ThriveGuard AI - Implementation TODO

## ✅ Completed (Phase 1: MVP Structure)
- [x] Monorepo structure + README + Docker Compose
- [x] FastAPI backend with mock AI predictions
- [x] Next.js dashboard skeleton (KPI cards, table)
- [x] GEE data extraction service
- [x] CORS + health checks
- [x] Swagger API docs ready

## ✅ Complete (MVP Ready for Testing)
- [x] Backend API with mock predictions (/api/risks)
- [x] Stunning Next.js dashboard with map/table/KPIs
- [x] Docker Compose setup
- [x] GEE data extraction ready

**Test Now:**
```
cd thriveguard/backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
*New tab:* `cd thriveguard/dashboard && npm install && npm run dev`

**Docker:** `cd thriveguard && docker compose up --build`


## ⏳ Phase 2: Real AI + Data (Week 1-2)
- [ ] `earthengine authenticate` + test gee_data.py
- [ ] LSTM model training notebook (data/01_lstm_training.ipynb)
- [ ] Real school data CSV import (MoPSE EMIS)
- [ ] Cron job for daily predictions (Celery)

## 🗺 Phase 3: Enhanced Dashboard (Week 3)
- [ ] shadcn/ui components (card, badge, table)
- [ ] Leaflet map integration with school markers
- [ ] Real-time updates (TanStack Query)
- [ ] Role-based views (Admin/District)

## 📱 Phase 4: Flutter Mobile (Week 4-5)
- [ ] `flutter create mobile`
- [ ] Offline-first with Isar DB
- [ ] Supabase sync
- [ ] Push notifications for high-risk

## 📲 Phase 5: USSD/SMS Alerts (Week 6)
- [ ] Africa's Talking integration
- [ ] USSD webhook (*123# menu)
- [ ] Auto-SMS for risk > 0.7

## 🛡️ Phase 6: Production (Week 7+)
- [ ] PostgreSQL/PostGIS setup
- [ ] MLflow model registry
- [ ] Railway/Render deployment
- [ ] Monitoring (Sentry)

**Next Command:** Run `docker compose up` or manual backend/dashboard to test MVP!
