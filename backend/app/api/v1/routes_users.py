from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List
from app.schemas.user import UserCreate, UserUpdate, UserOut
from app.models.user import User, UserRole
from app.services.user_service import create_user, update_user, delete_user, deactivate_user, EmailAlreadyExists, CannotDeleteWithActivities
from app.api.v1.deps import require_role, get_db

router = APIRouter(prefix="/users", tags=["users"])

@router.post("", response_model=UserOut, dependencies=[Depends(require_role(UserRole.admin))])
def create_user_endpoint(payload: dict, db: Session = Depends(get_db)):
    try:
        user = create_user(db, payload)
    except EmailAlreadyExists:
        raise HTTPException(status_code=400, detail="Email ya registrado")
    return user

@router.get("", response_model=List[UserOut], dependencies=[Depends(require_role(UserRole.admin))])
def list_users(db: Session = Depends(get_db),
               q: str | None = Query(default=None),
               is_active: bool | None = Query(default=None)):
    query = db.query(User)
    if q:
        q_like = f"%{q}%"
        query = query.filter((User.name.ilike(q_like)) | (User.email.ilike(q_like)))
    if is_active is not None:
        query = query.filter(User.is_active == is_active)
    return query.order_by(User.id.desc()).all()

@router.get("/{user_id}", response_model=UserOut, dependencies=[Depends(require_role(UserRole.admin))])
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="No encontrado")
    return user

@router.put("/{user_id}", response_model=UserOut, dependencies=[Depends(require_role(UserRole.admin))])
def update_user_endpoint(user_id: int, payload: dict, db: Session = Depends(get_db)):
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="No encontrado")
    user = update_user(db, user, payload)
    return user

@router.delete("/{user_id}", dependencies=[Depends(require_role(UserRole.admin))])
def delete_user_endpoint(user_id: int, db: Session = Depends(get_db)):
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="No encontrado")
    try:
        delete_user(db, user)
    except CannotDeleteWithActivities:
        raise HTTPException(status_code=409, detail="No se puede eliminar. Ofrecer 'desactivar usuario'.")
    return {"message": "Usuario eliminado"}

@router.patch("/{user_id}/deactivate", response_model=UserOut, dependencies=[Depends(require_role(UserRole.admin))])
def deactivate_user_endpoint(user_id: int, db: Session = Depends(get_db)):
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="No encontrado")
    user = deactivate_user(db, user)
    return user
