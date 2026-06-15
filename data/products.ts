import { Product, Category } from "@/types";

export const categories: Category[] = [
  { id: "1", name: "Herramientas Eléctricas", slug: "herramientas-electricas", image: "/images/categorias/herramientas-electricas.jpg" },
  { id: "2", name: "Herramientas Manuales", slug: "herramientas-manuales", image: "/images/categorias/herramientas-manuales.jpg" },
  { id: "3", name: "Tornillos y Fijaciones", slug: "tornillos-fijaciones", image: "/images/categorias/tornillos.jpg" },
  { id: "4", name: "Pinturas", slug: "pinturas", image: "/images/categorias/pinturas.jpg" },
  { id: "5", name: "Materiales de Construcción", slug: "materiales", image: "/images/categorias/materiales.jpg" },
  { id: "6", name: "Equipos de Seguridad", slug: "seguridad", image: "/images/categorias/seguridad.jpg" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Taladro Percutor Bosch 18V",
    slug: "taladro-percutor-bosch",
    price: 45000,
    originalPrice: 52000,
    description: "Taladro percutor a batería 18V con zwei velocidades, mandril de 13mm y luz LED. Incluye 2 baterías y carregador.",
    category: "herramientas-electricas",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400",
    inStock: true,
    featured: true,
    sku: "HE-001"
  },
  {
    id: "2",
    name: "Amoladora Angular 220V 9\"",
    slug: "amoladora-angular-9",
    price: 28000,
    description: "Amoladora angular profesional de 2200W con disco de 9 pulgadas. Velocidad variable y mango lateral.",
    category: "herramientas-electricas",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400",
    inStock: true,
    featured: true,
    sku: "HE-002"
  },
  {
    id: "3",
    name: "Sierra Circular 185mm",
    slug: "sierra-circular-185mm",
    price: 35000,
    description: "Sierra circular de 185mm con guía paralela. Potencia de 1600W y corte de hasta 65mm.",
    category: "herramientas-electricas",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400",
    inStock: true,
    sku: "HE-003"
  },
  {
    id: "4",
    name: "Juego de Destornilladores 20 Piezas",
    slug: "juego-destornilladores-20",
    price: 8500,
    description: "Kit completo de destornilladores con mangos ergonómicos y puntas magnéticas. Incluye estuche.",
    category: "herramientas-manuales",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400",
    inStock: true,
    featured: true,
    sku: "HM-001"
  },
  {
    id: "5",
    name: "Martillo de Carpintero 500g",
    slug: "martillo-carpintero-500g",
    price: 3200,
    description: "Martillo profesional con cabeza de acero forjado y mango de fibra de vidrio. Peso: 500g.",
    category: "herramientas-manuales",
    image: "https://images.unsplash.com/photo-1589642380614-4a8c21601b4e?w=400",
    inStock: true,
    sku: "HM-002"
  },
  {
    id: "6",
    name: "Llave Stilson 12\" (300mm)",
    slug: "llave-stilson-12",
    price: 4500,
    description: "Llave Stilson de 12 pulgadas(300mm) de acero cromo vanadio. Ajuste fino y resistente.",
    category: "herramientas-manuales",
    image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=400",
    inStock: true,
    sku: "HM-003"
  },
  {
    id: "7",
    name: "Set de Llaves Combinadas 10 Piezas",
    slug: "llaves-combinadas-10",
    price: 12000,
    description: "Juego de llaves combinadas métricas del 8 al 19. Acero cromo vanadio endurecido.",
    category: "herramientas-manuales",
    image: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?w=400",
    inStock: true,
    sku: "HM-004"
  },
  {
    id: "8",
    name: "Pack Tacos y Tornillos 200 Piezas",
    slug: "pack-tacos-tornillos-200",
    price: 5500,
    description: "Kit completo de tacos Fischer con tornillos. Incluye medidas variety. Para pared, concreto y madera.",
    category: "tornillos-fijaciones",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    inStock: true,
    sku: "TF-001"
  },
  {
    id: "9",
    name: "Tornillos para Madera 100u",
    slug: "tornillos-madera-100",
    price: 1800,
    description: "Caja de tornillos para madera de 4x40mm.100 unidades. Acero zincado.",
    category: "tornillos-fijaciones",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400",
    inStock: true,
    sku: "TF-002"
  },
  {
    id: "10",
    name: "Anclaje Químico 300ml",
    slug: "anclaje-quimico-300ml",
    price: 4200,
    description: "Anclaje químico de alta resistencia para concreto y ladrillo. Incluye来不及 nozzle aplicador.",
    category: "tornillos-fijaciones",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    inStock: true,
    sku: "TF-003"
  },
  {
    id: "11",
    name: "Pintura Látex Interior 20L",
    slug: "pintura-latex-interior-20l",
    price: 18500,
    originalPrice: 22000,
    description: "Pintura látex para interiores color blanco. Rendimiento: 10m2/L. Lavable y resistente.",
    category: "pinturas",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400",
    inStock: true,
    featured: true,
    sku: "PI-001"
  },
  {
    id: "12",
    name: "Pinceles Profesionales Set 5",
    slug: "pinceles-profesionales-5",
    price: 4500,
    description: "Set de 5 pinceles de diferentes tamaños. Pelo natural para pinturas al agua y aceite.",
    category: "pinturas",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    inStock: true,
    sku: "PI-002"
  },
  {
    id: "13",
    name: "Rodillo de Lana 9\"",
    slug: "rodillo-lana-9",
    price: 2200,
    description: "Rodillo de lana natural para pinturas látex. Ancho: 9 pulgadas(230mm). Con mango.",
    category: "pinturas",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    inStock: true,
    sku: "PI-003"
  },
  {
    id: "14",
    name: "Cemento Portland 50kg",
    slug: "cemento-portland-50kg",
    price: 4200,
    description: "Cemento Portland tipo I ideal para obras y prefabricados. Bolsa de 50kg.",
    category: "materiales",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
    inStock: true,
    featured: true,
    sku: "MA-001"
  },
  {
    id: "15",
    name: "Arena Fina 30kg",
    slug: "arena-fina-30kg",
    price: 1500,
    description: "Arena fina lavada para revoques y construcción. Bolsa de 30kg.",
    category: "materiales",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
    inStock: true,
    sku: "MA-002"
  },
  {
    id: "16",
    name: "Casco de Seguridad Regulable",
    slug: "casco-seguridad-regulable",
    price: 3800,
    description: "Casco de protección industrial con adjustment 罗盘. Color blanco. Norma IRAM 3606.",
    category: "seguridad",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400",
    inStock: true,
    featured: true,
    sku: "SE-001"
  },
  {
    id: "17",
    name: "Guantes de Trabajo Resistentes",
    slug: "guantes-trabajo-resistentes",
    price: 2800,
    description: "Guantes de protección de cuero vacuno. Reforzados en palma y nudillos. Talla L.",
    category: "seguridad",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400",
    inStock: true,
    sku: "SE-002"
  },
  {
    id: "18",
    name: "Antiparras de Seguridad Transparentes",
    slug: "antiparras-seguridad",
    price: 1500,
    description: "Antiparras de protección con tratamiento antivaho. Lente de policarbonato resistente.",
    category: "seguridad",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400",
    inStock: true,
    sku: "SE-003"
  },
];

export function getProductBySlug(slug: string) {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: string) {
  return products.filter(p => p.category === category);
}

export function getFeaturedProducts() {
  return products.filter(p => p.featured);
}