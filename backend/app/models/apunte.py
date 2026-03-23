from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ApunteBase(BaseModel):
    titulo: str
    descripcion: str
    materia: str
    carrera: str
    archivo_url: str
    autor_id: str
    votos: int = 0
    created_at: Optional[datetime] = None

class Apunte(ApunteBase):
    id: str
