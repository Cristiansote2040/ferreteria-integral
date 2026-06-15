const products = [
  { name: "Delimitador de Césped Premium Verde", price: 32597, image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&q=80" },
  { name: "Tela para Cerco Verde Premium x 5m", price: 60503, image: "https://images.unsplash.com/photo-1592727602944-4555ce652a3d?w=400&q=80" },
  { name: "Plástico LDT para Invernadero 3.60m", price: 9615, image: "https://images.unsplash.com/photo-1527321671429-9918bfc900c4?w=400&q=80" },
  { name: "Toldo Vela Rectangular Gris", price: 102149, image: "https://images.unsplash.com/photo-1533090161767-e6ff3c405e28?w=400&q=80" },
  { name: "Media Sombra 90% Verde 4x50m", price: 89500, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80" },
  { name: "Pasto Sintético 20mm", price: 18500, image: "https://images.unsplash.com/photo-1605248152758-f1e7571b1fbd?w=400&q=80" },
];

export default function JardinPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">JARDÍN</h1>
          <p className="mt-2 text-white/80">Todo para tu jardín</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="aspect-square relative overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-800 text-sm line-clamp-2">{product.name}</h3>
                <p className="mt-2 text-primary font-bold">${product.price.toLocaleString("es-AR")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}