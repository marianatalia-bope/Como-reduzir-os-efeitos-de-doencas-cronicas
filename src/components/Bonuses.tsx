import { Gift, Zap, Coffee, Moon } from 'lucide-react';
import { BonusItem } from '../types';

interface BonusesProps {
  onBuyClick: () => void;
}

const BONUSES_DATA: BonusItem[] = [
  {
    id: 'bo1',
    title: 'Caderno de Receitas Rápidas Anti-inflamatórias',
    subtitle: 'Alimentação prática e saborosa',
    description: 'Um guia prático com mais de 20 receitas fáceis de preparar, usando ingredientes acessíveis do mercado, que ajudam a modular e combater a inflamação de dentro para fora.',
    originalPrice: 47,
    iconName: 'coffee'
  },
  {
    id: 'bo2',
    title: 'Guia do Sono Reparador: Acorde com Energia',
    subtitle: 'Durma melhor e reduza o estresse',
    description: 'Aprenda uma rotina de higiene do sono simples e natural para desacelerar a mente à noite, reduzindo os despertares noturnos e a rigidez articular matinal.',
    originalPrice: 37,
    iconName: 'moon'
  },
  {
    id: 'bo3',
    title: 'Grupo VIP de Atualizações no WhatsApp',
    subtitle: 'Dicas de suporte no bolso',
    description: 'Acesso a um canal exclusivo de transmissão no WhatsApp, onde enviamos novos materiais de apoio, dicas complementares de saúde e lembretes saudáveis.',
    originalPrice: 29,
    iconName: 'zap'
  }
];

export default function Bonuses({ onBuyClick }: BonusesProps) {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50/40 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold border border-amber-200/30">
            <Gift className="h-4 w-4 text-amber-600" />
            <span>Presentes Exclusivos de Lançamento</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Adquira hoje e leve 3 bônus de graça
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light">
            Desenvolvidos especialmente para complementar o seu processo e acelerar seu ganho de disposição.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BONUSES_DATA.map((bonus) => (
            <div 
              key={bonus.id}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              {/* Badge Bônus */}
              <div className="absolute top-0 right-0 bg-amber-500 text-white font-bold text-[10px] px-3.5 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                Grátis
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl w-fit">
                  {bonus.iconName === 'coffee' && <Coffee className="h-5 w-5" />}
                  {bonus.iconName === 'moon' && <Moon className="h-5 w-5" />}
                  {bonus.iconName === 'zap' && <Zap className="h-5 w-5" />}
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-amber-600 tracking-wider uppercase block">{bonus.subtitle}</span>
                  <h3 className="text-lg font-bold text-slate-800 leading-snug">{bonus.title}</h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">{bonus.description}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  De <span className="line-through">R$ {bonus.originalPrice.toFixed(2)}</span>
                </div>
                <div className="text-sm font-bold text-green-600">
                  Por R$ 0,00
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action summary */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 mb-4">
            *Estes bônus estão garantidos apenas para compras efetuadas nesta semana.
          </p>
          <button
            onClick={onBuyClick}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            Quero Receber os 3 Bônus Gratuitos
          </button>
        </div>

      </div>
    </section>
  );
}
