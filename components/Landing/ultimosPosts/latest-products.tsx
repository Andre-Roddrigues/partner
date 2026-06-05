"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Star, 
  Truck, 
  Shield,
  ArrowRight,
  ShoppingBag
} from "lucide-react";

const mockProducts = [
  {
    id: 1,
    title: "Kit Completo de Marketing Digital",
    description: "Ebooks + Planilhas + Templates",
    rating: 4.8,
    reviews: 342,
    price: 147,
    oldPrice: 297,
    discount: 50,
    category: "E-books",
    delivery: "Digital",
    image: "/images/product1.jpg"
  },
  {
    id: 2,
    title: "Headset Gamer Profissional",
    description: "Som surround 7.1 com microfone",
    rating: 4.7,
    reviews: 1234,
    price: 199,
    oldPrice: 399,
    discount: 50,
    category: "Hardware",
    delivery: "Físico - Frete Grátis",
    image: "/images/product2.jpg"
  },
  {
    id: 3,
    title: "Curso Completo de Inglês",
    description: "12 meses de acesso + certificado",
    rating: 4.9,
    reviews: 892,
    price: 297,
    oldPrice: 997,
    discount: 70,
    category: "Cursos",
    delivery: "Digital",
    image: "/images/product3.jpg"
  },
  {
    id: 4,
    title: "Smartwatch Fitness",
    description: "Monitor cardíaco + GPS",
    rating: 4.6,
    reviews: 567,
    price: 349,
    oldPrice: 699,
    discount: 50,
    category: "Tecnologia",
    delivery: "Físico - Entrega Rápida",
    image: "/images/product4.jpg"
  }
];

export function LatestProducts() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShoppingBag className="w-6 h-6 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600 uppercase tracking-wide">Produtos em Destaque</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Ofertas imperdíveis
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Produtos digitais e físicos com os melhores preços
            </p>
          </div>
          <Link href="/produtos">
            <Button variant="outline" className="hidden sm:flex">
              Ver todos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Grid de produtos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Imagem/Destaque */}
              <div className="relative p-6 pb-0">
                <div className="absolute top-0 left-0 bg-red-500 text-white px-3 py-1 rounded-br-lg z-10">
                  <span className="text-xs font-bold">-{product.discount}% OFF</span>
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-8 flex items-center justify-center">
                  <ShoppingBag size={64} className="text-orange-500" />
                </div>
              </div>

              {/* Conteúdo */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-orange-600 font-medium">{product.category}</span>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-2 group-hover:text-orange-600 transition-colors">
                  {product.title}
                </h3>

                <p className="text-sm text-gray-500 mb-3">
                  {product.description}
                </p>

                <div className="flex items-center gap-2 mb-4 text-xs">
                  {product.delivery.includes('Digital') ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <Truck size={12} />
                      <span>Entrega digital imediata</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-blue-600">
                      <Truck size={12} />
                      <span>{product.delivery}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">
                      R$ {product.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through ml-2">
                      R$ {product.oldPrice}
                    </span>
                  </div>
                  <Link href={`/produtos/${product.id}`}>
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      Comprar
                    </Button>
                  </Link>
                </div>

                {/* Selo de segurança */}
                {product.delivery !== "Digital" && (
                  <div className="flex items-center justify-center gap-1 mt-3 pt-2 text-xs text-gray-400">
                    <Shield size={12} />
                    <span>Compra protegida</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Botão mobile */}
        <div className="text-center mt-8 sm:hidden">
          <Link href="/produtos">
            <Button variant="outline">
              Ver todos os produtos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}