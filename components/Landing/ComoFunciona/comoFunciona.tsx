"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, ShoppingCart, TrendingUp, UserPlus, FileText, DollarSign } from "lucide-react";

export function StepsSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const steps = [
    {
      title: "Crie a sua conta",
      icon: UserPlus,
      description: "Registre-se gratuitamente e tenha acesso a todas as funcionalidades da plataforma.",
      gradient: "from-blue-400 to-cyan-400",
      bgColor: "bg-white",
      step: "01"
    },
    {
      title: "Escolha o que precisa",
      icon: Briefcase,
      description: "Navegue por cursos, serviços, produtos ou eventos. Encontre o que você procura.",
      gradient: "from-purple-400 to-pink-400",
      bgColor: "bg-white",
      step: "02"
    },
    {
      title: "Comece a Crescer",
      icon: TrendingUp,
      description: "Aprenda novas habilidades, contrate serviços ou venda seus próprios produtos.",
      gradient: "from-emerald-400 to-teal-400",
      bgColor: "bg-white",
      step: "03"
    }
  ];

  const categories = [
    {
      title: "Aprender",
      icon: GraduationCap,
      description: "Cursos presenciais e online",
      href: "/cursos"
    },
    {
      title: "Contratar Serviços",
      icon: Briefcase,
      description: "Mentorias e consultorias",
      href: "/servicos"
    },
    {
      title: "Comprar Produtos",
      icon: ShoppingCart,
      description: "Produtos com delivery",
      href: "/produtos"
    }
  ];

  return (
    <motion.section
      id="como-funciona"
      initial="hidden"
      whileInView="visible"
      variants={fadeIn}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-24 px-6 relative overflow-hidden"
    >
      {/* Fundo discreto */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/20 to-white"></div>
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl md:text-5xl text-midnight font-bold mb-4">
              Por que escolher a{" "}
              <span className="text-blue-light">
                Unitec
              </span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Uma plataforma completa para quem quer aprender, contratar ou vender
            </p>
          </motion.div>
        </div>

        {/* Passos principais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {steps.map(({ title, icon: Icon, description, step }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-20 transition duration-300 blur"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-soft-white flex items-center justify-center shadow-md">
                    <Icon size={28} className="text-blue-light" />
                  </div>
                  <span className="text-4xl font-bold text-gray-200 group-hover:text-gray-300 transition-colors">
                    {step}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-midnight mb-3">{title}</h4>
                <p className="text-gray-600 leading-relaxed">{description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-gray-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}