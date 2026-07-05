import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Tereza Mendes',
    age: 64,
    location: 'São Paulo - SP',
    condition: 'Artrite e Dores Articulares',
    text: 'Sofria com dores constantes nas articulações que me impediam de brincar com meus netos. Seguir as orientações do Guia reduziu o inchaço e a rigidez matinal de forma absurda. O mais incrível é que as receitas são simples e baratas de fazer.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120',
    results: ['80% menos rigidez matinal', 'Mais mobilidade no dia a dia']
  },
  {
    id: 't2',
    name: 'Roberto Alves',
    age: 58,
    location: 'Curitiba - PR',
    condition: 'Fadiga e Cansaço Crônico',
    text: 'Trabalho o dia todo sentado e me sentia exausto logo ao acordar. Com as técnicas do Guia do Sono e os ajustes alimentares fáceis, recuperei a energia física que não sentia há anos. O material é muito ético, direto e sem enrolação.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
    results: ['Energia renovada ao acordar', 'Foco e clareza mental']
  },
  {
    id: 't3',
    name: 'Sandra Helena',
    age: 51,
    location: 'Salvador - BA',
    condition: 'Sensibilidade e Inflamações',
    text: 'Sempre tive medo de promessas de "cura rápida" na internet. O Método Vida Plena me conquistou porque é realista e acolhedor. Ele ensina a cuidar do organismo com respeito e sem restrições loucas. Minha digestão e sono mudaram da água para o vinho.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120',
    results: ['Melhora significativa no sono', 'Digestão muito mais leve']
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Histórias de Alívio Real
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Quem seguiu o método aprova o resultado
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light">
            Resultados de pessoas reais que aplicaram pequenas mudanças propostas no material e reconquistaram o bem-estar.
          </p>
        </div>

        {/* Grid Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div 
              key={t.id}
              className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-100 flex flex-col justify-between relative shadow-sm"
            >
              {/* Quote icon decorator */}
              <div className="absolute top-6 right-6 text-slate-200">
                <Quote className="h-8 w-8" />
              </div>

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light italic">
                  "{t.text}"
                </p>

                {/* Tags or results */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {t.results.map((r, i) => (
                    <span 
                      key={i}
                      className="bg-blue-50 text-blue-800 text-[10px] font-medium px-2 py-0.5 rounded-full border border-blue-200/10"
                    >
                      ✓ {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Profile info */}
              <div className="flex items-center gap-3 mt-8 pt-4 border-t border-slate-200/40">
                <img 
                  src={t.avatarUrl} 
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-blue-100"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">{t.name}, {t.age} anos</h4>
                  <p className="text-[10px] text-slate-400 font-light">{t.location} • <span className="text-emerald-600 font-medium">{t.condition}</span></p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Disclaimer note in section to maintain maximum ethical standard */}
        <p className="text-center text-[10px] sm:text-xs text-slate-400 font-light max-w-2xl mx-auto mt-12 leading-relaxed">
          *Atenção: Os resultados relatados acima são pessoais e podem variar de indivíduo para indivíduo, dependendo da regularidade na aplicação das práticas. Este guia funciona como um apoio complementar de bem-estar e jamais substitui o diagnóstico ou as recomendações médicas.
        </p>

      </div>
    </section>
  );
}
