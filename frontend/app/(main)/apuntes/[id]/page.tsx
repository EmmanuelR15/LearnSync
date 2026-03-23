export default function ApunteDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Apunte {params.id}</h1>
      <p>Detalle del apunte...</p>
    </div>
  )
}
