# RK Builder Construction Management System

## 🚀 Project Overview

**RK Builder** is a full-stack web application for a Coimbatore-based construction company (RK Builder, founded by C. Rajendran) specializing in:
- Residential houses, luxury villas, apartments
- Commercial buildings
- Material supply & logistics
- Engineering supervision & renovations

**Key Features**:
- Premium responsive frontend: Hero stats, service cards, project filtering (completed/ongoing), pricing tiers (₹2300-3600/sqft), testimonials, estimate modal
- Secure backend: User auth, analytics tracking, audit logs
- Local SQLite DB with Docker/PostgreSQL support
- Glassmorphism UI, scroll animations, WhatsApp integration, SEO-optimized

The app serves as a portfolio/lead-gen site + admin dashboard for project management.

## 🛠 Technology Stack

### Frontend
| Tech | Details |
|------|---------|
| HTML5/CSS3/JS | Vanilla JS w/ IntersectionObserver animations |
| Styles | `index.css`, `animations.css` (fadeInUp/scaleIn), `whatsapp.css` |
| Fonts/Icons | Poppins/Inter, Lucide |
| Features | Responsive grid, modals, filters, counters |

### Backend (FastAPI)
| Tech | Version/Details |
|------|-----------------|
| FastAPI | 0.109.2 (w/ Swagger `/api/docs`) |
| SQLAlchemy | 2.0.27 ORM |
| Alembic | 1.13.1 migrations |
| Auth | JWT (python-jose), passlib/bcrypt, OAuth2 |
| Pydantic | Schemas/validation |
| DB | SQLite (`construction_local.db`), PostgreSQL-ready |

**Models**: User (roles/permissions), Customer, Interaction (analytics), AuditLog

**API Endpoints**:
```
POST /api/v1/auth/register, /login     # JWT tokens
GET  /api/v1/users/me                  # Profile
POST /api/v1/analytics/track           # Events
GET  /api/v1/analytics/summary         # Stats
```

**requirements.txt** (full list):
```
fastapi==0.109.2
uvicorn[standard]==0.27.1
sqlalchemy==2.0.27
psycopg2-binary==2.9.9
alembic==1.13.1
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.9
redis==5.0.1
python-dotenv==1.0.1
pydantic[email]==2.6.1
gunicorn==21.2.0
```

### Infrastructure
- **Docker**: `docker-compose.yml` (Postgres+Redis+backend)
- **Scripts**: `serve.ps1` (frontend dev), `replace_projects.ps1`
- **Assets**: Logos, Unsplash images

## 📁 Structure
```
.
├── index.html          # Landing page
├── index.css/js        # Core UI/animations
├── backend/            # FastAPI app
│   ├── app/main.py
│   ├── api/v1/*.py
│   ├── models/*.py
│   ├── schemas/*.py
│   └── docker-compose.yml
├── construction_local.db
└── *.md (docs/plans)
```

## 🔧 Setup & Workflow

### Backend
```bash
cd backend
pip install -r requirements.txt
# Edit .env: DATABASE_URL=sqlite:///../../construction_local.db
uvicorn app.main:app --reload --port 8000
# Tables auto-created on startup
# Visit: http://localhost:8000/api/docs
```

### Frontend
```powershell
.\serve.ps1  # Or VSCode Live Server on index.html
```

### Docker (Prod)
```bash
cd backend
docker-compose up
```

### Full Workflow
1. **Dev**: Backend (uvicorn reload) + Frontend (Live Server)
2. **Test**: Register/login → Track analytics → View `/me`
3. **DB Mgmt**: Alembic `upgrade head` for migrations
4. **Deploy**: Docker backend + static host (Netlify) for frontend

## 📈 Usage Examples
- **Lead Gen**: Submit estimate modal → Backend analytics
- **Admin**: JWT login → `/api/v1/analytics/summary`
- **Portfolio**: Filter projects client-side

## 📋 Docs
- `PROJECT_NOTES.md`: Brand colors (#0F2B3D navy, #C69C6D gold)
- `ANIMATION_PLAN.md`: UI polish roadmap
- `PROJECT_DOCUMENTATION_CODE.md`: Sample schemas

**Precision. Performance. Perfection.** 🚧✨
