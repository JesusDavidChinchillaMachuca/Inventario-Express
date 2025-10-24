from sqlalchemy.orm import Session
from jose import jwt, JWTError
from fastapi import HTTPException, status
from app.models.user import User
from app.models.session import Session as SessionModel
from app.core.security import verify_password, create_access_token
from app.core.config import settings

def authenticate_user(db: Session, email: str, password: str) -> User | None:
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Usuario desactivado")
    return user

def create_session_and_token(db: Session, user: User):
    token, jti, exp = create_access_token(sub=str(user.id), role=user.role.value)
    sess = SessionModel(user_id=user.id, jti=jti, token_exp=exp)
    db.add(sess)
    db.commit()
    db.refresh(sess)
    return token

def revoke_session(db: Session, jti: str):
    sess = db.query(SessionModel).filter(SessionModel.jti == jti, SessionModel.is_revoked == False).first()
    if sess:
        sess.is_revoked = True
        db.commit()

def validate_token_and_session(db: Session, token: str):
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.JWT_ALGORITHM])
    except JWTError:
        raise HTTPException(status_code=401, detail="Token inválido")

    jti = payload.get("jti")
    if not jti:
        raise HTTPException(status_code=401, detail="Token inválido")

    sess = db.query(SessionModel).filter(SessionModel.jti == jti).first()
    if not sess or sess.is_revoked:
        raise HTTPException(status_code=401, detail="Sesión no válida")

    return payload
