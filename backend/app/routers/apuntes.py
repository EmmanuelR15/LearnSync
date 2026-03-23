from fastapi import APIRouter, Depends, HTTPException
from app.database import get_supabase
from typing import List

router = APIRouter()

@router.get("/")
async def listar_apuntes(carrera: str = None, materia: str = None):
    supabase = get_supabase()
    query = supabase.table("apuntes").select("*, usuarios(username, avatar_url, xp)")
    if carrera:
        query = query.eq("carrera", carrera)
    if materia:
        query = query.eq("materia", materia)
    result = query.order("created_at", desc=True).execute()
    return result.data

@router.post("/")
def create_apunte():
    return {"message": "Apunte creado"}

@router.get("/{id}")
async def obtener_apunte(id: str):
    supabase = get_supabase()
    result = supabase.table("apuntes").select("*, usuarios(username, avatar_url, xp)").eq("id", id).single().execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Apunte no encontrado")
    return result.data

@router.post("/{id}/votar")
def votar_apunte(id: str):
    return {"message": "Voto registrado"}
