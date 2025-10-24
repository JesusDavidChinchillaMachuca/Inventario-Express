from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1 import routes_auth, routes_users
from app.db.session import engine
from app.db.base import Base
from app.models.user import User
from app.models.session import Session

app = FastAPI(title="Inventario-Express - Backend")

# crea tablas si no existen (útil para inicio rápido)
Base.metadata.create_all(bind=engine)

origins = settings.CORS_ORIGINS if settings.CORS_ORIGINS else ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes_auth.router, prefix="/api/v1")
app.include_router(routes_users.router, prefix="/api/v1")

@app.get("/health")
def health():
    return {"status": "ok"}
