from typing import Optional, Dict, Any
from pydantic import BaseModel
from datetime import datetime

class InteractionBase(BaseModel):
    event_type: str
    page: str
    metadata_json: Optional[Dict[str, Any]] = None

class InteractionCreate(InteractionBase):
    pass

class Interaction(InteractionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class AnalyticsSummary(BaseModel):
    total_users: int
    total_events: int
    page_views: int
    contact_requests: int
