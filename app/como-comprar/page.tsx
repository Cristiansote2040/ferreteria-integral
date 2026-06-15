const steps = [
  { title: "Elegí tu producto", description: "Navegá por nuestro catálogo y encontrá lo que necesitás" },
  { title: "Agregá al carrito", description: "Seleccioná la cantidad y agregá al carrito de compras" },
  { title: "Completá tus datos", description: "Ingresá tus datos de contacto y dirección de entrega" },
  { title: "Elegí el medio de pago", description: "Pagá con tarjeta, transferencia o efectivo en sucursal" },
  { title: "Recibí tu pedido", description: "Retirá en sucursal o recibilo en tu domicilio" },
];

export default function ComoComprarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">¿Cómo Comprar?</h1>
          <p className="mt-2 text-white/80">Simple y rápido en 5 pasos</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-6 bg-white rounded-lg shadow-md p-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                {index + 1}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{step.title}</h2>
                <p className="mt-1 text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Medios de Pago</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Tarjeta de crédito y débito</li>
            <li>• Transferencia bancaria</li>
            <li>• MercadoPago</li>
            <li>• Efectivo en sucursal</li>
          </ul>
        </div>
      </div>
    </div>
  );
}