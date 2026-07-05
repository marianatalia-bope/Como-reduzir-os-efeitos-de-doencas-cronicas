import { CreditCard, Shield, Landmark, Flame, CheckCircle } from 'lucide-react';

interface OfferProps {
  onBuyClick: () => void;
}

export default function Offer({ onBuyClick }: OfferProps) {
  return (
    <section className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative blurry rings */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Main Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/20">
            <Flame className="h-4 w-4 animate-pulse" />
            <span>Oferta Promocional por Tempo Limitado</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Sua saúde e energia valem muito mais do que isso
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            Comece hoje mesmo a reduzir os sintomas desconfortáveis e viva de forma mais plena e confiante. Sem riscos.
          </p>
        </div>

        {/* Pricing Box */}
        <div className="mx-auto max-w-md bg-white text-slate-900 rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 flex flex-col justify-between relative">
          
          {/* Top highlight */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-t-3xl" />

          <div className="text-center space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Acesso Completo e Vitalício</span>
            <h3 className="text-xl font-bold text-slate-800">Método Vida Plena</h3>
            <p className="text-xs text-slate-500 font-light max-w-xs mx-auto">
              Inclui Guia Principal + 3 materiais de apoio + 3 Bônus Gratuitos
            </p>
          </div>

          {/* Pricing area */}
          <div className="my-8 text-center space-y-2">
            <span className="text-sm text-slate-400 block">De <span className="line-through">R$ 297,00</span> por apenas</span>
            
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-lg font-bold text-green-600">12x de</span>
              <span className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">R$ 9,68</span>
            </div>
            
            <span className="text-xs text-slate-400 block">ou R$ 97,00 à vista no Pix ou Boleto</span>
          </div>

          {/* Bullet Benefits */}
          <div className="space-y-3.5 mb-8 border-t border-b border-slate-100 py-6">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>Acesso imediato no seu e-mail</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>Garantia incondicional de 7 dias</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>Pagamento único (sem mensalidades)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>Suporte exclusivo via WhatsApp</span>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <button
              onClick={onBuyClick}
              className="w-full py-4 px-6 bg-green-600 hover:bg-green-700 text-white font-bold text-center rounded-2xl shadow-lg shadow-green-600/10 hover:shadow-xl transition-all cursor-pointer text-base transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Comprar Agora • Acesso Seguro
            </button>
            
            {/* Safe Badges icons */}
            <div className="flex items-center justify-center gap-4 text-slate-400 text-[10px]">
              <div className="flex items-center gap-1">
                <Shield className="h-3.5 w-3.5 text-green-600" />
                <span>Dados Protegidos</span>
              </div>
              <div className="flex items-center gap-1">
                <CreditCard className="h-3.5 w-3.5 text-blue-500" />
                <span>Pix & Cartões</span>
              </div>
              <div className="flex items-center gap-1">
                <Landmark className="h-3.5 w-3.5 text-teal-600" />
                <span>Liberado na Hora</span>
              </div>
            </div>
          </div>

        </div>

        {/* Urgency message */}
        <p className="text-center text-xs text-slate-400 font-light mt-8">
          Aviso: O preço promocional de R$ 97,00 está ativo apenas para a turma de julho de 2026. <br />
          Ao fechar esta página, não podemos garantir a manutenção do desconto e a inclusão dos bônus extras.
        </p>

      </div>
    </section>
  );
}
