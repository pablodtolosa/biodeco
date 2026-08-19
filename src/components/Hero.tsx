import React from 'react';
import { Search, ArrowRight, Brain, Sparkles, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onGoToRegistration: () => void;
  onGoToProgram: () => void;
  onOpenSymptomSearch: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onGoToRegistration,
  onGoToProgram,
  onOpenSymptomSearch
}) => {
  return (
    <section 
      id="inicio"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 lg:pb-24 overflow-hidden bg-[#ffffff]"
    >
      {/* Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[70%] bg-[#30568b]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[80%] bg-[#696f74]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 lg:px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Column Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:gap-7 order-2 lg:order-1 text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#f0f3ff] rounded-full w-fit border border-[#30568b]/15 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#30568b] animate-pulse" />
            <span className="text-[12px] font-bold text-[#30568b] tracking-widest uppercase font-sans-custom">
              Inscripciones Abiertas 2026
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-[42px] sm:text-[56px] lg:text-[68px] font-serif-custom leading-[1.08] text-[#151c27] tracking-tight">
            Terapeuta en{' '}
            <span className="text-[#30568b] italic font-serif-custom font-normal">
              Biodecodificación
            </span>{' '}
            y Nueva Medicina Germánica.
          </h1>

          {/* Description Subtitle */}
          <p className="text-[17px] sm:text-[18px] text-[#43474f] leading-relaxed max-w-xl font-sans-custom">
            Dirigido por Patricia Kowalczuk. Un espacio de sanación profunda y educación médica rigurosa para tu transformación personal. Descubre el origen emocional de los síntomas.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2">
            <button
              onClick={onGoToRegistration}
              className="inline-flex items-center justify-center px-8 py-4 bg-[#30568b] text-white text-[13px] font-bold uppercase tracking-widest rounded-full hover:bg-[#4a6fa5] transition-all shadow-lg shadow-[#30568b]/20 hover:scale-105 active:scale-95 duration-300"
            >
              Inscribirse Ahora
            </button>

            <button
              onClick={onGoToProgram}
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#c3c6d1] text-[#30568b] text-[13px] font-bold uppercase tracking-widest rounded-full hover:border-[#30568b] hover:bg-[#f0f3ff]/50 transition-all"
            >
              Ver Programa
            </button>

            <button
              onClick={onOpenSymptomSearch}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#e7eefe] text-[#30568b] text-[13px] font-bold uppercase tracking-wider rounded-full hover:bg-[#dce2f3] transition-all shadow-sm"
              title="Buscar origen biológico de un síntoma"
            >
              <Search className="w-4 h-4 text-[#30568b]" />
              <span>Buscador Síntomas</span>
            </button>
          </div>

          {/* Quick Info Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#c3c6d1]/20 mt-2">
            <div>
              <div className="text-[20px] font-bold font-serif-custom text-[#30568b]">10 Módulos</div>
              <div className="text-[12px] text-[#43474f]">Formación Completa</div>
            </div>
            <div>
              <div className="text-[20px] font-bold font-serif-custom text-[#30568b]">200+ Hs</div>
              <div className="text-[12px] text-[#43474f]">Teoría & Práctica</div>
            </div>
            <div>
              <div className="text-[20px] font-bold font-serif-custom text-[#30568b]">Certificado</div>
              <div className="text-[12px] text-[#43474f]">Aval Profesional</div>
            </div>
          </div>

        </div>

        {/* Right Column Portrait Visual */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center lg:justify-end relative">
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]">
            
            {/* Background Gradient Circle */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#30568b]/15 to-transparent rounded-full rotate-45 scale-110 animate-pulse" />
            
            {/* Main Portrait Image */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfLN7GzwKPbvREw1pj9G6SdOyVw8sbrxvSqgCZvBvTeS63ffs7qGDnu2jmuJH4pFNzs2fbrJ_xjZ1CW2gRhk7GwycbPtGVWUEEt0PMiKYa6FPjehIC4PPKywJh9zX5YCEccyHu13CEIZGA7af0sslXJ42qtjJ4LBOf0reAWOzJlmgVitSw-jwe9REyzdqWthQfh_b6iUAtlgN_Ckn0L46PsTGHsH54yt6EiYCVvRTMAqo85yK5_z3R8sv9UjBfzNL_Cw" 
              alt="Patricia Kowalczuk - Biodecodificación"
              className="relative w-full h-full object-cover rounded-full shadow-[0_20px_60px_rgba(48,86,139,0.18)] z-10 border-8 border-white"
            />

            {/* Floating Objective Card */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 z-20 bg-white p-5 sm:p-6 rounded-2xl shadow-[0_12px_45px_rgba(22,43,77,0.12)] backdrop-blur-sm max-w-[240px] border border-[#e2e8f8]">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 bg-[#f0f3ff] rounded-xl text-[#30568b]">
                  <Brain className="w-5 h-5" />
                </div>
                <div className="font-serif-custom text-[18px] font-bold text-[#151c27]">Objetivo</div>
              </div>
              <p className="text-[13px] text-[#43474f] font-normal leading-relaxed">
                Formar terapeutas íntegros, capaces de guiar procesos de autoconocimiento.
              </p>
            </div>

            {/* Floating Top Right Badge */}
            <div className="absolute top-4 -right-2 z-20 bg-white/95 px-4 py-2.5 rounded-full shadow-md border border-[#e2e8f8] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#30568b]" />
              <span className="text-[12px] font-semibold text-[#151c27]">Aval Internacional</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
