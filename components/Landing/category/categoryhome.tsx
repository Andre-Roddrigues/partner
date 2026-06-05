"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  MessageSquare, 
  ShoppingBag, 
  CalendarDays, 
  TrendingUp,
  ArrowRight,
  Sparkles,
  Clock,
  Users,
  Award,
  Star,
  CheckCircle,
  Zap
} from "lucide-react";

const categories = [
  {
    icon: <GraduationCap size={24} />,
    label: "Aprender",
    description: "Cursos presenciais e online para todas as áreas do conhecimento.",
    href: "https://unitec.ac.mz/cursos",
    buttonText: "Ver Cursos",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-soft-white",
    textColor: "text-blue-light",
    buttonVariant: "secondary" as const,
    stats: [
      { icon: <Clock size={14} />, value: "+500", label: "cursos" },
      { icon: <Users size={14} />, value: "+10K", label: "alunos" }
    ],
    features: ["Certificado reconhecido", "Professores experientes", "Suporte 24/7"],
    badge: "Mais popular"
  },
  {
    icon: <MessageSquare size={24} />,
    label: "Contratar Serviços",
    description: "Mentorias e consultorias com os melhores profissionais do mercado.",
    href: "https://profissionais.unitec.co.mz",
    buttonText: "Explorar Serviços",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    buttonVariant: "secondary" as const,
    stats: [
      { icon: <Star size={14} />, value: "4.9", label: "avaliação" },
      { icon: <Users size={14} />, value: "+500", label: "especialistas" }
    ],
    features: ["Atendimento personalizado", "Garantia de qualidade", "Resultados comprovados"],
  },
  {
    icon: <ShoppingBag size={24} />,
    label: "Comprar Produtos",
    description: "Produtos físicos com delivery rápido e seguro para todo o país.",
    href: "https://livros.unitec.co.mz",
    buttonText: "Ver Produtos",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
    buttonVariant: "secondary" as const,
    stats: [
      { icon: <CheckCircle size={14} />, value: "100%", label: "seguro" },
      { icon: <Clock size={14} />, value: "24h", label: "entrega" }
    ],
    features: ["Pagamento seguro", "Frete grátis", "Garantia de 30 dias"],
  },
  {
    icon: <CalendarDays size={24} />,
    label: "Comprar Bilhetes",
    description: "Workshops, conferências e networking com os melhores especialistas.",
    href: "https://events.unitec.co.mz/eventos",
    buttonText: "Ver Eventos",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
    buttonVariant: "secondary" as const,
    stats: [
      { icon: <CalendarDays size={14} />, value: "+50", label: "eventos/mês" },
      { icon: <Users size={14} />, value: "+5K", label: "participantes" }
    ],
    features: ["Networking exclusivo", "Certificados", " Palestras inspiradoras"],
    badge: "Novidade"
  },
  {
    icon: <TrendingUp size={24} />,
    label: "Vender na Unitec",
    description: "Ganhe como parceiro e transforme seu conhecimento em renda.",
    href: "https://unitec.co.mz/",
    buttonText: "Tornar-se Parceiro",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-600",
    buttonVariant: "secondary" as const,
    stats: [
      { icon: <Zap size={14} />, value: "48h", label: "saque rápido" },
      { icon: <Award size={14} />, value: "0%", label: "comissão inicial" }
    ],
    features: ["Plataforma completa", "Suporte dedicado", "Comunidade activa"],
  }
];

interface CategoryHomeProps {
  title?: string;
  subtitle?: string;
  showBadge?: boolean;
  columns?: 3 | 4 | 5;
  background?: "light" | "gradient" | "transparent";
  showButtons?: boolean;
  detailed?: boolean;
}

export function CategoryHome({ 
  title = "O que você pode fazer na Unitec",
  subtitle = "Explore todas as possibilidades na nossa plataforma e encontre o que precisa",
  showBadge = true,
  columns = 5,
  background = "light",
  showButtons = true,
  detailed = true
}: CategoryHomeProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const columnsClasses = {
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
  };

  const backgroundClasses = {
    light: "bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/10",
    gradient: "bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700",
    transparent: "bg-transparent"
  };

  const textColorClasses = {
    light: "text-gray-900",
    gradient: "text-white",
    transparent: "text-gray-900"
  };

  const subtitleColorClasses = {
    light: "text-gray-600",
    gradient: "text-white/90",
    transparent: "text-gray-600"
  };

  const cardBackgroundClasses = {
    light: "bg-white/80 backdrop-blur-sm border border-gray-100",
    gradient: "bg-white/95 backdrop-blur-sm border border-white/20",
    transparent: "bg-white shadow-md border border-gray-100"
  };

  return (
    <section id="categorias" className={`py-16 px-6 ${backgroundClasses[background]}`}>
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        {(title || subtitle) && (
          <div className="text-center mb-12">
            
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className={`text-3xl md:text-4xl font-bold mb-4 ${textColorClasses[background]}`}
              >
                {title}
              </motion.h2>
            )}
            
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className={`text-lg max-w-2xl mx-auto ${subtitleColorClasses[background]}`}
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}

        {/* Grid de categorias */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className={`grid ${columnsClasses[columns]} gap-6`}
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.2 }}
              className={`relative group cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col h-full ${
                hoveredCard === index 
                  ? 'shadow-2xl scale-105 bg-white' 
                  : cardBackgroundClasses[background]
              }`}
            >

              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative flex flex-col h-full">
                {/* Ícone */}
                <div className={`w-14 h-14 rounded-xl bg-white shadow-md flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                  <div className="text-blue-light">{category.icon}</div>
                </div>
                
                {/* Título */}
                <h3 className={`font-bold mb-2 text-xl ${
                  hoveredCard === index ? 'text-gray-900' : 
                  background === 'gradient' && hoveredCard !== index ? 'text-white' : 'text-gray-800'
                }`}>
                  {category.label}
                </h3>
                
                {/* Descrição */}
                <p className={`text-sm mb-4 leading-relaxed ${
                  hoveredCard === index ? 'text-gray-600' : 
                  background === 'gradient' && hoveredCard !== index ? 'text-white/80' : 'text-gray-500'
                }`}>
                  {category.description}
                </p>

                {/* Stats */}
                {/* {detailed && category.stats && (
                  <div className="flex gap-4 mb-4 pb-3 border-b border-gray-100">
                    {category.stats.map((stat, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <div className={`${hoveredCard === index ? 'text-blue-500' : 'text-gray-400'}`}>
                          {stat.icon}
                        </div>
                        <div>
                          <span className={`text-xs font-semibold ${
                            hoveredCard === index ? 'text-gray-900' : 'text-gray-700'
                          }`}>
                            {stat.value}
                          </span>
                          <span className="text-xs text-gray-500 ml-0.5">{stat.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )} */}

                {/* Features */}
                {detailed && category.features && (
                  <div className="mb-4 space-y-1.5">
                    {category.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle size={12} className="text-blue-light" />
                        <span className={`text-xs ${
                          hoveredCard === index ? 'text-gray-600' : 'text-gray-500'
                        }`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Botão */}
                {showButtons && (
                  <Link href={category.href} className="mt-auto">
                    <Button
                      variant={category.buttonVariant}
                      size="sm"
                      className='bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white w-full mt-2'
                    >
                      {category.buttonText}
                      <ArrowRight className="ml-2 w-3 h-3" />
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action adicional */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-500" />
              Pagamento Seguro
            </span>
            <span className="flex items-center gap-2">
              <Award size={16} className="text-blue-500" />
              Garantia Unitec
            </span>
            <span className="flex items-center gap-2">
              <Users size={16} className="text-purple-500" />
              +50.000 Usuários
            </span>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}