from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.services.auth_service import validate_token_and_session
from app.models.user import User, UserRole

reusable_oauth2 = HTTPBearer()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_payload(
    credentials: HTTPAuthorizationCredentials = Depends(reusable_oauth2),
    db: Session = Depends(get_db)
):
    token = credentials.credentials
    payload = validate_token_and_session(db, token)
    return payload

def require_role(*roles: UserRole):
    def wrapper(payload = Depends(get_current_payload)):
        role = payload.get("role")
        if role not in [r.value for r in roles]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No autorizado")
        return payload
    return wrapper

def get_current_user(db: Session = Depends(get_db), payload = Depends(get_current_payload)) -> User:
    user_id = int(payload.get("sub"))
    user = db.query(User).get(user_id)
    if not user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")
    return user
