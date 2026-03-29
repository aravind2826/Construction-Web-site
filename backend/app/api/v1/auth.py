from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.schemas.user import UserCreate, LoginRequest, User as UserSchema
from backend.app.schemas.token import Token
from backend.app.models.user import User
from backend.app.auth.security import get_password_hash, verify_password, create_access_token, create_refresh_token
from backend.app.models.audit import AuditLog

router = APIRouter()

@router.post("/register", response_model=dict)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this email already exists in the system",
        )
    
    db_user = User(
        email=user_in.email,
        password_hash=get_password_hash(user_in.password),
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    # Audit Log
    audit = AuditLog(user_id=db_user.id, action="registration_success")
    db.add(audit)
    db.commit()
    
    return {"message": "User created", "user_id": str(db_user.id)}

@router.post("/login", response_model=Token)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.password_hash):
        # Audit Log for failure
        audit = AuditLog(action="login_failed", ip_address=None) # Normally get from request
        db.add(audit)
        db.commit()
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = create_access_token(subject=user.id)
    refresh_token = create_refresh_token(subject=user.id)
    
    # Audit Log for success
    audit = AuditLog(user_id=user.id, action="login_success")
    db.add(audit)
    db.commit()
    
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
    }
