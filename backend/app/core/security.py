from datetime import datetime, timedelta, timezone
from jose import jwt
from passlib.context import CryptContext
import uuid
from app.core.config import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(password: str, hashed: str) -> bool:
    return pwd_context.verify(password, hashed)

def create_access_token(sub: str, role: str, expires_minutes: int | None = None):
    expire = datetime.now(timezone.utc) + timedelta(minutes=expires_minutes or settings.JWT_EXPIRE_MINUTES)
    jti = str(uuid.uuid4())
    to_encode = {
        "sub": sub,
        "role": role,
        "exp": expire,
        "jti": jti
    }
    encoded = jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)
    return encoded, jti, expire
