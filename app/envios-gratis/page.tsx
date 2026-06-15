export default function EnviosGratisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-orange-500 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">ENVÍO gratis</h1>
          <p className="mt-2 text-white/80">Consultá las condiciones de entrega</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Medios de Entrega</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-gray-800">Retiro en Sucursal</h3>
              <p className="text-gray-600 mt-1">Podés retirar tu pedido en cualquiera de nuestras sucursales sin costo adicional.</p>
            </div>
            
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-gray-800">Envío a Domicilio</h3>
              <p className="text-gray-600 mt-1">Envío gratuito en compras mayores a $50.000 dentro del radio de cobertura.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-gray-800">Envío por Transporte</h3>
              <p className="text-gray-600 mt-1">Para pedidos fuera del área de cobertura, coordinamos el envío por transporte de referencia.</p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Zonas de Cobertura</h3>
            <p className="text-gray-600">GBA y Capital Federal: envío gratuito desde $50.000</p>
            <p className="text-gray-600">Interior de Buenos Aires: consultar costos según zona</p>
          </div>
        </div>
      </div>
    </div>
  );
}