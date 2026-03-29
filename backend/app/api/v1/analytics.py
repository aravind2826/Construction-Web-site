from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database.session import get_db
from backend.app.schemas.analytics import InteractionCreate, AnalyticsSummary
from backend.app.models.analytics import Interaction
from backend.app.models.user import User

router = APIRouter()

@router.post("/track", response_model=dict)
def track_event(event: InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = Interaction(
        event_type=event.event_type,
        page=event.page,
        metadata_json=event.metadata_json
    )
    db.add(db_interaction)
    db.commit()
    return {"status": "tracked"}

@router.get("/summary", response_model=AnalyticsSummary)
def get_analytics_summary(db: Session = Depends(get_db)):
    total_users = db.query(User).count()
    total_events = db.query(Interaction).count()
    page_views = db.query(Interaction).filter(Interaction.event_type == "page_view").count()
    contact_requests = db.query(Interaction).filter(Interaction.event_type == "contact_form").count()
    
    return {
        "total_users": total_users,
        "total_events": total_events,
        "page_views": page_views,
        "contact_requests": contact_requests
    }
