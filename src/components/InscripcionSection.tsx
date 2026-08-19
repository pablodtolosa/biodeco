import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, CreditCard, Send, Lock, Gift, Sparkles, Award } from 'lucide-react';
import { INTAKE_COHORTS } from '../data/courseData';
import { RegistrationFormData } from '../types';

interface InscripcionSectionProps {
  preselectedCohortId?: string;
}

export const InscripcionSection: React.FC<InscripcionSectionProps> = ({ preselectedCohortId }) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    email: '',
    phone: '',
    country: 'Argentina',
    profession: '',
    tier: 'completa',
    selectedCohortId: preselectedCohortId || INTAKE_COHORTS[0].id,
    paymentMethod: 'mercadopago',
    discountCode: '',
    notes: ''
  });

  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [discountError, setDiscountError] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Price calculations
  let basePriceUSD = 450;
  let basePriceARS = 420000;

  if (formData.tier === 'individual') {
    basePriceUSD = 55;
    basePriceARS = 50000;
  } else if (formData.tier === 'consulta') {
    basePriceUSD = 90;
    basePriceARS = 85000;
  }

  // Payment method discount (-15% for bank transfer)
  let methodDiscountPercent = formData.paymentMethod === 'transferencia' ? 15 : 0;
  let totalDiscountPercent = Math.min(methodDiscountPercent + appliedDiscount, 30);

  let finalPriceUSD = Math.round(basePriceUSD * (1 - totalDiscountPercent / 100));
  let finalPriceARS = Math.round(basePriceARS * (1 - totalDiscountPercent / 100));

  const handleApplyVoucher = () => {
    const code = formData.discountCode.trim().toUpperCase();
    if (code === 'PATRICIA10' || code === 'BIODECO10') {
      setAppliedDiscount(10);
      setDiscountError('');
    } else if (code === 'MEDICINA15') {
      setAppliedDiscount(15);
      setDiscountError('');
    } else {
      setDiscountError('Código no válido. Prueba con "PATRICIA10"');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Por favor completa todos los campos requeridos (*)');
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <section id="inscripcion" className="w-full bg-[#f0f3ff] py-16 lg:py-24 border-b border-[#c3c6d1]/30">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full text-[#30568b] font-bold text-[12px] uppercase tracking-widest shadow-sm mb-3 border border-[#30568b]/15">
            <ShieldCheck className="w-4 h-4 text-[#30568b]" />
            <span>Inscripción Segura</span>
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-serif-custom text-[#151c27] font-medium leading-tight max-w-2xl">
            Formulario Oficial de Inscripción
          </h2>
          <p className="text-[16px] text-[#43474f] max-w-xl mt-3">
            Asegura tu lugar en la próxima cohorte. Completa tus datos a continuación para recibir tu comprobante y claves de acceso al Aula Virtual.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="bg-white rounded-3xl shadow-[0_15px_50px_rgba(22,43,77,0.08)] border border-[#e2e8f8] overflow-hidden">
          
          <form onSubmit={handleSubmit} className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 7 Columns: Form Input Fields */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Step 1: Select Tier */}
              <div>
                <label className="text-[13px] font-bold uppercase tracking-wider text-[#30568b] block mb-3">
                  1. Selecciona la Modalidad / Programa *
                </label>
                <div className="grid grid-cols-1 gap-3">
                  
                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    formData.tier === 'completa'
                      ? 'bg-[#f0f3ff] border-[#30568b] shadow-sm'
                      : 'bg-[#f9f9ff] border-[#c3c6d1]/40 hover:border-[#30568b]/40'
                  }`}>
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="tier"
                        checked={formData.tier === 'completa'}
                        onChange={() => setFormData({ ...formData, tier: 'completa' })}
                        className="mt-1 accent-[#30568b]"
                      />
                      <div>
                        <span className="font-bold text-[#151c27] text-[15px] block">
                          Formación Completa (10 Módulos + Certificación)
                        </span>
                        <span className="text-[13px] text-[#43474f]">
                          Programa profesional integral, 200hs, diplomado y supervisión.
                        </span>
                      </div>
                    </div>
                    <span className="font-serif-custom font-bold text-[#30568b] text-[16px] whitespace-nowrap">
                      $450 USD
                    </span>
                  </label>

                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    formData.tier === 'individual'
                      ? 'bg-[#f0f3ff] border-[#30568b] shadow-sm'
                      : 'bg-[#f9f9ff] border-[#c3c6d1]/40 hover:border-[#30568b]/40'
                  }`}>
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="tier"
                        checked={formData.tier === 'individual'}
                        onChange={() => setFormData({ ...formData, tier: 'individual' })}
                        className="mt-1 accent-[#30568b]"
                      />
                      <div>
                        <span className="font-bold text-[#151c27] text-[15px] block">
                          Módulo Suelto / Individual
                        </span>
                        <span className="text-[13px] text-[#43474f]">
                          Cursada intensiva de un módulo específico a elección.
                        </span>
                      </div>
                    </div>
                    <span className="font-serif-custom font-bold text-[#30568b] text-[16px] whitespace-nowrap">
                      $55 USD
                    </span>
                  </label>

                  <label className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                    formData.tier === 'consulta'
                      ? 'bg-[#f0f3ff] border-[#30568b] shadow-sm'
                      : 'bg-[#f9f9ff] border-[#c3c6d1]/40 hover:border-[#30568b]/40'
                  }`}>
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="tier"
                        checked={formData.tier === 'consulta'}
                        onChange={() => setFormData({ ...formData, tier: 'consulta' })}
                        className="mt-1 accent-[#30568b]"
                      />
                      <div>
                        <span className="font-bold text-[#151c27] text-[15px] block">
                          Consulta Terapéutica Privada (1 a 1)
                        </span>
                        <span className="text-[13px] text-[#43474f]">
                          Sesión clínica individual de Biodecodificación con Patricia Kowalczuk.
                        </span>
                      </div>
                    </div>
                    <span className="font-serif-custom font-bold text-[#30568b] text-[16px] whitespace-nowrap">
                      $90 USD
                    </span>
                  </label>

                </div>
              </div>

              {/* Step 2: Cohort Selection */}
              <div>
                <label className="text-[13px] font-bold uppercase tracking-wider text-[#30568b] block mb-2">
                  2. Selecciona la Cohorte de Inicio
                </label>
                <select
                  value={formData.selectedCohortId}
                  onChange={(e) => setFormData({ ...formData, selectedCohortId: e.target.value })}
                  className="w-full p-4 rounded-2xl bg-[#f9f9ff] border border-[#c3c6d1]/40 text-[#151c27] font-semibold text-[14px] outline-none focus:border-[#30568b]"
                >
                  {INTAKE_COHORTS.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.startDate}
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 3: Personal Details */}
              <div className="space-y-4 pt-2">
                <label className="text-[13px] font-bold uppercase tracking-wider text-[#30568b] block mb-1">
                  3. Datos del Estudiante
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-bold text-[#43474f] block mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Sofía Martinez"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-[#f9f9ff] border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                    />
                  </div>

                  <div>
                    <label className="text-[12px] font-bold text-[#43474f] block mb-1">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      placeholder="ejemplo@correo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-[#f9f9ff] border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                    />
                  </div>

                  <div>
                    <label className="text-[12px] font-bold text-[#43474f] block mb-1">Teléfono / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+54 9 11 1234-5678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-[#f9f9ff] border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                    />
                  </div>

                  <div>
                    <label className="text-[12px] font-bold text-[#43474f] block mb-1">País de Residencia</label>
                    <input
                      type="text"
                      placeholder="Argentina, Uruguay, Chile, España..."
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-[#f9f9ff] border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[12px] font-bold text-[#43474f] block mb-1">Profesión u Ocupación (Opcional)</label>
                  <input
                    type="text"
                    placeholder="Médico, Psicólogo, Terapeuta Holístico, Docente, Estudiante..."
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    className="w-full p-3.5 rounded-xl bg-[#f9f9ff] border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                  />
                </div>
              </div>

              {/* Step 4: Payment Method */}
              <div>
                <label className="text-[13px] font-bold uppercase tracking-wider text-[#30568b] block mb-2">
                  4. Medio de Pago
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'mercadopago' })}
                    className={`p-3.5 rounded-2xl border text-[13px] font-bold text-center transition-all ${
                      formData.paymentMethod === 'mercadopago'
                        ? 'bg-[#30568b] text-white border-[#30568b]'
                        : 'bg-[#f9f9ff] text-[#43474f] border-[#c3c6d1]/40'
                    }`}
                  >
                    MercadoPago
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'tarjeta' })}
                    className={`p-3.5 rounded-2xl border text-[13px] font-bold text-center transition-all ${
                      formData.paymentMethod === 'tarjeta'
                        ? 'bg-[#30568b] text-white border-[#30568b]'
                        : 'bg-[#f9f9ff] text-[#43474f] border-[#c3c6d1]/40'
                    }`}
                  >
                    Tarjeta Crédito
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'transferencia' })}
                    className={`p-3.5 rounded-2xl border text-[13px] font-bold text-center transition-all relative ${
                      formData.paymentMethod === 'transferencia'
                        ? 'bg-[#30568b] text-white border-[#30568b]'
                        : 'bg-[#f9f9ff] text-[#43474f] border-[#c3c6d1]/40'
                    }`}
                  >
                    Transferencia (-15%)
                  </button>
                </div>
              </div>

            </div>

            {/* Right 5 Columns: Summary & Checkout Box */}
            <div className="lg:col-span-5 bg-[#f9f9ff] p-6 sm:p-8 rounded-3xl border border-[#e2e8f8] flex flex-col justify-between">
              
              <div>
                <h3 className="text-[20px] font-serif-custom font-bold text-[#151c27] mb-4 pb-3 border-b border-[#c3c6d1]/20">
                  Resumen de la Orden
                </h3>

                <div className="space-y-3 text-[14px] text-[#43474f]">
                  <div className="flex justify-between">
                    <span>Inscripción Base:</span>
                    <span className="font-semibold text-[#151c27]">${basePriceUSD} USD</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Valor en Pesos (ARS):</span>
                    <span className="font-semibold text-[#151c27]">${basePriceARS.toLocaleString()} ARS</span>
                  </div>

                  {formData.paymentMethod === 'transferencia' && (
                    <div className="flex justify-between text-[#30568b] font-semibold">
                      <span>Descuento Transferencia (-15%):</span>
                      <span>-${Math.round(basePriceUSD * 0.15)} USD</span>
                    </div>
                  )}

                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-[#30568b] font-semibold">
                      <span>Cupón de Descuento (-{appliedDiscount}%):</span>
                      <span>-${Math.round(basePriceUSD * (appliedDiscount / 100))} USD</span>
                    </div>
                  )}
                </div>

                {/* Coupon Code Input */}
                <div className="mt-6 pt-4 border-t border-[#c3c6d1]/20">
                  <label className="text-[12px] font-bold uppercase text-[#43474f] block mb-1">
                    ¿Tienes un cupón promocional?
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ej: PATRICIA10"
                      value={formData.discountCode}
                      onChange={(e) => setFormData({ ...formData, discountCode: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl bg-white border border-[#c3c6d1]/40 text-[13px] outline-none focus:border-[#30568b] uppercase flex-1"
                    />
                    <button
                      type="button"
                      onClick={handleApplyVoucher}
                      className="px-4 py-2.5 bg-[#e7eefe] text-[#30568b] text-[12px] font-bold uppercase rounded-xl hover:bg-[#30568b] hover:text-white transition-colors"
                    >
                      Aplicar
                    </button>
                  </div>
                  {discountError && (
                    <span className="text-[11px] text-red-600 block mt-1">{discountError}</span>
                  )}
                  {appliedDiscount > 0 && (
                    <span className="text-[11px] text-[#30568b] font-bold block mt-1">
                      ¡Cupón aplicado correctamente! (-{appliedDiscount}%)
                    </span>
                  )}
                </div>

                {/* Total Display */}
                <div className="mt-6 p-5 bg-white rounded-2xl border border-[#30568b]/20 text-center">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-[#43474f] block">
                    Total Final a Abonar
                  </span>
                  <div className="text-[36px] font-serif-custom font-bold text-[#30568b] my-1">
                    ${finalPriceUSD} USD
                  </div>
                  <span className="text-[14px] text-[#43474f] font-semibold block">
                    o ${finalPriceARS.toLocaleString()} ARS
                  </span>
                </div>
              </div>

              {/* Submit CTA Button */}
              <div className="mt-8 space-y-3">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#30568b] text-white font-bold text-[14px] uppercase tracking-widest rounded-full hover:bg-[#4a6fa5] transition-all shadow-lg shadow-[#30568b]/20 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Confirmar e Inscribirme</span>
                </button>

                <p className="text-[11px] text-[#43474f] text-center leading-normal">
                  Transacción 100% encriptada. Recibirás confirmación inmediata por e-mail y WhatsApp.
                </p>
              </div>

            </div>

          </form>

        </div>

      </div>

      {/* Confirmation Modal upon Submit */}
      {isSubmitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl border border-[#e2e8f8] text-center space-y-5">
            <div className="w-16 h-16 bg-[#30568b] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-[28px] font-serif-custom font-medium text-[#151c27]">
              ¡Inscripción Recibida!
            </h3>

            <p className="text-[15px] text-[#43474f]">
              Gracias, <strong className="text-[#151c27]">{formData.fullName}</strong>. Tu reserva para el programa de Biodecodificación ha sido registrada con éxito.
            </p>

            <div className="p-4 bg-[#f0f3ff] rounded-2xl text-left text-[13px] text-[#43474f] space-y-1.5 border border-[#30568b]/15">
              <div><strong>Nº de Reserva:</strong> #PK-{Math.floor(100000 + Math.random() * 900000)}</div>
              <div><strong>Programa:</strong> Formación en Biodecodificación</div>
              <div><strong>Monto Aprobado:</strong> ${finalPriceUSD} USD (${finalPriceARS.toLocaleString()} ARS)</div>
              <div><strong>E-mail de Notificación:</strong> {formData.email}</div>
            </div>

            <p className="text-[13px] text-[#43474f]">
              Te hemos enviado las instrucciones de pago e ingreso al Aula Virtual a tu correo. Patricia Kowalczuk y el equipo te dan la bienvenida.
            </p>

            <button
              onClick={() => setIsSubmitted(false)}
              className="w-full py-3.5 bg-[#30568b] text-white font-bold text-[13px] uppercase tracking-widest rounded-full hover:bg-[#4a6fa5] transition-colors"
            >
              Volver al Sitio Principal
            </button>
          </div>
        </div>
      )}

    </section>
  );
};
