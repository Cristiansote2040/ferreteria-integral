import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Herramientas", href: "/productos?categoria=herramientas", image: "https://images.unsplash.com/photo-1581147036324-c17ac41f3a85?w=400&q=80", count: 156 },
  { name: "Materiales", href: "/productos?categoria=materiales", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80", count: 243 },
  { name: "Pinturas", href: "/productos?categoria=pinturas", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80", count: 89 },
  { name: "Electricidad", href: "/productos?categoria=electricidad", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", count: 112 },
  { name: "Plomería", href: "/productos?categoria=plomeria", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80", count: 87 },
  { name: "Jardín", href: "/jardin", image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&q=80", count: 134 },
  { name: "Madera", href: "/productos?categoria=madera", image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=400&q=80", count: 78 },
  { name: "Seguridad", href: "/productos?categoria=seguridad", image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&q=80", count: 65 },
];

const featuredProducts = [
  { name: "Taladro Percutor 18V Bosch", price: 89990, originalPrice: 119990, discount: 25, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { name: "Sierra Circular 185mm Makita", price: 45600, originalPrice: 52000, discount: 12, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Kit Herramientas 150pcs Stanley", price: 32400, originalPrice: 45000, discount: 28, image: "https://images.unsplash.com/photo-1581147036324-c17ac41f3a85?w=400&q=80" },
  { name: "Amoladora Angular 115mm Dewalt", price: 28900, originalPrice: 35900, discount: 19, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
];

const brands = [
  "Bosch", "Makita", "Stanley", "Dewalt", "Black+Decker", "Milwaukee", "Truper", "Fischer"
];

export default function TiendaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200">
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight">TIENDA FERRETERÍA</h1>
          <p className="mt-3 text-orange-100 text-lg font-medium">Todo lo que necesitás para tu proyecto</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-orange-700/50 px-3 py-1 rounded-full text-sm font-medium">✓ Envíos a todo el país</span>
            <span className="bg-orange-700/50 px-3 py-1 rounded-full text-sm font-medium">✓ Atención especializada</span>
            <span className="bg-orange-700/50 px-3 py-1 rounded-full text-sm font-medium">✓ Precios mayoristas</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {categories.slice(0, 4).map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-orange-500"
            >
              <div className="aspect-square relative overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <h3 className="font-bold text-lg">{cat.name}</h3>
                  <p className="text-sm text-orange-200">{cat.count} productos</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {categories.slice(4).map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-orange-500"
            >
              <div className="aspect-square relative overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <h3 className="font-bold text-lg">{cat.name}</h3>
                  <p className="text-sm text-orange-200">{cat.count} productos</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 mb-10 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold">OFERTAS ESPECIALES</h2>
              <p className="text-orange-100 mt-1">Hasta 40% de descuento en herramientas profesionales</p>
            </div>
            <Link
              href="/sale"
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-orange-100 transition shadow-lg"
            >
              VER OFERTAS
            </Link>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-1 h-8 bg-orange-500 rounded-full"></span>
            Productos Destacados
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
                <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg z-10">
                  -{product.discount}%
                </div>
                <div className="aspect-square relative overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-800 text-sm line-clamp-2">{product.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-orange-600 font-bold text-lg">${product.price.toLocaleString("es-AR")}</span>
                    <span className="text-slate-400 line-through text-sm">${product.originalPrice.toLocaleString("es-AR")}</span>
                  </div>
                  <button className="mt-3 w-full bg-orange-500 text-white py-2 rounded-lg font-medium text-sm hover:bg-orange-600 transition">
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Marcas Destacadas</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="text-slate-400 font-bold text-xl hover:text-orange-500 transition cursor-pointer"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
            <h3 className="font-bold text-slate-800 text-lg mb-2">ENVÍOS GRÁTIS</h3>
            <p className="text-slate-600 text-sm">Compras mayores a $50.000 envío gratis a todo el país</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <h3 className="font-bold text-slate-800 text-lg mb-2">ATENCIÓN ESPECIALIZADA</h3>
            <p className="text-slate-600 text-sm">Asesoramiento técnico para tus proyectos</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <h3 className="font-bold text-slate-800 text-lg mb-2">PROMOCIONES BANCARIAS</h3>
            <p className="text-slate-600 text-sm">6 y 12 cuotas sin interés con tarjetas seleccionadas</p>
          </div>
        </div>
      </div>
    </div>
  );
}