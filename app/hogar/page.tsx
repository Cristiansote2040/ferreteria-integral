const products = [
  { name: "Cobertor de Cochera de Media Sombra", price: null, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80", action: "COTIZAR" },
  { name: "Media Sombra Antigranizo Blanca", price: 102099, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80" },
  { name: "Piso de Goma Moneda Negro 1m2", price: 32044, image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80" },
  { name: "Red para Balcón 55x55", price: 8660, image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&q=80" },
  { name: "Bolsas Negras x 100 unidades", price: 15900, image: "https://images.unsplash.com/photo-1552550043-f346f6e5a4f3?w=400&q=80" },
  { name: "Guantes de Goma para Limpieza", price: 4500, image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=400&q=80", action: "COTIZAR" },
];

export default function HogarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">HOGAR</h1>
          <p className="mt-2 text-white/80">Todo para tu hogar</p>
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
                <div className="mt-2">
                  {product.price ? (
                    <span className="text-primary font-bold">${product.price.toLocaleString("es-AR")}</span>
                  ) : (
                    <span className="bg-primary text-white text-xs px-3 py-1 rounded">{product.action}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}