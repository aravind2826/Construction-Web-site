from fastapi import APIRouter, Depends
from backend.app.auth.deps import get_current_active_user
from backend.app.models.user import User
from backend.app.schemas.user import User as UserSchema

router = APIRouter()

@router.get("/me", response_model=UserSchema)
def read_user_me(
    current_user: User = Depends(get_current_active_user),
):
    return current_user
