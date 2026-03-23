from fastapi import APIRouter, Header, HTTPException

router = APIRouter()

@router.get("/me")
def get_current_user(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Token missing")
    # Placeholder para validación de JWT con Supabase
    return {"user_id": "mock-user-id", "role": "student"}
