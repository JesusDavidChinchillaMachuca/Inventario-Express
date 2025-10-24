from app.db.session import SessionLocal
from app.models.user import User, UserRole
from app.core.security import hash_password
from app.db.base import Base
from sqlalchemy import create_engine
from app.core.config import settings

engine = create_engine(settings.DATABASE_URL)
Base.metadata.create_all(bind=engine)

db = SessionLocal()
admin = db.query(User).filter(User.email == "admin@example.com").first()
if not admin:
    admin = User(
        name="Admin",
        email="admin@example.com",
        password_hash=hash_password("Admin123*"),
        role=UserRole.admin,
        is_active=True
    )
    db.add(admin)
    db.commit()
    print("Admin creado: admin@example.com / Admin123*")
else:
    print("Admin ya existe")
db.close()
