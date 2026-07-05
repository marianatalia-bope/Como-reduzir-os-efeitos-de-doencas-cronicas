import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, CreditCard, QrCode, Shield, Copy, Check, Sparkles } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  productPrice: number;
}

export default function CheckoutModal({ isOpen, onClose, productPrice }: CheckoutModalProps) {
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [copiedPix, setCopiedPix] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Pix timer
  const [timer, setTimer] = useState(900); // 15 mins

  useEffect(() => {
    if (isOpen) {
      setStep('info');
      setTimer(900);
    }
  }, [isOpen]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'payment' && paymentMethod === 'pix' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, paymentMethod, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('success');
    }, 2000);
  };

  const handleCopyPix = () => {
    const pixKey = "00020126360014br.gov.bcb.pix011400000000000000520400005303986540597.005802BR5915MetodoVidaPlena6009SaoPaulo62070503***63041A2D";
    navigator.clipboard.writeText(pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        {/* Backdrop clickable */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl z-10 border border-slate-100"
        >
          {/* Header */}
          <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <h3 className="font-semibold text-slate-800 text-sm md:text-base">Ambiente de Compra Seguro</h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[85vh]">
            {/* Step 1: Info */}
            {step === 'info' && (
              <form onSubmit={handleInfoSubmit} className="space-y-4">
                <div className="text-center mb-6">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Oferta Exclusiva: R$ 97,00
                  </span>
                  <h4 className="text-xl font-bold text-slate-800 mt-2">Dados do Comprador</h4>
                  <p className="text-sm text-slate-500 mt-1">Preencha seus dados para receber o material e o link de acesso.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nome Completo</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Maria Oliveira Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-800 font-normal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Seu Melhor E-mail</label>
                    <input
                      type="email"
                      required
                      placeholder="Ex: maria@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-800 font-normal"
                    />
                    <span className="text-[11px] text-slate-400 mt-1 block">O acesso digital será enviado imediatamente para este e-mail.</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp / Telefone</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: (11) 99999-9999"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-800 font-normal"
                    />
                    <span className="text-[11px] text-slate-400 mt-1 block">Receba também alertas de atualização e bônus pelo WhatsApp.</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Ir para o Pagamento
                </button>

                <div className="flex items-center justify-center gap-4 pt-4 border-t border-slate-100 text-slate-400">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span>Dados 100% seguros</span>
                  </div>
                </div>
              </form>
            )}

            {/* Step 2: Payment */}
            {step === 'payment' && (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <h4 className="text-lg font-bold text-slate-800">Selecione o Método de Pagamento</h4>
                  <p className="text-sm text-slate-500">Adquirindo o <strong>Método Vida Plena</strong> por apenas R$ 97,00</p>
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                      paymentMethod === 'pix'
                        ? 'bg-white text-slate-800 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <QrCode className="h-4 w-4" />
                    Pix (Acesso Imediato)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-white text-slate-800 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    Cartão de Crédito
                  </button>
                </div>

                {/* Method Details */}
                {paymentMethod === 'pix' ? (
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      {/* Placeholder QR Code */}
                      <div className="relative p-2 bg-white rounded-xl border border-slate-200 shadow-sm">
                        <img
                          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=00020126360014br.gov.bcb.pix011400000000000000520400005303986540597.005802BR5915MetodoVidaPlena6009SaoPaulo62070503***63041A2D"
                          alt="Pix QR Code"
                          className="h-32 w-32 md:h-36 md:w-36"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-green-500/5 rounded-xl pointer-events-none" />
                      </div>

                      <div className="mt-3 text-center">
                        <span className="text-xs text-slate-400 block">Tempo restante para pagar</span>
                        <span className="text-base font-mono font-bold text-green-600 mt-0.5 block">{formatTime(timer)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-slate-500 text-center">
                        Copie a chave Pix abaixo e pague no app do seu banco preferido:
                      </p>
                      <div className="flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                        <input
                          type="text"
                          readOnly
                          value="00020126360014br.gov.bcb.pix0114..."
                          className="flex-1 bg-transparent border-none text-xs font-mono text-slate-600 select-all outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleCopyPix}
                          className="px-3 py-1.5 bg-white border border-slate-200 text-xs font-semibold rounded-lg text-slate-700 hover:bg-slate-50 flex items-center gap-1 transition-colors"
                        >
                          {copiedPix ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiedPix ? 'Copiado!' : 'Copiar'}
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={processing}
                      onClick={handlePaymentSubmit}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {processing ? (
                        <>
                          <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processando Pagamento...
                        </>
                      ) : (
                        'Confirmar Pagamento Pix (Simulado)'
                      )}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePaymentSubmit} className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Número do Cartão</label>
                      <input
                        type="text"
                        required
                        placeholder="0000 0000 0000 0000"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 font-normal"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Nome Impresso no Cartão</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: MARIA O SILVA"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 font-normal"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">Validade (MM/AA)</label>
                        <input
                          type="text"
                          required
                          placeholder="12/31"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value.substring(0, 5))}
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 font-normal"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">CVV (Código)</label>
                        <input
                          type="password"
                          required
                          placeholder="***"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 font-normal"
                        />
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between text-xs mt-2">
                      <span className="text-slate-500">Parcelamento:</span>
                      <span className="font-semibold text-slate-800">12x de R$ 9,68 (ou R$ 97,00 à vista)</span>
                    </div>

                    <button
                      type="submit"
                      disabled={processing}
                      className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {processing ? (
                        <>
                          <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processando Pagamento...
                        </>
                      ) : (
                        'Finalizar Compra Segura'
                      )}
                    </button>
                  </form>
                )}

                <button
                  type="button"
                  onClick={() => setStep('info')}
                  className="w-full py-2 text-xs text-slate-500 hover:text-slate-800 transition-colors text-center block"
                >
                  ← Voltar para dados do comprador
                </button>
              </div>
            )}

            {/* Step 3: Success */}
            {step === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-4"
              >
                <div className="inline-flex items-center justify-center p-3 bg-green-100 text-green-600 rounded-full mb-2">
                  <CheckCircle className="h-12 w-12" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-slate-800">Compra Aprovada! 🎉</h4>
                  <p className="text-sm text-green-600 font-semibold flex items-center justify-center gap-1">
                    <Sparkles className="h-4 w-4" /> Bem-vindo(a) ao Método Vida Plena
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-left space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Parabéns, <strong className="text-slate-800">{name || 'Comprador'}</strong>! Seu pagamento foi confirmado com sucesso. O seu link de acesso exclusivo e materiais digitais já foram despachados para o seu endereço:
                  </p>
                  <p className="text-sm font-mono text-center font-bold text-slate-800 py-1.5 px-3 bg-white border border-slate-200 rounded-lg">
                    {email || 'seu-email@exemplo.com'}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed text-center">
                    Além disso, um guia de boas-vindas foi enviado para o seu WhatsApp cadastrado <strong className="text-slate-700">{phone || 'no formulário'}</strong>.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href="https://picsum.photos/seed/download/800/600"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Acessar Meu Material Agora
                  </a>
                  <button
                    onClick={onClose}
                    className="w-full text-xs text-slate-400 hover:text-slate-600 transition-colors py-2"
                  >
                    Fechar janela de compra
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
