from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class HiloBase(BaseModel):
    titulo: str
    contenido: str
    categoria: str
    autor_id: str
    respuestas_count: int = 0
    created_at: Optional[datetime] = None

class Hilo(HiloBase):
    id: str
