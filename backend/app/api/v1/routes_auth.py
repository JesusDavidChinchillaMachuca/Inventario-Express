from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from app.schemas.auth import LoginIn, TokenOut, SessionStatus
from app.services.auth_service import authenticate_user, create_session_and_token, revoke_session, validate_token_and_session
from app.api.v1.deps import get_db

router = APIRouter(tags=["auth"])
security = HTTPBearer()

@router.post("/auth/login", response_model=TokenOut)
def login(data: LoginIn, db: Session = Depends(get_db)):
    # permite usar campo correo o email
    email = data.email or data.correo
    user = authenticate_user(db, email, data.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales inválidas")
    token = create_session_and_token(db, user)
    return TokenOut(access_token=token)

@router.post("/auth/logout")
def logout(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    token = credentials.credentials
    payload = validate_token_and_session(db, token)
    revoke_session(db, payload.get("jti"))
    return {"message": "Sesión cerrada"}

@router.get("/auth/session", response_model=SessionStatus)
def session_status(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    token = credentials.credentials
    payload = validate_token_and_session(db, token)
    return SessionStatus(active=True, role=payload.get("role"), user_id=int(payload.get("sub")))
