from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import apuntes, foro, usuarios, auth
from app.config import settings

app = FastAPI(
    title="LearnSync API",
    description="Backend API para LearnSync",
    version="1.0.0"
)

# Configurar CORS (ajustar en producción)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(apuntes.router, prefix="/api/apuntes", tags=["Apuntes"])
app.include_router(foro.router, prefix="/api/foro", tags=["Foro"])
app.include_router(usuarios.router, prefix="/api/usuarios", tags=["Usuarios"])

@app.get("/")
def read_root():
    return {"message": "Bienvenido a la API de LearnSync"}
