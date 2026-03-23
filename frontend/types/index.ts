export type Usuario = {
  id: string
  username: string
  email: string
  carrera: string
  xp: number
  avatar_url?: string
  created_at: string
}

export type Apunte = {
  id: string
  titulo: string
  descripcion: string
  materia: string
  carrera: string
  archivo_url: string
  autor_id: string
  autor?: Usuario
  votos: number
  created_at: string
}

export type Hilo = {
  id: string
  titulo: string
  contenido: string
  categoria: 'consulta' | 'motivacion' | 'consejo' | 'general'
  autor_id: string
  autor?: Usuario
  respuestas_count: number
  created_at: string
}

export type Respuesta = {
  id: string
  contenido: string
  hilo_id: string
  autor_id: string
  autor?: Usuario
  votos: number
  created_at: string
}
