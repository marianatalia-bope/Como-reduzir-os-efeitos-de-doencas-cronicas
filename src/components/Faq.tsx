import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../types';

const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq1',
    question: 'O conteúdo do Método substitui as consultas ao meu médico?',
    answer: 'De forma alguma. O Método Vida Plena é um guia de apoio complementar e educacional focado em hábitos saudáveis, alimentação leve e exercícios de baixo impacto que promovem bem-estar. Ele não substitui consultas, exames ou tratamentos médicos tradicionais. Continue sempre seguindo as orientações do seu profissional de saúde.'
  },
  {
    id: 'faq2',
    question: 'Como vou receber o material após o pagamento?',
    answer: 'O envio é imediato. Assim que o pagamento for confirmado (o Pix e o cartão de crédito são aprovados na hora), você receberá automaticamente um link exclusivo de acesso no seu e-mail cadastrado e também uma notificação com o link direto no seu WhatsApp.'
  },
  {
    id: 'faq3',
    question: 'Por quanto tempo terei acesso ao material?',
    answer: 'O acesso é vitalício. Você paga uma única vez e terá o direito de baixar e consultar os guias, checklists e planners para sempre, sem nenhuma mensalidade ou cobrança adicional recorrente.'
  },
  {
    id: 'faq4',
    question: 'Eu não tenho facilidade com celular ou computador. Vou conseguir abrir?',
    answer: 'Sim! Os materiais são em formato PDF, totalmente otimizados e amigáveis para leitura em qualquer tela. O acesso é feito com um clique simples. Caso tenha qualquer dúvida ou precise de ajuda, nosso time de suporte via WhatsApp estará à inteira disposição para te orientar.'
  },
  {
    id: 'faq5',
    question: 'Para quem este método é indicado?',
    answer: 'É indicado para adultos de qualquer idade que convivem com desconfortos crônicos recorrentes (como dores nas articulações, rigidez muscular, cansaço extremo ou insônia) e buscam organizar rotinas mais leves, hábitos alimentares menos inflamatórios e técnicas naturais que somam força à sua rotina tradicional de tratamento.'
  },
  {
    id: 'faq6',
    question: 'Como funciona a garantia de 7 dias?',
    answer: 'É muito simples. Se você comprar e por qualquer motivo achar que o material não ajuda a melhorar seus hábitos ou se não gostar do formato, basta nos enviar um e-mail ou uma mensagem em até 7 dias corridos após a compra. Nós faremos o estorno integral do valor pago de R$ 97,00 de forma amigável e rápida.'
  },
  {
    id: 'faq7',
    question: 'Posso imprimir os planners e checklists?',
    answer: 'Com certeza! Os materiais foram configurados em tamanho padrão A4 e com alta resolução de texto. Você pode imprimir o Planejador Semanal de Evolução ou o Checklist de Bolso em qualquer impressora comum ou copiadora para preencher e usar manualmente se preferir.'
  }
];

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-slate-50/50 relative">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Perguntas mais comuns sobre o método
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light">
            Esclareça suas principais dúvidas sobre o funcionamento, garantia e entrega do material digital.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-slate-50/40 transition-colors focus:outline-none"
                >
                  <div className="flex items-start gap-3.5">
                    <HelpCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-800 text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-400 flex-shrink-0"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-slate-50 text-xs sm:text-sm text-slate-600 leading-relaxed font-light pl-[44px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
