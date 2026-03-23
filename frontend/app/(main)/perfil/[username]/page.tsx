export default function PerfilPage({ params }: { params: { username: string } }) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Perfil de {params.username}</h1>
      <p>Detalle del usuario, xp y aportes.</p>
    </div>
  )
}
