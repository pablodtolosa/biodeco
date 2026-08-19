import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, CheckCircle, Sparkles } from 'lucide-react';
import { ALL_MODULES } from '../data/courseData';
import { ModuleData } from '../types';

interface ProgramSectionProps {
  onOpenAllModules: () => void;
  onSelectModule: (module: ModuleData) => void;
}

export const ProgramSection: React.FC<ProgramSectionProps> = ({
  onOpenAllModules,
  onSelectModule
}) => {
  // Show first 4 primary modules on landing page like in the prompt design
  const featuredModules = ALL_MODULES.slice(0, 4);

  return (
    <section id="programa" className="w-full bg-[#f9f9ff] py-16 lg:py-24 border-t border-[#c3c6d1]/20">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <span className="text-[12px] font-bold text-[#30568b] tracking-widest uppercase mb-3">
            Estructura Curricular
          </span>
          <h2 className="text-[32px] sm:text-[40px] font-serif-custom text-[#151c27] max-w-2xl font-medium leading-tight">
            Programa Académico Detallado
          </h2>
          <p className="text-[16px] text-[#43474f] max-w-xl mt-3">
            Un recorrido de 10 módulos teórico-prácticos diseñados pedagógicamente para dominar la Biodecodificación y la Nueva Medicina Germánica.
          </p>
        </div>

        {/* 4 Featured Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredModules.map((mod) => (
            <div
              key={mod.id}
              onClick={() => onSelectModule(mod)}
              className="group cursor-pointer p-8 bg-white rounded-3xl shadow-[0_10px_40px_rgba(22,43,77,0.03)] hover:shadow-[0_20px_60px_rgba(48,86,139,0.12)] border border-[#e2e8f8]/60 hover:border-[#30568b]/40 transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#30568b]/5 rounded-bl-[100px] transition-transform group-hover:scale-125 duration-500" />
              
              {/* Module Number Overlay */}
              <div className="text-[64px] font-bold font-serif-custom text-[#30568b]/15 absolute -bottom-4 right-6 group-hover:text-[#30568b]/25 transition-colors">
                {mod.number}
              </div>

              {/* Module Header */}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#f0f3ff] text-[#30568b] rounded-full">
                  Módulo {mod.number}
                </span>
                <span className="text-[12px] text-[#43474f] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#30568b]" /> {mod.durationHours} hs lectivas
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-[22px] sm:text-[24px] font-serif-custom text-[#151c27] font-medium mb-3 relative z-10 group-hover:text-[#30568b] transition-colors">
                {mod.title}
              </h3>
              
              <p className="text-[15px] text-[#43474f] leading-relaxed relative z-10 mb-4">
                {mod.subtitle}
              </p>

              {/* Action Link */}
              <div className="inline-flex items-center gap-2 text-[13px] font-bold text-[#30568b] relative z-10 group-hover:translate-x-1 transition-transform">
                <span>Explorar contenido del módulo</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* View All 10 Modules CTA */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            onClick={onOpenAllModules}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#30568b] text-white font-bold text-[13px] tracking-widest uppercase rounded-full hover:bg-[#4a6fa5] transition-all shadow-lg shadow-[#30568b]/20 hover:scale-105 active:scale-95 group"
          >
            <span>Ver los 10 módulos completos</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
          <span className="text-[12px] text-[#43474f]">
            Incluye tesina clínica, supervisión directa y diploma final.
          </span>
        </div>

      </div>
    </section>
  );
};
