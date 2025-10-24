from pydantic import BaseModel, EmailStr

class LoginIn(BaseModel):
    email: EmailStr | None = None
    correo: EmailStr | None = None
    password: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"

class SessionStatus(BaseModel):
    active: bool
    role: str | None = None
    user_id: int | None = None
