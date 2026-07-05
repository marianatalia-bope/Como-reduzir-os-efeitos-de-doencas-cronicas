import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Hero from './components/Hero';
import Modules from './components/Modules';
import Benefits from './components/Benefits';
import Bonuses from './components/Bonuses';
import Offer from './components/Offer';
import Testimonials from './components/Testimonials';
import Guarantee from './components/Guarantee';
import Faq from './components/Faq';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showFloatingBar, setShowFloatingBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowFloatingBar(true);
      } else {
        setShowFloatingBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenCheckout = () => {
    window.open("https://pay.kiwify.com.br/eeGsDT4", "_blank", "noopener,noreferrer");
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-blue-500/10 selection:text-blue-950 pb-20 sm:pb-24">
      
      {/* Mini top bar showing urgency or notification */}
      <div className="bg-blue-950 text-white text-[11px] md:text-xs py-2 px-4 text-center font-semibold tracking-wide">
        ⚡ Oferta especial de lançamento: Método completo + 3 bônus exclusivos com 67% de desconto!
      </div>

      {/* 1. Hero Section */}
      <Hero onBuyClick={handleOpenCheckout} />

      {/* 2. O que você vai receber */}
      <Modules onBuyClick={handleOpenCheckout} />

      {/* 3. Por que escolher este produto */}
      <Benefits />

      {/* 4. Bônus exclusivos */}
      <Bonuses onBuyClick={handleOpenCheckout} />

      {/* 5. Oferta Principal */}
      <Offer onBuyClick={handleOpenCheckout} />

      {/* 6. Depoimentos reais */}
      <Testimonials />

      {/* 7. Selo de Garantia */}
      <Guarantee />

      {/* 8. FAQ Accordion */}
      <Faq />

      {/* 9. Rodapé com dados legais e isenção de responsabilidade médica */}
      <Footer onBuyClick={handleOpenCheckout} />

      {/* Floating Footer Bar */}
      <AnimatePresence>
        {showFloatingBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.1)] px-6 py-4 flex flex-row items-center justify-between gap-4 max-w-5xl mx-auto sm:bottom-4 sm:rounded-2xl sm:border"
          >
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acesso Vitalício</p>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">Método Vida Plena + 3 Bônus</h4>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-end">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block line-through">De R$ 297</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs font-semibold text-slate-500">Por</span>
                  <span className="text-base sm:text-lg font-black text-green-600">R$ 97</span>
                </div>
              </div>

              <button
                onClick={handleOpenCheckout}
                className="px-5 py-3 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl text-xs sm:text-sm shadow-md hover:shadow-green-600/10 hover:shadow-lg transition-all text-center cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-1.5 uppercase tracking-wider"
              >
                <span>Garantir Acesso</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Simulated Checkout */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        productPrice={97.0}
      />

    </div>
  );
}
