from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.api.v1 import auth, analytics, users
from backend.app.database.session import engine, Base
import os
from dotenv import load_dotenv

# Import models so Base knows about them before create_all
from backend.app.models import user, customer, analytics as analytics_model, audit  # noqa

load_dotenv()

app = FastAPI(
    title="RK Construction API",
    description="Backend API for Construction Management System",
    version="1.0.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json"
)

# CORS configuration - allows frontend to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    # Auto-create all tables on startup
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully.")

# Include routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(users.router, prefix="/api/v1/users", tags=["Users"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["Analytics"])

@app.get("/")
def root():
    return {
        "message": "Welcome to RK Construction API",
        "status": "running",
        "docs": "/api/docs",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host="0.0.0.0", port=8000, reload=True)
