import { motion } from 'motion/react';
import { Shield, Sparkles, CheckCircle } from 'lucide-react';
import UrgencyTimer from './UrgencyTimer';

const sereneCouple = "/src/assets/images/serene_wellness_couple_1783209776079.jpg";

interface HeroProps {
  onBuyClick: () => void;
}

export default function Hero({ onBuyClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Decorative ambient blobs */}
      <div className="absolute top-0 left-1/4 -z-10 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 -z-10 h-96 w-96 rounded-full bg-teal-100/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Content Left */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800 border border-blue-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Guia Complementar de Apoio à Saúde</span>
            </motion.div>

            {/* Headline and Subheadline */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-5xl leading-[1.15]"
              >
                Como reduzir os efeitos das doenças crônicas e <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">recuperar sua qualidade de vida</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-light"
              >
                Descubra um método prático, seguro e humanizado para aliviar o cansaço constante, inflamações e dores diárias. Recupere o controle de sua rotina sem tratamentos invasivos ou fórmulas mirabolantes.
              </motion.p>
            </div>

            {/* Quote block from design theme */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-2xl"
            >
              <p className="text-blue-900 text-xs sm:text-sm italic leading-relaxed">
                "Não é apenas sobre viver mais, é sobre viver melhor, com menos limitações e mais autonomia."
              </p>
            </motion.div>

            {/* CTA & Proof Group */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 pt-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  onClick={onBuyClick}
                  className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg hover:shadow-green-600/10 hover:shadow-xl transition-all text-center cursor-pointer text-base transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  QUERO MEU ACESSO AGORA • R$ 97
                </button>
                <div className="flex items-center gap-2 text-slate-500 text-xs">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>Compra 100% segura • Garantia de 7 dias</span>
                </div>
              </div>

              {/* Urgency countdown timer integrated */}
              <div className="pt-2 md:pt-4 max-w-sm">
                <UrgencyTimer />
              </div>

              {/* Social Proof Text */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://picsum.photos/seed/p1/100/100" alt="Usuário 1" referrerPolicy="no-referrer" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://picsum.photos/seed/p2/100/100" alt="Usuário 2" referrerPolicy="no-referrer" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://picsum.photos/seed/p3/100/100" alt="Usuário 3" referrerPolicy="no-referrer" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://picsum.photos/seed/p4/100/100" alt="Usuário 4" referrerPolicy="no-referrer" />
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Mais de <span className="text-blue-600 font-bold">+3.470 pessoas</span> já aplicaram este método com sucesso
                </p>
              </div>
            </motion.div>

          </div>

          {/* Image Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="overflow-hidden rounded-2xl bg-white shadow-xl border border-slate-100 p-2.5">
              <img 
                src={sereneCouple} 
                alt="Casal sênior saudável e sorridente caminhando ao ar livre demonstrando bem-estar" 
                className="w-full h-auto rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Quick Benefits Overlaid Cards */}
            <div className="absolute -bottom-5 -left-5 bg-white p-3.5 rounded-xl shadow-lg border border-slate-50 flex items-center gap-2.5 max-w-[200px] md:max-w-xs animate-bounce-slow">
              <div className="rounded-full bg-emerald-100 p-1.5 text-emerald-600">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">Mais Vitalidade</p>
                <p className="text-[10px] text-slate-500">Energia renovada para as atividades do dia a dia</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
