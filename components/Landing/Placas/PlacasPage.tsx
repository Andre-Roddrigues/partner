// app/placas/page.tsx
'use client';
import { motion } from 'framer-motion';
import { Star, Trophy, Crown, Zap, Award, TrendingUp, Users, Target, Share2, DollarSign, CheckCircle, ArrowRight, Gift, Clock, Shield } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PlacasPage() {
  const bgGradient = "bg-gradient-darkblue-lesslight";
  const glassStyle = "bg-white/5 backdrop-blur-md border border-white/10";
  const accentGradient = "bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]";

  const placas = [
    {
      nivel: "PRO",
      icone: Zap,
      faturamento: "50.000,00",
      cor: "from-green-500 to-emerald-400",
      descricao: "Primeiro nível de excelência",
      imagem: "/images/placas/PlacasUnitec1.png",
      beneficios: [
        "Badge PRO no perfil",
        "Acesso a conteúdos exclusivos",
        "Suporte prioritário",
        "Comissão bônus +2%"
      ],
      dicas: ["Foque em um produto específico", "Crie conteúdo consistente", "Use email marketing"]
    },
    {
      nivel: "ELITE",
      icone: Star,
      faturamento: "100.000,00", 
      cor: "from-blue-500 to-cyan-400",
      descricao: "Desempenho destacado",
      imagem: "/images/placas/PlacasUnitec2.png",
      beneficios: [
        "Badge ELITE no perfil",
        "Mentoria mensal",
        "Kits de promoção premium",
        "Comissão bônus +5%"
      ],
      dicas: ["Diversifique suas plataformas", "Invista em tráfego pago", "Crie funis de vendas"]
    },
    {
      nivel: "MASTER",
      icone: Award,
      faturamento: "500.000,00",
      cor: "from-purple-500 to-pink-400",
      descricao: "Master em vendas",
      imagem: "/images/placas/PlacasUnitec3.png",
      beneficios: [
        "Badge MASTER no perfil",
        "Consultoria estratégica",
        "Eventos exclusivos",
        "Comissão bônus +8%"
      ],
      dicas: ["Monte uma equipe", "Automatize processos", "Lance produtos próprios"]
    },
    {
      nivel: "LEGEND",
      icone: Trophy,
      faturamento: "1.000.000,00",
      cor: "from-orange-500 to-red-400",
      descricao: "Lendário no mercado",
      imagem: "/images/placas/PlacasUnitec4.png",
      beneficios: [
        "Badge LEGEND no perfil",
        "Viagens corporativas",
        "Premiações em dinheiro",
        "Comissão bônus +12%"
      ],
      dicas: ["Crie uma marca pessoal", "Faça parcerias estratégicas", "Mentore outros afiliados"]
    },
    {
      nivel: "SUPREME",
      icone: Crown,
      faturamento: "5.000.000,00",
      cor: "from-yellow-500 to-amber-400",
      descricao: "Supremo em resultados",
      imagem: "/images/placas/PlacasUnitec5.png",
      beneficios: [
        "Badge SUPREME no perfil",
        "Participação nos lucros",
        "Reconhecimento internacional",
        "Comissão bônus +15%"
      ],
      dicas: ["Crie um ecossistema de negócios", "Invista em outros afiliados", "Deixe um legado"]
    }
  ];

  const estrategiasVendas = [
    {
      icon: Target,
      title: "Defina Seu Nicho",
      description: "Especialize-se em um mercado específico para se tornar autoridade",
      tips: ["Escolha um nicho que você domina", "Estude a concorrência", "Identifique dores específicas"]
    },
    {
      icon: Share2,
      title: "Multiplique Seus Canais",
      description: "Diversifique suas plataformas de divulgação",
      tips: ["Instagram + YouTube + TikTok", "Email marketing + WhatsApp", "Blog + Pinterest"]
    },
    {
      icon: Users,
      title: "Construa Comunidade",
      description: "Engaje seu público e crie relacionamentos duradouros",
      tips: ["Grupos no Facebook/Telegram", "Lives semanais", "Desafios e sorteios"]
    },
    {
      icon: TrendingUp,
      title: "Analise e Optimize",
      description: "Acompanhe métricas e melhore continuamente",
      tips: ["Monitore CTR e conversões", "Teste diferentes abordagens", "Optimize funis de vendas"]
    }
  ];

  const ferramentas = [
    {
      icon: Clock,
      title: "Automação",
      description: "Ferramentas para automatizar processos repetitivos"
    },
    {
      icon: Gift,
      title: "Kits Prontos",
      description: "Materiais de promoção pré-produzidos"
    },
    {
      icon: Shield,
      title: "Suporte Dedicado",
      description: "Acompanhamento personalizado para seu crescimento"
    },
    {
      icon: DollarSign,
      title: "Bônus Exclusivos",
      description: "Comissões extras e premiações especiais"
    }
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
              Placas de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Reconhecimento</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Alcance novos patamares, ganhe reconhecimento e maximize seus ganhos
            </motion.p>
          </div>
        </div>
      </section>

      {/* Todas as Placas */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Conheça Todas as <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Placas</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Da iniciação à maestria - sua jornada de crescimento
            </p>
          </motion.div> */}

          <div className="space-y-16">
            {placas.map((placa, index) => (
              <motion.div
                key={placa.nivel}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} rounded-2xl p-8`}
              >
                {/* Header da Placa */}
                <div className="flex flex-col lg:flex-row items-center justify-between mb-8">
                  <div className="flex items-center mb-4 lg:mb-0">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${placa.cor} flex items-center justify-center mr-4`}>
                      <placa.icone className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-3xl font-bold bg-gradient-to-br ${placa.cor} bg-clip-text text-transparent`}>
                        {placa.nivel}
                      </h3>
                      <p className="text-gray-300 text-lg">{placa.descricao}</p>
                    </div>
                  </div>
                  
                  <div className="text-center lg:text-right">
                    <p className="text-gray-400 text-sm mb-1">Faturamento para Conquistar</p>
                    <p className="text-2xl font-bold text-white"> {placa.faturamento} MZN</p>
                  </div>
                </div>

                {/* Conteúdo Principal */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  {/* Imagem da Placa - Lado Esquerdo */}
                  <div className="lg:col-span-1">
                    <div className="relative h-48 lg:h-64 rounded-xl overflow-hidden border-2 border-white/10">
                      <Image
                        src={placa.imagem}
                        alt={`Placa ${placa.nivel} - Unitec`}
                        fill
                        className="object-cover object-top"
                        priority={index === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    <p className="text-gray-400 text-sm text-center mt-2">
                      Placa oficial {placa.nivel} - Unitec
                    </p>
                  </div>

                  {/* Benefícios e Dicas - Lado Direito */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Benefícios */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                        <Gift className="h-5 w-5 text-[#4a7eff] mr-2" />
                        Benefícios Exclusivos
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {placa.beneficios.map((beneficio, idx) => (
                          <div key={idx} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-200 text-sm">{beneficio}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Dicas para Alcançar */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                        <TrendingUp className="h-5 w-5 text-[#4a7eff] mr-2" />
                        Estratégias para Alcançar
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {placa.dicas.map((dica, idx) => (
                          <div key={idx} className="flex items-start">
                            <ArrowRight className="h-4 w-4 text-[#6bd6ff] mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-200 text-sm">{dica}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Barra de Progresso Decorativa */}
                    <div className="pt-4">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Início</span>
                        <span>Próximo Nível</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full bg-gradient-to-r ${placa.cor} rounded-full`}
                          initial={{ width: "0%" }}
                          whileInView={{ width: `${20 + (index * 20)}%` }}
                          transition={{ duration: 1.5, delay: index * 0.2 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Estratégias para Vender Mais */}
      <section id="progresso" className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Estratégias para <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Vender Mais</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Técnicas comprovadas para acelerar seu crescimento
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {estrategiasVendas.map((estrategia, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} p-6 rounded-xl`}
              >
                <div className="flex items-start mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff] flex items-center justify-center mr-4 flex-shrink-0`}>
                    <estrategia.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{estrategia.title}</h3>
                    <p className="text-gray-200">{estrategia.description}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {estrategia.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start text-gray-200 text-sm">
                      <CheckCircle className="h-4 w-4 text-[#4a7eff] mr-2 mt-0.5 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ferramentas de Apoio */}
      {/* <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ferramentas de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Apoio</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Recursos exclusivos para potencializar seus resultados
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ferramentas.map((ferramenta, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`${glassStyle} p-6 rounded-xl text-center group hover:border-[#4a7eff]/30 transition-all`}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <ferramenta.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{ferramenta.title}</h3>
                <p className="text-gray-200 text-sm">{ferramenta.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Final */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`${glassStyle} rounded-2xl p-12`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Pronto para Conquistar Sua Primeira Placa?
            </h2>
            <motion.button
              className={`${accentGradient} text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-[#4a7eff]/30 transition-all inline-flex items-center`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/formador/painel" className="flex items-center">
                Vender
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}