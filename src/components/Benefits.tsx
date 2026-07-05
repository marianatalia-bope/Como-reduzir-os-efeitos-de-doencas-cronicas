import { ShieldAlert, Compass, Sparkles, Smile, RefreshCw } from 'lucide-react';
import { BenefitItem } from '../types';

const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'b1',
    title: 'Linguagem Simples e Humana',
    description: 'Sem termos técnicos ou termos médicos complexos. Traduzimos a ciência do bem-estar de forma amigável, clara e de leitura super rápida.',
    iconName: 'compass'
  },
  {
    id: 'b2',
    title: 'Mudanças Reais Sem Sofrimento',
    description: 'Não sugerimos dietas restritivas impossíveis ou rotinas de exercícios exaustivos. O segredo está em pequenos ajustes de hábito que cabem na sua rotina real.',
    iconName: 'smile'
  },
  {
    id: 'b3',
    title: 'Orientação Livre de Promessas Milagrosas',
    description: 'Temos compromisso ético com sua saúde. Não prometemos curas, mas sim o controle, alívio e mais energia para você brincar com seus filhos e netos.',
    iconName: 'shieldAlert'
  },
  {
    id: 'b4',
    title: 'Apoio Complementar de Baixo Custo',
    description: 'Tudo o que indicamos envolve ingredientes do dia a dia e atitudes gratuitas, evitando gastos elevados com aparelhos ou suplementos raros.',
    iconName: 'refreshCw'
  }
];

export default function Benefits() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            O que torna este método diferente de tudo o que você já tentou?
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light">
            Comparado com tentar caminhos genéricos por conta própria ou receitas milagrosas da internet.
          </p>
        </div>

        {/* Comparison Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
          
          {/* Card Left: Doing it alone */}
          <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-100 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tentando Sozinho</span>
              <h3 className="text-lg font-bold text-slate-800">Métodos Genéricos</h3>
              <p className="text-sm text-slate-500 font-light leading-relaxed">
                Navegar pela internet buscando receitas milagrosas, se deparando com promessas de "curas rápidas" e comprando chás ou suplementos caros que não dão resultados reais e podem até agredir seu corpo.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200/50 space-y-2">
              <p className="text-xs text-red-500 flex items-center gap-2">
                <span>✕</span> Termos técnicos complexos e confusos
              </p>
              <p className="text-xs text-red-500 flex items-center gap-2">
                <span>✕</span> Soluções caras que pesam no orçamento
              </p>
              <p className="text-xs text-red-500 flex items-center gap-2">
                <span>✕</span> Frustração com receitas que prometem milagres
              </p>
            </div>
          </div>

          {/* Core Grid Center & Right */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS_DATA.map((item) => (
              <div 
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:border-blue-100 transition-colors space-y-3 flex flex-col justify-start"
              >
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl w-fit">
                  {item.iconName === 'compass' && <Compass className="h-5 w-5" />}
                  {item.iconName === 'smile' && <Smile className="h-5 w-5" />}
                  {item.iconName === 'shieldAlert' && <ShieldAlert className="h-5 w-5" />}
                  {item.iconName === 'refreshCw' && <RefreshCw className="h-5 w-5" />}
                </div>
                <h4 className="font-bold text-slate-800 text-base">{item.title}</h4>
                <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
