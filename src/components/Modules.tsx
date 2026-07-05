import { BookOpen, CheckSquare, Calendar, ShieldCheck, HeartPulse } from 'lucide-react';
import { ModuleItem } from '../types';

const ebookMockup = "/src/assets/images/ebook_mockup_1783209785806.jpg";

interface ModulesProps {
  onBuyClick: () => void;
}

const MODULES_DATA: ModuleItem[] = [
  {
    id: 'm1',
    title: 'O Guia Principal "Vida Plena"',
    description: 'O livro digital central abrangendo os 4 pilares práticos, hábitos de alívio comprovados e rotinas que ajudam a regular a imunidade.',
    type: 'ebook',
    durationOrPages: '124 páginas'
  },
  {
    id: 'm2',
    title: 'Manual de Exercícios de Baixo Impacto',
    description: 'Guia de alongamento, respiração e mobilidade projetado especificamente para proteger articulações e reduzir o cansaço diário.',
    type: 'video',
    durationOrPages: 'Material ilustrado'
  },
  {
    id: 'm3',
    title: 'Checklist Anti-inflamatório de Bolso',
    description: 'Um resumo visual rápido para ter no celular com alimentos que acalmam e alimentos que sobrecarregam seu organismo.',
    type: 'checklist',
    durationOrPages: 'Guia de consulta rápida'
  },
  {
    id: 'm4',
    title: 'Planejador Semanal de Evolução',
    description: 'Um planner editável para registrar hábitos, níveis de desconforto e perceber os gatilhos que melhoram ou pioram sua disposição.',
    type: 'planner',
    durationOrPages: 'Planner editável'
  }
];

export default function Modules({ onBuyClick }: ModulesProps) {
  return (
    <section className="py-16 md:py-24 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Material Completo e Digital
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tudo o que você vai receber hoje ao adquirir o método
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light leading-relaxed">
            Um kit completo de guias práticos, elaborados em linguagem simples, livre de termos médicos difíceis, focados em soluções que você pode aplicar hoje na sua rotina.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Product Mockup Image */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative max-w-sm md:max-w-md">
              {/* Decorative Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl blur opacity-15" />
              
              <div className="relative overflow-hidden rounded-2xl bg-white p-3 shadow-xl border border-slate-100">
                <img 
                  src={ebookMockup} 
                  alt="Mockup do Guia Digital Método Vida Plena e materiais de apoio" 
                  className="w-full h-auto rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute -top-3 -right-3 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
                Acesso Imediato
              </div>
            </div>
          </div>

          {/* Right: Modules list */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {MODULES_DATA.map((mod) => (
                <div 
                  key={mod.id}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        {mod.type === 'ebook' && <BookOpen className="h-5 w-5" />}
                        {mod.type === 'video' && <HeartPulse className="h-5 w-5" />}
                        {mod.type === 'checklist' && <CheckSquare className="h-5 w-5" />}
                        {mod.type === 'planner' && <Calendar className="h-5 w-5" />}
                      </div>
                      <span className="text-xs font-semibold text-slate-400">{mod.durationOrPages}</span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-base md:text-lg">{mod.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">{mod.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Total value perception booster */}
            <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100/30 space-y-3 mt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                <span className="text-xs font-semibold text-blue-950 uppercase tracking-wide">Sem Mensalidades ou Taxas</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-light">
                O acesso a todo esse material é de <strong>pagamento único</strong>. Ao invés de investir milhares de reais em consultas repetitivas de orientação genérica, você garante o conhecimento definitivo por menos que o valor de um lanche por mês.
              </p>
              <div className="pt-2">
                <button
                  onClick={onBuyClick}
                  className="w-full text-center py-3 px-6 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm transition-all shadow-sm hover:shadow cursor-pointer"
                >
                  Quero Garantir Todo Este Kit • R$ 97
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
