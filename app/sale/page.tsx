import Image from "next/image";

const saleProducts = [
  { name: "Sinusoidal Galvanizada C-30 x 6.00 mts", price: 47839, originalPrice: 58317, discount: 18, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Sinusoidal Galvanizada C-30 x 5.00 mts", price: 40196, originalPrice: 48598, discount: 17, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Sinusoidal Galvanizada C-27 x 6.50 mts", price: 80601, originalPrice: 97450, discount: 17, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { name: "Base Pesada para Sombrilla de Centro", price: 47727, originalPrice: 89962, discount: 47, image: "https://images.unsplash.com/photo-1533090161767-e6ff3c405e28?w=400&q=80" },
  { name: "Mesa Plegable con 4 Bancos para Camping", price: 79953, originalPrice: 133256, discount: 40, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { name: "Membrana Hidrofuga x 30 m2", price: 30348, originalPrice: 35453, discount: 14, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
];

export default function SalePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-red-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">FERROSALE</h1>
          <p className="mt-2 text-white/80">¡Descuentos exclusivos en productos seleccionados!</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {saleProducts.map((product, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition relative">
              <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                -{product.discount}%
              </div>
              <div className="aspect-square relative overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-110 transition duration-500" />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-800 text-sm line-clamp-2">{product.name}</h3>
                <div className="mt-2">
                  <span className="text-primary font-bold text-lg">${product.price.toLocaleString("es-AR")}</span>
                  <span className="ml-2 text-gray-400 line-through text-sm">${product.originalPrice.toLocaleString("es-AR")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}