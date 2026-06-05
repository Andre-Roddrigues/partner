import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import FloatingWhatsApp from "../botaoFlutuante/whatapp";

const bgGradient = "bg-gradient-darkblue-lesslight";
const accentGradient = "bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]";
const cardGradient = "bg-gradient-to-br from-blue-600 to-cyan-500";

// Estilo glass para os cards
const glassStyle = "bg-white/5 backdrop-blur-md border border-white/10";

export default function FAQAfiliado() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      question: "Quanto custa para ser afiliado?",
      answer: "Absolutamente nada! O cadastro é 100% gratuito. Você só ganha comissões quando faz uma venda."
    },
    {
      question: "Com que frequência recebo minhas comissões?",
      answer: "Os pagamentos são processados quando tiver o valor mínimo para saque, e os aque pode levar até 48 horas."
    },
    {
      question: "Preciso ter muitos seguidores para começar?",
      answer: "Não! Qualquer pessoa pode ser afiliada. O importante é saber promover os produtos de forma autêntica."
    },
    {
      question: "Como consigo meus links de afiliado?",
      answer: "Após o cadastro, você terá acesso a uma área exclusiva onde pode gerar links rastreáveis para qualquer produto."
    },
    {
      question: "Qual é o valor mínimo para saque?",
      answer: "O valor mínimo para saque é de 500 MT Você pode acompanhar seu saldo acumulado em tempo real na sua área do afiliado."
    },
    {
      question: "Posso promover vários produtos ao mesmo tempo?",
      answer: "Sim! Você pode promover quantos produtos quiser. Recomendamos focar naqueles que mais combinam com seu público."
    },
    {
      question: "Como acompanho minhas vendas e comissões?",
      answer: "Você terá acesso a um dashboard completo com relatórios detalhados vendas, comissões e performance."
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Perguntas <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff]">Frequentes</span>
          </motion.h2>
          <motion.p 
            className="text-gray-300 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Tire todas suas dúvidas sobre nosso programa de afiliados
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqItems.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${glassStyle} rounded-xl overflow-hidden group cursor-pointer`}
            >
              <motion.button
                className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                onClick={() => toggleAccordion(index)}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown 
                    className={`h-5 w-5 transition-colors ${
                      openIndex === index ? "text-[#4a7eff]" : "text-gray-400"
                    }`} 
                  />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: "auto", 
                      opacity: 1,
                      transition: {
                        height: { duration: 0.3 },
                        opacity: { duration: 0.2, delay: 0.1 }
                      }
                    }}
                    exit={{ 
                      height: 0, 
                      opacity: 0,
                      transition: {
                        height: { duration: 0.3 },
                        opacity: { duration: 0.2 }
                      }
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4">
                      <div className="w-8 h-0.5 bg-gradient-to-r from-[#4a7eff] to-[#6bd6ff] mb-3"></div>
                      <p className="text-gray-200 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}