from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Literal

Role = Literal["admin", "employee"]

class UserBase(BaseModel):
    # aceptamos tanto nombre/correo como name/email
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    nombre: Optional[str] = Field(None, min_length=2, max_length=120)
    email: Optional[EmailStr] = None
    correo: Optional[EmailStr] = None
    role: Role = "employee"
    rol: Optional[Role] = None
    is_active: bool = True

class UserCreate(UserBase):
    password: str = Field(min_length=6, max_length=64)

class UserUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=2, max_length=120)
    nombre: Optional[str] = Field(default=None, min_length=2, max_length=120)
    role: Optional[Role] = None
    rol: Optional[Role] = None
    is_active: Optional[bool] = None
    password: Optional[str] = Field(default=None, min_length=6, max_length=64)

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: Role
    is_active: bool

    class Config:
        from_attributes = True
