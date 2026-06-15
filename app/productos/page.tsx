import Link from "next/link";

const categories = [
  { name: "HOGAR", href: "/hogar", image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80" },
  { name: "JARDÍN", href: "/jardin", image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&q=80" },
  { name: "MINERÍA", href: "/mineria", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "OBRA", href: "/obra", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { name: "CONSTRUCCIÓN EN SECO", href: "/construccion-seco", image: "https://images.unsplash.com/photo-1513486001756-5179dc092eaf?w=400&q=80" },
  { name: "FERROHOUSE", href: "/ferrohouse", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
];

const products = [
  { name: "Sinusoidal Galvanizada C-30 x 6.00 mts", price: 47839, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Media Sombra Negra para Obra", price: 3828, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80" },
  { name: "Membrana asfáltica con geotextil", price: 178731, image: "https://images.unsplash.com/photo-1623277887580-58e77c6a5584?w=400&q=80" },
  { name: "Banda Acustica 100 mm x 25 mts", price: 24553, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { name: "Placa STD 12.5mm 1200x2400", price: 17966, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Toldo Vela Rectangular Gris", price: 102149, image: "https://images.unsplash.com/photo-1533090161767-e6ff3c405e28?w=400&q=80" },
  { name: "Delimitador de Césped Premium", price: 32597, image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&q=80" },
  { name: "Film Stretch 500mm x 300m", price: 22400, image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&q=80" },
];

export default function ProductosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">Nuestros Productos</h1>
          <p className="mt-2 text-white/80">Encontrá todo lo que necesitás para tu hogar, jardín y obra</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Categorías</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-3 text-center font-medium text-gray-800 group-hover:text-primary transition">
                  {cat.name}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Productos Destacados</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  />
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
    </div>
  );
}