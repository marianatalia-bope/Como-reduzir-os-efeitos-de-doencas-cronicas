import { ShieldCheck, CalendarRange, HeartPulse } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50/20 to-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-72 w-72 rounded-full bg-teal-100/10 blur-3xl" />
      
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden">
          
          {/* Decorative Corner Background Accent */}
          <div className="absolute top-0 right-0 h-16 w-16 bg-blue-500/5 rounded-bl-full" />
          
          {/* Visual Seal Left */}
          <div className="relative flex-shrink-0">
            {/* Soft background pulse */}
            <div className="absolute -inset-4 rounded-full bg-blue-500/5 animate-pulse" />
            
            <div className="relative h-24 w-24 md:h-28 md:w-28 rounded-full bg-gradient-to-br from-blue-50 to-teal-50 border border-blue-100 flex flex-col items-center justify-center text-blue-600 shadow-inner">
              <ShieldCheck className="h-10 w-10 md:h-12 md:w-12 text-blue-600" />
              <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider mt-1">7 Dias</span>
              <span className="text-[8px] font-medium text-blue-500 uppercase">Garantia</span>
            </div>
          </div>

          {/* Content Right */}
          <div className="space-y-4 text-center md:text-left">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest block">Compra Sem Risco e Sem Preocupações</span>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
              Garantia de Satisfação Incondicional de 7 Dias
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
              Queremos que você tome essa decisão com total tranquilidade. Adquira o <strong>Método Vida Plena</strong> hoje, acesse todos os materiais digitais, leia as orientações e aplique os bônus. Se dentro de 7 dias você achar que o conteúdo não é para você ou não perceber nenhuma evolução em sua disposição, basta nos enviar um e-mail. 
            </p>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-center md:justify-start gap-1.5">
              <CalendarRange className="h-4 w-4 text-green-600" />
              Nós devolvemos 100% do seu dinheiro investido. Sem burocracia ou perguntas chatas.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
