const products = [
  { name: "Media Sombra Negra para Obra", price: 3828, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80" },
  { name: "Membrana asfáltica con geotextil Ormiflex", price: 178731, image: "https://images.unsplash.com/photo-1623277887580-58e77c6a5584?w=400&q=80" },
  { name: "Malla para Revoque Fino", price: 31807, image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=400&q=80" },
  { name: "Polietileno Cristal 100 micrones", price: 18500, image: "https://images.unsplash.com/photo-1605518216938-7f31b4757e1c?w=400&q=80" },
  { name: "Film Stretch 500mm x 300m", price: 22400, image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&q=80" },
  { name: "Cinta de Embalar Transparente", price: 8900, image: "https://images.unsplash.com/photo-1595535373197-f8c0c3a5b1a7?w=400&q=80" },
];

export default function ObraPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">OBRA</h1>
          <p className="mt-2 text-white/80">Todo para obra</p>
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