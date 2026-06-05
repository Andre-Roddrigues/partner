// app/afiliados/page.tsx
'use client';
import Link from "next/link";
import Image from 'next/image';
import { CheckCircleIcon, ChevronRight, Star, TrendingUp, Users, Shield, Zap, Target, Share2, DollarSign, BarChart3, Clock, Mail, MessageCircle, Video } from 'lucide-react';
import { motion } from 'framer-motion';
import FAQAfiliado from "./FAQAfiliado";

export default function AfiliadosPage() {
  const bgGradient = "bg-gradient-darkblue-lesslight";
  const accentGradient = "bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]";
  const cardGradient = "bg-gradient-to-br from-blue-600 to-cyan-500";

  // Estilo glass para os cards
  const glassStyle = "bg-white/5 backdrop-blur-md border border-white/10";

  const steps = [
    {
      icon: Users,
      title: "Cadastre-se",
      description: "Crie sua conta gratuitamente em menos de 2 minutos",
      details: "Preencha seus dados básicos e tenha acesso imediato à plataforma"
    },
    {
      icon: Target,
      title: "Escolha Produtos",
      description: "Selecione entre centenas de produtos para promover",
      details: "Cursos, ebooks, eventos - encontre o que combina com seu público"
    },
    {
      icon: Share2,
      title: "Compartilhe",
      description: "Use seus links exclusivos de afiliado",
      details: "Gere links rastreáveis e comece a divulgar imediatamente"
    },
    {
      icon: DollarSign,
      title: "Ganhe Comissões",
      description: "Receba até 40% em cada venda",
      details: "Pagamentos rápidos e relatórios detalhados de suas vendas"
    }
  ];

  const strategies = [
    {
      icon: BarChart3,
      title: "Conheça Seu Público",
      description: "Entenda as necessidades do seu público-alvo",
      tips: [
        "Pesquise interesses e problemas",
        "Analise engajamento dos posts",
        "Identifique necessidades não atendidas"
      ]
    },
    {
      icon: MessageCircle,
      title: "Conteúdo de Valor",
      description: "Crie conteúdo que realmente ajude seu público",
      tips: [
        "Reviews honestos dos produtos",
        "Tutoriais e demonstrações",
        "Casos de sucesso e depoimentos"
      ]
    },
    {
      icon: Share2,
      title: "Multiplataforma",
      description: "Diversifique seus canis de divulgação",
      tips: [
        "Instagram e Stories",
        "YouTube e vídeos",
        "Email marketing",
        "Grupos no WhatsApp/Telegram"
      ]
    },
    {
      icon: TrendingUp,
      title: "Análise e Otimização",
      description: "Acompanhe resultados e melhore continuamente",
      tips: [
        "Monitore CTR dos links",
        "Teste diferentes abordagens",
        "Otimize horários de postagem"
      ]
    }
  ];

  const fastSellingTips = [
    {
      icon: Zap,
      title: "CTA Claro e Direto",
      description: "Use chamadas para ação objetivas",
      example: "Links para Acesso Imediato!"
    },
    {
      icon: Video,
      title: "Conteúdo em Vídeo",
      description: "Demonstrações convertem mais",
      example: "Faça um tutorial rápido"
    },
    {
      icon: Clock,
      title: "Urgência e Oferta",
      description: "Crie senso de urgência",
      example: "ÚLTIMAS VAGAS! Promoção termina hoje"
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Conquiste leads e nutra relacionamento",
      example: "Sequência de emails com valor antes da venda"
    }
  ];

  const commissionRates = [
    { category: "Cursos Online", rate: "30% a 40%", details: "Comissão recorrente em algumas modalidades" },
    { category: "Ebooks", rate: "25% a 35%", details: "Pagamento único por venda" },
    { category: "Eventos", rate: "20% a 30%", details: "Comissão sobre valor do Bilhetes" },
    { category: "Mentorias", rate: "15% a 25%", details: "Vendas de alto valor" }
  ];

  return (
    <div className={`${bgGradient} min-h-screen pt-20`}>
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Seja <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Afiliado</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Ganhe comissões promovendo produtos digitais de alta qualidade. 
              Comece agora e transforme sua audiência em renda.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.button
                className={`${accentGradient} text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-[#4a7eff]/30 transition-all`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/registro" className="flex items-center">
                  Começar Agora - É Gratuito
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Como Funciona - COM GLASS EFFECT */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Como <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Funciona</span>
            </h2>
            <p className="text-gray-300 text-lg">
              4 passos simples para começar a ganhar comissões
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} p-6 rounded-xl hover:border-[#4a7eff]/30 transition-all group relative overflow-hidden`}
              >
                {/* Efeito de brilho no hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a7eff]/10 to-[#6bd6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className={`${accentGradient} w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10`}>
                  <step.icon className="h-7 w-7 text-white" />
                </div>
                <div className="flex items-center mb-2 relative z-10">
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                </div>
                <p className="text-gray-200 font-medium mb-2 relative z-10">{step.description}</p>
                <p className="text-gray-300 text-sm relative z-10">{step.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Estratégias de Vendas - COM GLASS EFFECT */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Estratégias que <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Convertem</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Aprenda técnicas comprovadas para aumentar suas vendas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {strategies.map((strategy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} p-6 rounded-xl relative overflow-hidden group`}
              >
                {/* Efeito de brilho no hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a7eff]/10 to-[#6bd6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex items-start mb-4 relative z-10">
                  <div className={`${accentGradient} w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <strategy.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{strategy.title}</h3>
                    <p className="text-gray-200">{strategy.description}</p>
                  </div>
                </div>
                <ul className="space-y-2 relative z-10">
                  {strategy.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start text-gray-200">
                      <CheckCircleIcon className="h-5 w-5 text-[#4a7eff] mr-2 mt-0.5 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Venda Rápido - COM GLASS EFFECT */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Como Vender <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Rápido</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Dicas práticas para acelerar suas primeiras vendas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fastSellingTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} p-6 rounded-xl hover:border-[#4a7eff]/30 transition-all group relative overflow-hidden`}
              >
                {/* Efeito de brilho no hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a7eff]/10 to-[#6bd6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className={`${accentGradient} w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10`}>
                  <tip.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 relative z-10">{tip.title}</h3>
                <p className="text-gray-200 text-sm mb-3 relative z-10">{tip.description}</p>
                <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/5 relative z-10">
                  <p className="text-[#6bd6ff] text-sm font-medium">{tip.example}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comissões - COM GLASS EFFECT */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Nossas <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Comissões</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Comissões competitivas para você ganhar mais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commissionRates.map((commission, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} p-6 rounded-xl text-center relative overflow-hidden group`}
              >
                {/* Efeito de brilho no hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a7eff]/10 to-[#6bd6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className={`${accentGradient} inline-block px-4 py-2 rounded-full mb-4 relative z-10 group-hover:scale-105 transition-transform`}>
                  <span className="text-white font-bold text-lg">{commission.rate}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 relative z-10">{commission.category}</h3>
                <p className="text-gray-200 text-sm relative z-10">{commission.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${cardGradient} rounded-2xl p-8 md:p-12 text-center`}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Por que ser nosso afiliado?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: Shield,
                  title: "Suporte Dedicado",
                  description: "Time especializado para ajudar afiliados"
                },
                {
                  icon: TrendingUp,
                  title: "Alta Conversão",
                  description: "Produtos com excelentes taxas de conversão"
                },
                {
                  icon: Zap,
                  title: "Pagamento Rápido",
                  description: "Saque suas comissões rapidamente"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-white"
                >
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-blue-100">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="bg-white text-dark-blue font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/registro" className="flex items-center">
                Quero Começar Agora
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAfiliado />
    </div>
  );
}