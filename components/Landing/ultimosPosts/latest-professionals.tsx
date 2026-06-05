"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Star, 
  Briefcase, 
  MapPin, 
  MessageCircle,
  ArrowRight,
  UserCircle
} from "lucide-react";

const mockProfessionals = [
  {
    id: 1,
    name: "Dra. Amanda Oliveira",
    title: "Especialista em Marketing Digital",
    expertise: ["Marketing", "SEO", "Redes Sociais"],
    rating: 4.9,
    reviews: 234,
    location: "Online",
    hourlyRate: 250,
    experience: 8,
    avatar: "/images/avatar1.jpg",
    verified: true
  },
  {
    id: 2,
    name: "Prof. Ricardo Santos",
    title: "Mentor de Carreira Tech",
    expertise: ["Programação", "Carreira", "LinkedIn"],
    rating: 4.8,
    reviews: 156,
    location: "São Paulo",
    hourlyRate: 300,
    experience: 12,
    avatar: "/images/avatar2.jpg",
    verified: true
  },
  {
    id: 3,
    name: "Ana Beatriz Costa",
    title: "Consultora de Negócios",
    expertise: ["Empreendedorismo", "Finanças", "Estratégia"],
    rating: 4.9,
    reviews: 89,
    location: "Online",
    hourlyRate: 220,
    experience: 6,
    avatar: "/images/avatar3.jpg",
    verified: false
  },
  {
    id: 4,
    name: "Thiago Mendes",
    title: "Especialista em UX/UI",
    expertise: ["UX Design", "UI Design", "Pesquisa"],
    rating: 4.7,
    reviews: 312,
    location: "Rio de Janeiro",
    hourlyRate: 280,
    experience: 7,
    avatar: "/images/avatar4.jpg",
    verified: true
  }
];

export function LatestProfessionals() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <UserCircle className="w-6 h-6 text-green-600" />
              <span className="text-sm font-semibold text-green-600 uppercase tracking-wide">Profissionais</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Especialistas prontos para ajudar
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Conecte-se com os melhores profissionais do mercado
            </p>
          </div>
          <Link href="/servicos">
            <Button variant="outline" className="hidden sm:flex">
              Ver todos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Grid de profissionais */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProfessionals.map((professional, index) => (
            <motion.div
              key={professional.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Avatar e header */}
              <div className="relative p-6 pb-0 text-center">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mb-3">
                  <UserCircle size={48} className="text-white" />
                </div>
                {professional.verified && (
                  <div className="absolute top-6 right-6 bg-blue-500 text-white p-1 rounded-full">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <h3 className="font-bold text-xl mb-1 group-hover:text-green-600 transition-colors">
                  {professional.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{professional.title}</p>
                
                {/* Rating */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{professional.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">({professional.reviews} avaliações)</span>
                </div>

                {/* Expertise */}
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {professional.expertise.map((exp, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                      {exp}
                    </span>
                  ))}
                </div>

                {/* Info adicional */}
                <div className="space-y-2 mb-4 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <Briefcase size={14} />
                    <span>{professional.experience} anos de experiência</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <MapPin size={14} />
                    <span>{professional.location}</span>
                  </div>
                </div>

                {/* Preço e ação */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">
                      R$ {professional.hourlyRate}
                    </span>
                    <span className="text-xs text-gray-500">/hora</span>
                  </div>
                  <Link href={`/profissionais/${professional.id}`}>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <MessageCircle size={14} className="mr-2" />
                      Contatar
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Botão mobile */}
        <div className="text-center mt-8 sm:hidden">
          <Link href="/servicos">
            <Button variant="outline">
              Ver todos os profissionais
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}