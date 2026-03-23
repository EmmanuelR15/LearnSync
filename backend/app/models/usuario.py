from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UsuarioBase(BaseModel):
    username: str
    email: str
    carrera: str
    xp: int = 0
    avatar_url: Optional[str] = None
    created_at: Optional[datetime] = None

class Usuario(UsuarioBase):
    id: str
