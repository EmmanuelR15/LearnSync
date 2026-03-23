# LearnSync

LearnSync es una plataforma web para estudiantes de la UTN FRRE donde pueden compartir apuntes, participar en un foro comunitario y ganar XP por sus contribuciones.

## Stack Tecnológico

- **Frontend:** Next.js 14, App Router, TypeScript, Tailwind CSS
- **Backend:** FastAPI (Python)
- **Base de datos y Auth:** Supabase

## Setup Local

Para levantar todo el entorno, asegurate de tener Docker instalado y ejecutá:

```sh
docker compose up --build
```

El frontend estará disponible en `http://localhost:3000` y el backend en `http://localhost:8000`.
La documentación interactiva de la API estará en `http://localhost:8000/docs`.
