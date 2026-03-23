from fastapi import APIRouter, HTTPException
from app.database import get_supabase
from typing import List

router = APIRouter()

@router.get("/")
async def listar_hilos(categoria: str = None):
    supabase = get_supabase()
    query = supabase.table("hilos").select("*, usuarios(username, avatar_url)")
    if categoria:
        query = query.eq("categoria", categoria)
    result = query.order("created_at", desc=True).execute()
    return result.data

@router.post("/")
def create_foro():
    return {"message": "Hilo creado"}

@router.get("/{id}")
async def obtener_hilo(id: str):
    supabase = get_supabase()
    hilo = supabase.table("hilos").select("*, usuarios(username, avatar_url)").eq("id", id).single().execute()
    respuestas = supabase.table("respuestas").select("*, usuarios(username, avatar_url)").eq("hilo_id", id).order("created_at").execute()
    if not hilo.data:
        raise HTTPException(status_code=404, detail="Hilo no encontrado")
    return { **hilo.data, "respuestas": respuestas.data }

@router.post("/{id}/respuestas")
def crear_respuesta(id: str):
    return {"message": "Respuesta agregada"}
