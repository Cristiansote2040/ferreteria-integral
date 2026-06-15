"use client";

import { Search, ShoppingCart, User, Menu, X, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/contacto", label: "Contacto" },
  { href: "/cuenta", label: "Mi Cuenta" },
];

const categories = [
  { href: "/productos?categoria=herramientas-electricas", label: "HERRAMIENTAS ELÉCTRICAS" },
  { href: "/productos?categoria=herramientas-manuales", label: "HERRAMIENTAS MANUALES" },
  { href: "/productos?categoria=pinturas", label: "PINTURAS" },
  { href: "/productos?categoria=tornillos-fijaciones", label: "TORNILLOS" },
  { href: "/productos?categoria=materiales", label: "MATERIALES" },
  { href: "/productos?categoria=seguridad", label: "SEGURIDAD" },
];

export default function TopBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  return (
    <>
      {/* Promo Bar */}
      <div className="bg-primary text-white text-center py-1.5 px-2 text-xs sm:text-sm font-medium">
        <span className="flex items-center justify-center gap-2">
          <Phone size={14} />
          <span className="hidden sm:inline">Líneas rotativas:</span>
          <a href="tel:08103452377" className="font-bold hover:underline">
            0810 345 2377
          </a>
        </span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          {/* Desktop: Row 1 - Logo + Search + Actions */}
          <div className="hidden lg:flex items-center justify-between h-20 py-2">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">C</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-primary">
                    CERROPLAST
                  </h1>
                  <p className="text-xs text-gray-500 -mt-0.5">SA Oficial Argentina</p>
                </div>
              </div>
            </Link>

            {/* Search */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  className="w-full pl-4 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary p-1">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link href="/cuenta" className="flex items-center gap-2 text-gray-600 hover:text-primary text-sm">
                <User size={20} />
                <span className="hidden xl:inline">Mi Cuenta</span>
              </Link>
              <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 text-gray-600 hover:text-primary relative text-sm"
              >
                <ShoppingCart size={20} />
                <span className="hidden xl:inline">Carrito</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-gray-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Tablet: Row 1 - Compact */}
          <div className="hidden md:lg flex items-center justify-between h-16 py-2">
            <Link href="/" className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                  <span className="text-white font-bold">C</span>
                </div>
                <h1 className="text-lg font-bold text-primary">CERROPLAST</h1>
              </div>
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/cuenta" className="text-gray-600 hover:text-primary">
                <User size={20} />
              </Link>
              <button
                onClick={() => setIsOpen(true)}
                className="text-gray-600 hover:text-primary relative"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-gray-900 text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile: Row 1 */}
          <div className="md:hidden flex items-center justify-between h-14 py-2">
            <Link href="/" className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                  <span className="text-white font-bold">C</span>
                </div>
                <h1 className="text-lg font-bold text-primary">CERROPLAST</h1>
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOpen(true)}
                className="p-2 text-gray-600 hover:text-primary relative"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-gray-900 text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                className="p-2 text-gray-600 hover:text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation - Categories */}
        <nav className="hidden md:block bg-gray-50 border-t">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-1 h-12 overflow-x-auto">
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="px-3 py-2 text-gray-700 hover:text-primary hover:bg-white font-medium text-sm whitespace-nowrap rounded transition"
                >
                  {cat.label}
                </Link>
              ))}
              <div className="flex-1" />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-gray-700 hover:text-primary font-medium text-sm whitespace-nowrap rounded hover:bg-white transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-4 space-y-3 max-h-[70vh] overflow-y-auto">
              {/* Search mobile */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-primary text-base"
                />
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>

              {/* Categories */}
              <div>
                <button
                  onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                  className="flex items-center justify-between w-full py-2 text-gray-700 font-semibold"
                >
                  <span>Categorías</span>
                  <span className={`transform transition ${mobileCategoriesOpen ? 'rotate-180' : ''}`}>▼</span>
                </button>
                {mobileCategoriesOpen && (
                  <div className="pl-2 space-y-1 mt-2 border-l-2 border-gray-200">
                    {categories.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="block py-2 text-gray-600 hover:text-primary text-sm"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Menu Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-gray-700 hover:text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Account */}
              <div className="pt-3 border-t flex gap-2">
                <Link
                  href="/cuenta"
                  className="flex-1 text-center py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:text-primary hover:border-primary transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Mi Cuenta
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsOpen(true);
                  }}
                  className="flex-1 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                >
                  Carrito ({totalItems})
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}