from fastapi import APIRouter

router = APIRouter()

@router.get("/{username}")
def get_usuario(username: str):
    return {"username": username, "xp": 100}

@router.get("/{username}/xp")
def get_usuario_xp(username: str):
    return {"username": username, "xp": 100}
