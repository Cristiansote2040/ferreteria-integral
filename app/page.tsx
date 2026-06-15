"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { products, categories, getFeaturedProducts } from "@/data/products";
import { Truck, Shield, Headphones, Clock} from "lucide-react";

const heroSlides = [
  {
    title: "HERRAMIENTAS PROFESIONALES",
    subtitle: "Las mejores marcas al mejor precio",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1400&q=80",
    href: "/productos",
  },
  {
    title: "MATERIALES DE CONSTRUCCIÓN",
    subtitle: "Todo para tu obra",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&q=80",
    href: "/productos?categoria=materiales",
  },
  {
    title: "PINTURAS Y ACCESORIOS",
    subtitle: "Pintá tu casa con los mejores colores",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1400&q=80",
    href: "/productos?categoria=pinturas",
  },
  {
    title: "EQUIPOS DE SEGURIDAD",
    subtitle: "Protegé a tu equipo",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1400&q=80",
    href: "/productos?categoria=seguridad",
  },
];

const featuredProducts = getFeaturedProducts();

const categoryList = categories;

const whatsAppNumber = "5491112345678";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Carousel */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
              <span className="text-accent text-lg md:text-xl font-semibold mb-2 tracking-wider animate-fade-in">
                {slide.subtitle}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-up">{slide.title}</h2>
              <Link
                href={slide.href}
                className="bg-primary hover:bg-primary-dark px-8 py-3 rounded-lg font-semibold transition hover:scale-105 transform"
              >
                VER MÁS
              </Link>
            </div>
          </div>
        ))}
        
        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${index === currentSlide ? "bg-primary" : "bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      {/* Promo Banners */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 text-white text-center hover:scale-105 transition transform duration-300 cursor-pointer">
            <Truck size={32} className="mx-auto mb-2" />
            <p className="font-bold text-sm">ENVÍO GRATIS</p>
            <p className="text-xs text-white/80">desde $10.000</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white text-center hover:scale-105 transition transform duration-300 cursor-pointer">
            <Shield size={32} className="mx-auto mb-2" />
            <p className="font-bold text-sm">GARANTÍA</p>
            <p className="text-xs text-white/80">6 meses en herramientas</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-4 text-white text-center hover:scale-105 transition transform duration-300 cursor-pointer">
            <Headphones size={32} className="mx-auto mb-2" />
            <p className="font-bold text-sm">ASESORÍA</p>
            <p className="text-xs text-white/80">personalizada</p>
          </div>
          <div className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl p-4 text-white text-center hover:scale-105 transition transform duration-300 cursor-pointer">
            <Clock size={32} className="mx-auto mb-2" />
            <p className="font-bold text-sm">HORARIO</p>
            <p className="text-xs text-white/80">Lun-Sáb 8-19hs</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-secondary mb-8 animate-fade-up">
            CATEGORÍAS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categoryList.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/productos?categoria=${cat.slug}`}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition hover:scale-105 duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-0 right-0 text-center">
                    <p className="text-white font-bold text-sm px-2">{cat.name}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-4 bg-surface-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-secondary mb-2 animate-fade-up">
            DESTACADOS
          </h2>
          <p className="text-center text-gray-600 mb-8">Los más vendidos de la semana</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <Link
                key={product.id}
                href={`/productos/${product.slug}`}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition hover:scale-[1.02] duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square relative overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  {product.originalPrice && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 group-hover:text-primary transition">
                    {product.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-primary font-bold text-lg">${product.price.toLocaleString("es-AR")}</span>
                    {product.originalPrice && (
                      <span className="text-gray-400 text-sm line-through">${product.originalPrice.toLocaleString("es-AR")}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/productos"
              className="inline-block bg-secondary hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold transition hover:scale-105 transform"
            >
              VER TODOS LOS PRODUCTOS
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿NECESITÁS ASESORAMIENTO?
          </h2>
          <p className="text-xl mb-8 text-white/80">
            Te ayudamos a elegir la herramienta correcta para tu proyecto
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${whatsAppNumber}?text=Hola!%20Quiero%20consultar%20por%20productos`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2 hover:scale-105 transform"
            >
              📱 CONSULTAR POR WHATSAPP
            </a>
            <Link
              href="/productos"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition hover:scale-105 transform"
            >
              VER CATÁLOGO
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition border border-gray-100">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="text-primary" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-2">ENVÍOS A TODO EL PAÍS</h3>
            <p className="text-gray-600">Recibí tus herramientas y materiales en cualquier punto de Argentina</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition border border-gray-100">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-primary" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-2">CALIDAD GARANTIZADA</h3>
            <p className="text-gray-600">Trabajamos con las mejores marcas del mercado</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition border border-gray-100">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Headphones className="text-primary" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-2">ATENCIÓN PERSONALIZADA</h3>
            <p className="text-gray-600">Te asesoramos para que elijas lo mejor para tu proyecto</p>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${whatsAppNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition transform hover:scale-110 z-50"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.104 1.016-1.104 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}