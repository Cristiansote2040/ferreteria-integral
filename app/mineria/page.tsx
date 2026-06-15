const products = [
  { name: "Geotextil No Tejido 100g/m2", price: 8900, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { name: "Malla de Sombra 80% Negro", price: 12450, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80" },
  { name: "Geomembrana HDPE 1.0mm", price: 45600, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Bentonita Sódica para Impermeabilización", price: 28500, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { name: "Geo-Drenaje Tipo III", price: 15200, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { name: "Geocelda 3D para Refuerzo de Suelos", price: 34500, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
];

export default function MineriaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">MINERÍA</h1>
          <p className="mt-2 text-white/80">Soluciones para minería y obra civil</p>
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