export default function ForoDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Hilo {params.id}</h1>
      <p>Detalle del hilo del foro...</p>
    </div>
  )
}
