from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.models.user import User, UserRole
from app.schemas.user import UserCreate, UserUpdate
from app.core.security import hash_password

class EmailAlreadyExists(Exception):
    pass

class CannotDeleteWithActivities(Exception):
    pass

def _normalize_input(data):
    # acepta campos en español e inglés y los normaliza
    name = data.get("name") or data.get("nombre")
    email = data.get("email") or data.get("correo")
    role = data.get("role") or data.get("rol") or "employee"
    password = data.get("password")
    return name, email, role, password

def create_user(db: Session, payload: dict) -> User:
    name, email, role, password = _normalize_input(payload)
    user = User(
        name=name,
        email=email,
        password_hash=hash_password(password),
        role=UserRole(role),
        is_active=True
    )
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise EmailAlreadyExists("Email ya registrado")
    db.refresh(user)
    return user

def update_user(db: Session, user: User, payload: dict) -> User:
    name, email, role, password = _normalize_input(payload)
    if name:
        user.name = name
    if email:
        user.email = email
    if role:
        user.role = UserRole(role)
    if payload.get("is_active") is not None:
        user.is_active = payload.get("is_active")
    if password:
        user.password_hash = hash_password(password)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
    db.refresh(user)
    return user

def delete_user(db: Session, user: User):
    if user.has_activities:
        raise CannotDeleteWithActivities("No se puede eliminar: tiene actividades asociadas. Use desactivar usuario.")
    db.delete(user)
    db.commit()

def deactivate_user(db: Session, user: User):
    user.is_active = False
    db.commit()
    db.refresh(user)
    return user
