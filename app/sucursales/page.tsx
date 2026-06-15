const branches = [
  { name: "Cerroplast Central", address: "Av. Principal 1234, Buenos Aires", phone: "011 3456-7890", hours: "Lun-Vie: 8:00 a 18:00 | Sáb: 8:00 a 13:00" },
  { name: "Cerroplast Zona Norte", address: "Av. Libertador 5678, Vicente López", phone: "011 4789-0123", hours: "Lun-Vie: 8:00 a 18:00 | Sáb: 8:00 a 13:00" },
  { name: "Cerroplast Zona Sur", address: "Av. Monteverde 910, Lanús", phone: "011 4234-5678", hours: "Lun-Vie: 8:00 a 18:00 | Sáb: 8:00 a 13:00" },
  { name: "Cerroplast La Plata", address: "Calle 12 n° 456, La Plata", phone: "0221 456-7890", hours: "Lun-Vie: 8:00 a 18:00 | Sáb: 8:00 a 13:00" },
];

export default function SucursalesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">Nuestras Sucursales</h1>
          <p className="mt-2 text-white/80">Visitanos en cualquiera de nuestras sedes</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {branches.map((branch, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">{branch.name}</h2>
              <div className="space-y-2 text-gray-600">
                <p><strong>Dirección:</strong> {branch.address}</p>
                <p><strong>Teléfono:</strong> {branch.phone}</p>
                <p><strong>Horario:</strong> {branch.hours}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}