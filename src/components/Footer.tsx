import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Heart, X } from 'lucide-react';

interface FooterProps {
  onBuyClick: () => void;
}

export default function Footer({ onBuyClick }: FooterProps) {
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  const handleOpenTerms = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveModal('terms');
  };

  const handleOpenPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveModal('privacy');
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        
        {/* Bottom CTA Card */}
        <div className="bg-slate-800/40 rounded-3xl p-8 border border-slate-800 text-center max-w-4xl mx-auto space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-white">Não espere o desconforto aumentar para agir</h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl mx-auto leading-relaxed">
              Dê o primeiro passo seguro hoje em direção a uma rotina com muito mais disposição, energia e alívio perceptível. 
            </p>
          </div>
          <div>
            <button
              onClick={onBuyClick}
              className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer text-sm sm:text-base transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Sim! Quero Reduzir os Sintomas Agora
            </button>
          </div>
          <p className="text-[10px] text-slate-500 font-light">
            Sua compra está garantida e protegida por nosso seguro de satisfação incondicional de 7 dias.
          </p>
        </div>

        {/* Brand and Warning */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              <span className="font-extrabold tracking-tight text-lg text-blue-400">Método Vida Plena</span>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Um projeto dedicado a levar informação clara, segura e descomplicada para quem busca resgatar sua autonomia e qualidade de vida no dia a dia.
            </p>
          </div>

          <div className="md:col-span-8 bg-slate-800/10 rounded-2xl p-5 border border-slate-800/50 space-y-3.5">
            <div className="flex items-center gap-2 text-amber-500 font-semibold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>Aviso Importante e Termos de Uso Médico</span>
            </div>
            <p className="text-[10px] sm:text-xs leading-relaxed text-slate-400 font-light">
              <strong>Isenção de Responsabilidade Médica:</strong> O Método Vida Plena é um guia informativo sobre hábitos, estilo de vida e apoio nutricional complementar de bem-estar. O conteúdo aqui disponibilizado NÃO substitui em nenhuma hipótese o diagnóstico, tratamento, prescrição médica, exames clínicos ou acompanhamento de profissionais licenciados nas áreas de medicina, nutrição ou fisioterapia. O uso das informações é de responsabilidade exclusiva do leitor. Nunca ignore ou adie a busca por orientação médica devido a qualquer informação lida neste material.
            </p>
          </div>

        </div>

        {/* Legal links, CNPJ and Credits */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-6xl mx-auto text-[11px] text-slate-500">
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <span>Método Vida Plena Ltda.</span>
            <span>•</span>
            <span>CNPJ: 45.291.832/0001-90</span>
            <span>•</span>
            <button onClick={handleOpenTerms} className="hover:text-slate-300 underline cursor-pointer bg-transparent border-none p-0">Termos de Uso</button>
            <span>•</span>
            <button onClick={handleOpenPrivacy} className="hover:text-slate-300 underline cursor-pointer bg-transparent border-none p-0">Política de Privacidade</button>
          </div>

          <p className="flex items-center gap-1">
            Feito com <Heart className="h-3 w-3 text-red-500" /> para a sua saúde • 2026 © Todos os direitos reservados.
          </p>

        </div>

      </div>

      {/* Embedded Terms and Privacy Modals to stay 100% compliant and on-page without distractions */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm text-slate-800">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
              onClick={() => setActiveModal(null)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 z-10 border border-slate-100 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <h4 className="text-lg font-bold text-slate-800">
                  {activeModal === 'terms' ? 'Termos de Uso — Método Vida Plena' : 'Políticas de Privacidade — Método Vida Plena'}
                </h4>
                <button
                  onClick={() => setActiveModal(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {activeModal === 'terms' ? (
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
                  <p>
                    <strong>1. Objeto e Aceitação:</strong> Ao adquirir ou acessar o material digital "Método Vida Plena", o usuário concorda integralmente com as condições dispostas nestes termos. O produto é um livro digital voltado para fins puramente educacionais e informativos sobre bem-estar e controle natural de sintomas.
                  </p>
                  <p>
                    <strong>2. Uso Não Comercial e Direitos Autorais:</strong> Todo o material (e-book, planilhas, checklists) é protegido por direitos autorais. O acesso fornecido é pessoal e intransmissível. É terminantemente proibido piratear, comercializar, piratear no WhatsApp, hospedar em drives públicos ou redistribuir total ou parcialmente os textos ou mídias contidos.
                  </p>
                  <p>
                    <strong>3. Isenção de Garantia de Cura:</strong> Por se tratar de práticas de saúde integrativa de suporte, os resultados dependem da resposta fisiológica individual de cada organismo e da aplicação regular dos hábitos descritos. Não garantimos ou prometemos cura ou remissão de qualquer enfermidade crônica.
                  </p>
                  <p>
                    <strong>4. Jurisdição:</strong> Estes termos são regidos pelas leis vigentes da República Federativa do Brasil, elegendo-se o foro da comarca da capital do estado de São Paulo para dirimir eventuais litígios.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
                  <p>
                    <strong>1. Coleta de Dados Pessoais:</strong> No momento da compra simulada ou real, nós coletamos suas informações cadastrais essenciais (Nome, E-mail, WhatsApp) para realizar com segurança a validação da sua transação e efetuar a entrega digital do seu produto imediatamente.
                  </p>
                  <p>
                    <strong>2. Armazenamento e Segurança:</strong> Seus dados são guardados em bancos de dados criptografados seguros e não são compartilhados com nenhuma outra plataforma ou terceiros não envolvidos no processamento da transação (como os intermediadores de pagamento oficiais).
                  </p>
                  <p>
                    <strong>3. Uso de Mensagens e Alertas:</strong> Poderemos usar seu número de WhatsApp ou e-mail exclusivamente para mandar o link de download, atualizações do guia digital ou dicas esporádicas de suporte de saúde. Você poderá pedir a exclusão cadastral a qualquer momento clicando em cancelar inscrição ou enviando um e-mail.
                  </p>
                  <p>
                    <strong>4. Uso de Cookies:</strong> Nós podemos utilizar cookies mínimos para entender de forma estatística o volume de visitas na landing page e otimizar a experiência do leitor na página de vendas.
                  </p>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Entendi e Aceito
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
