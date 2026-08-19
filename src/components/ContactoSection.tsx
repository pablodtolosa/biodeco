import React, { useState } from 'react';
import { Mail, MessageCircle, Send, MapPin, Phone, CheckCircle2 } from 'lucide-react';

export const ContactoSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="w-full bg-[#f0f3ff] py-16 lg:py-24 border-b border-[#c3c6d1]/30">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[12px] font-bold text-[#30568b] tracking-widest uppercase mb-3">
            Atención Personalizada
          </span>
          <h2 className="text-[32px] sm:text-[42px] font-serif-custom text-[#151c27] font-medium leading-tight max-w-2xl">
            Contacto & Consultas Directas
          </h2>
          <p className="text-[16px] text-[#43474f] max-w-xl mt-3">
            ¿Tienes dudas sobre las inscripciones o deseas agendar una consulta privada de Biodecodificación? Escríbenos directamente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(22,43,77,0.05)] border border-[#e2e8f8] space-y-6">
            
            <div>
              <h3 className="text-[22px] font-serif-custom font-bold text-[#151c27]">
                Instituto Patricia Kowalczuk
              </h3>
              <p className="text-[14px] text-[#43474f] mt-1">
                Sanación profunda y educación médica rigurosa para tu transformación.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#c3c6d1]/20 text-[14px] text-[#151c27]">
              
              <a
                href="mailto:patriciakowalczuk.bio.fcf@gmail.com"
                className="flex items-center gap-3.5 p-3.5 bg-[#f9f9ff] rounded-2xl border border-[#c3c6d1]/30 hover:border-[#30568b] transition-colors"
              >
                <div className="p-2.5 bg-[#30568b] text-white rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#43474f] uppercase block">Correo Oficial</span>
                  <span className="font-semibold text-[#30568b] break-all">
                    patriciakowalczuk.bio.fcf@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/5493516207184?text=Hola%20Patricia%20Kowalczuk,%20quisiera%20recibir%20informaci%C3%B3n%20sobre%20la%20Formaci%C3%B3n%20en%20Biodecodificaci%C3%B3n."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 bg-[#f9f9ff] rounded-2xl border border-[#c3c6d1]/30 hover:border-[#30568b] transition-colors"
              >
                <div className="p-2.5 bg-emerald-600 text-white rounded-xl">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#43474f] uppercase block">WhatsApp Directo</span>
                  <span className="font-semibold text-emerald-700">
                    +54 9 11 (Atención Inmediata)
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 bg-[#f9f9ff] rounded-2xl border border-[#c3c6d1]/30">
                <div className="p-2.5 bg-[#30568b] text-white rounded-xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#43474f] uppercase block">Modalidad</span>
                  <span className="font-semibold text-[#151c27]">
                    Clases Zoom en Vivo & Aula Virtual Global
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(22,43,77,0.05)] border border-[#e2e8f8]">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#30568b] mx-auto" />
                <h3 className="text-[24px] font-serif-custom font-bold text-[#151c27]">
                  ¡Mensaje Enviado con Éxito!
                </h3>
                <p className="text-[14px] text-[#43474f] max-w-md mx-auto">
                  Muchas gracias por tu consulta, {formData.name}. Nuestro equipo te responderá a <strong className="text-[#151c27]">{formData.email}</strong> en las próximas horas.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#30568b] text-white text-[12px] font-bold uppercase tracking-wider rounded-full hover:bg-[#4a6fa5]"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-[20px] font-serif-custom font-bold text-[#151c27] mb-2">
                  Formulario de Consulta
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-bold text-[#43474f] block mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3.5 bg-[#f9f9ff] rounded-xl border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                    />
                  </div>

                  <div>
                    <label className="text-[12px] font-bold text-[#43474f] block mb-1">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3.5 bg-[#f9f9ff] rounded-xl border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[12px] font-bold text-[#43474f] block mb-1">Teléfono / WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="+54 9 11..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3.5 bg-[#f9f9ff] rounded-xl border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                  />
                </div>

                <div>
                  <label className="text-[12px] font-bold text-[#43474f] block mb-1">Tu Consulta o Inquietud *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Escribe tu mensaje o pregunta aquí..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 bg-[#f9f9ff] rounded-xl border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#30568b] text-white text-[13px] font-bold uppercase tracking-widest rounded-full hover:bg-[#4a6fa5] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Consulta</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
