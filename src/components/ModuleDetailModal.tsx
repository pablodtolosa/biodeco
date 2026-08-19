import React, { useState } from 'react';
import { X, Clock, CheckCircle2, BookOpen, FileText, ArrowRight, Award } from 'lucide-react';
import { ALL_MODULES } from '../data/courseData';
import { ModuleData } from '../types';

interface ModuleDetailModalProps {
  isOpen: boolean;
  selectedModule: ModuleData | null;
  onClose: () => void;
  onGoToRegistration: () => void;
}

export const ModuleDetailModal: React.FC<ModuleDetailModalProps> = ({
  isOpen,
  selectedModule,
  onClose,
  onGoToRegistration
}) => {
  if (!isOpen) return null;

  const [activeModuleId, setActiveModuleId] = useState<string>(
    selectedModule ? selectedModule.id : ALL_MODULES[0].id
  );

  const currentModule = ALL_MODULES.find(m => m.id === activeModuleId) || ALL_MODULES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e2e8f8] max-h-[90vh] flex flex-col my-auto">
        
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-[#30568b] text-white flex items-center justify-between relative">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#edf1ff]/80">
              Plan Curricular Completo (10 Módulos)
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-serif-custom font-medium text-white leading-tight mt-1">
              Módulo {currentModule.number}: {currentModule.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Module Tab Selector Bar */}
        <div className="bg-[#f0f3ff] px-4 py-3 border-b border-[#c3c6d1]/30 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {ALL_MODULES.map((mod) => {
            const isActive = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                className={`px-4 py-2 rounded-full text-[12px] font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#30568b] text-white shadow-md'
                    : 'bg-white text-[#43474f] hover:bg-[#e2e8f8] hover:text-[#30568b]'
                }`}
              >
                Mód {mod.number}
              </button>
            );
          })}
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          
          {/* Subtitle & Hours */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[#f9f9ff] rounded-2xl border border-[#e2e8f8]">
            <div>
              <p className="text-[16px] font-medium text-[#151c27]">
                {currentModule.subtitle}
              </p>
              <p className="text-[14px] text-[#43474f] mt-1">
                {currentModule.description}
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-[#c3c6d1]/40 text-[#30568b] font-bold text-[13px]">
              <Clock className="w-4 h-4" />
              <span>{currentModule.durationHours} Horas Lectivas</span>
            </div>
          </div>

          {/* Laws if applicable */}
          {currentModule.biologicalLaws && currentModule.biologicalLaws.length > 0 && (
            <div>
              <h4 className="text-[14px] font-bold uppercase tracking-wider text-[#30568b] mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" /> Leyes Biológicas del Dr. Hamer Abordadas
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentModule.biologicalLaws.map((law, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 bg-[#e7eefe] text-[#30568b] text-[12px] font-semibold rounded-full border border-[#30568b]/20"
                  >
                    {law}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Topics Syllabus List */}
          <div>
            <h4 className="text-[14px] font-bold uppercase tracking-wider text-[#30568b] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Contenidos y Unidades Temáticas
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {currentModule.topics.map((topic, index) => (
                <div
                  key={index}
                  className="p-3.5 bg-white rounded-xl border border-[#c3c6d1]/20 flex items-start gap-3 hover:border-[#30568b]/40 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#30568b] shrink-0 mt-0.5" />
                  <span className="text-[14px] text-[#151c27] font-medium leading-relaxed">
                    {topic}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaway Banner */}
          <div className="p-5 bg-[#30568b]/5 rounded-2xl border border-[#30568b]/20">
            <h5 className="text-[12px] font-bold uppercase tracking-wider text-[#30568b] mb-1">
              Competencia Terapéutica Adquirida
            </h5>
            <p className="text-[14px] text-[#151c27] italic font-serif-custom">
              "{currentModule.keyTakeaway}"
            </p>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 sm:px-8 bg-[#f0f3ff] border-t border-[#c3c6d1]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[13px] text-[#43474f] font-medium">
            Módulo {currentModule.number} de 10 — Incluido en la Formación Oficial
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#c3c6d1] text-[#43474f] text-[13px] font-bold uppercase hover:bg-white transition-colors flex-1 sm:flex-initial text-center"
            >
              Cerrar
            </button>
            <button
              onClick={() => {
                onClose();
                onGoToRegistration();
              }}
              className="px-6 py-2.5 rounded-full bg-[#30568b] text-white text-[13px] font-bold uppercase tracking-wider hover:bg-[#4a6fa5] transition-all shadow-md flex-1 sm:flex-initial text-center flex items-center justify-center gap-2"
            >
              <span>Reservar Vacante</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
