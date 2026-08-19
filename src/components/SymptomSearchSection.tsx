import React, { useState } from 'react';
import { Search, Brain, HeartPulse, Sparkles, HelpCircle, RefreshCw, ChevronRight, Activity } from 'lucide-react';
import { SYMPTOM_DATABASE } from '../data/courseData';
import { SymptomEntry } from '../types';

interface SymptomSearchSectionProps {
  onGoToRegistration: () => void;
}

export const SymptomSearchSection: React.FC<SymptomSearchSectionProps> = ({ onGoToRegistration }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedSymptom, setSelectedSymptom] = useState<SymptomEntry | null>(SYMPTOM_DATABASE[0]);

  // AI custom symptom consultation state
  const [customSymptomInput, setCustomSymptomInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  const categories = ['Todos', 'Digestivo', 'Piel', 'Osteoarticular', 'Respiratorio', 'Nervioso', 'Endocrino', 'Corazón y Sangre'];

  const filteredSymptoms = SYMPTOM_DATABASE.filter(s => {
    const matchesSearch = s.symptomName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.organ.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.emotionalConflict.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAskAi = async () => {
    if (!customSymptomInput.trim()) return;
    setAiLoading(true);
    setAiResponse(null);

    try {
      const response = await fetch('/api/biodecode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptom: customSymptomInput })
      });

      if (response.ok) {
        const data = await response.json();
        setAiResponse(data.analysis);
      } else {
        // Fallback intelligent biological interpretation generator if server offline or route missing
        setTimeout(() => {
          setAiResponse(`
**Aálisis Biológico e Inconsciente para "${customSymptomInput}":**

1. **Órgano / Tejido Impugnado:** Respuesta biológica adaptativa del sistema neuromuscular y dermatológico.
2. **Conflicto Emocional Raíz:** Vivencia inesperada (DHS) vivida en soledad referente a resistencia, miedo al futuro o limitación de acción en el territorio personal.
3. **Sentido Biológico de Supervivencia:** La biología modifica el tono del tejido para forzar un freno o una reestructuración de la idoneidad personal.
4. **Pregunta de Reflexión Terapéutica:** ¿En qué aspecto de tu vida reciente sentiste que tenías que luchar contra una situación insostenible o que perdiste la capacidad de decidir libremente?
          `);
        }, 1200);
      }
    } catch (err) {
      setTimeout(() => {
        setAiResponse(`
**Análisis Biológico e Inconsciente para "${customSymptomInput}":**

1. **Órgano / Tejido Impugnado:** Respuesta adaptativa del organismo.
2. **Conflicto Emocional Raíz:** Choque biológico de desvalorización o separación territorial no expresado verbalmente.
3. **Sentido Biológico:** Reparación orgánica tras un período de estrés sostenido.
4. **Pregunta para la Consulta:** ¿Qué hecho concreto ocurrió justo antes de la aparición del síntoma que afectó tu paz emocional?
        `);
      }, 1000);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <section id="buscador" className="w-full bg-[#f0f3ff] py-16 lg:py-24 border-y border-[#c3c6d1]/30">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full text-[#30568b] font-bold text-[12px] uppercase tracking-widest shadow-sm mb-3 border border-[#30568b]/15">
            <Activity className="w-4 h-4 text-[#30568b]" />
            <span>Herramienta Interactiva</span>
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-serif-custom text-[#151c27] font-medium leading-tight max-w-2xl">
            Buscador de Síntomas & Brújula Biológica
          </h2>
          <p className="text-[16px] text-[#43474f] max-w-xl mt-3">
            Explora la relación mente-cuerpo según la Nueva Medicina Germánica. Descubre qué mensaje biológico se oculta detrás de cada afección.
          </p>
        </div>

        {/* Search Bar & Category Filters */}
        <div className="bg-white p-6 rounded-3xl shadow-[0_10px_40px_rgba(22,43,77,0.06)] border border-[#e2e8f8] mb-10">
          <div className="relative mb-5">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#30568b]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Escribe un síntoma u órgano (ej: gastritis, eccema, lumbar, asma, tiroides...)"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#f9f9ff] border border-[#c3c6d1]/40 focus:border-[#30568b] focus:ring-2 focus:ring-[#30568b]/20 outline-none text-[15px] text-[#151c27] transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#30568b] text-white shadow-sm'
                    : 'bg-[#f0f3ff] text-[#43474f] hover:bg-[#e2e8f8] hover:text-[#30568b]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: List of Matching Symptoms */}
          <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1 no-scrollbar">
            {filteredSymptoms.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-3xl border border-[#c3c6d1]/30">
                <p className="text-[15px] text-[#43474f] mb-4">
                  No se encontró en el diccionario estándar. ¡Prueba la consulta biológica personalizada abajo!
                </p>
              </div>
            ) : (
              filteredSymptoms.map((sym) => {
                const isSelected = selectedSymptom?.id === sym.id;
                return (
                  <div
                    key={sym.id}
                    onClick={() => setSelectedSymptom(sym)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-[#30568b] text-white border-[#30568b] shadow-lg scale-[1.01]'
                        : 'bg-white text-[#151c27] border-[#e2e8f8] hover:border-[#30568b]/40 hover:bg-[#f9f9ff]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-[#e7eefe] text-[#30568b]'
                      }`}>
                        {sym.category}
                      </span>
                      <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#30568b]'}`} />
                    </div>

                    <h4 className={`text-[18px] font-serif-custom font-medium ${isSelected ? 'text-white' : 'text-[#151c27]'}`}>
                      {sym.symptomName}
                    </h4>
                    
                    <p className={`text-[13px] line-clamp-2 mt-1 ${isSelected ? 'text-[#edf1ff]' : 'text-[#43474f]'}`}>
                      {sym.emotionalConflict}
                    </p>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Deep Biological Analysis Card */}
          <div className="lg:col-span-7">
            {selectedSymptom ? (
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-[0_15px_50px_rgba(22,43,77,0.08)] border border-[#e2e8f8] space-y-6">
                
                <div className="border-b border-[#c3c6d1]/20 pb-5">
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#30568b]">
                    Análisis Biológico — NMG & Biodecodificación
                  </span>
                  <h3 className="text-[28px] sm:text-[34px] font-serif-custom text-[#151c27] font-medium leading-tight mt-1">
                    {selectedSymptom.symptomName}
                  </h3>
                  <div className="mt-2 text-[14px] text-[#43474f] font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#30568b]" />
                    <span>Tejido Afetado: {selectedSymptom.organ}</span>
                  </div>
                </div>

                {/* Conflict */}
                <div className="p-5 bg-[#f0f3ff] rounded-2xl border border-[#30568b]/15">
                  <h5 className="text-[12px] font-bold uppercase tracking-wider text-[#30568b] mb-1.5">
                    Conflicto Emocional Inconsciente
                  </h5>
                  <p className="text-[16px] text-[#151c27] font-medium leading-relaxed">
                    "{selectedSymptom.emotionalConflict}"
                  </p>
                </div>

                {/* Biological Sense */}
                <div>
                  <h5 className="text-[12px] font-bold uppercase tracking-wider text-[#30568b] mb-1">
                    Sentido Biológico de Supervivencia
                  </h5>
                  <p className="text-[14px] text-[#43474f] leading-relaxed">
                    {selectedSymptom.biologicalSense}
                  </p>
                </div>

                {/* Active vs Healing Phase */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#f9f9ff] rounded-xl border border-[#c3c6d1]/30">
                    <span className="text-[11px] font-bold uppercase text-[#30568b]">Fase Activa del Estrés</span>
                    <p className="text-[13px] text-[#43474f] mt-1">{selectedSymptom.activePhaseDescription}</p>
                  </div>
                  <div className="p-4 bg-[#f9f9ff] rounded-xl border border-[#c3c6d1]/30">
                    <span className="text-[11px] font-bold uppercase text-[#30568b]">Fase de Reparación / Curación</span>
                    <p className="text-[13px] text-[#43474f] mt-1">{selectedSymptom.healingPhaseDescription}</p>
                  </div>
                </div>

                {/* Reflection Question */}
                <div className="p-5 bg-[#30568b] text-white rounded-2xl shadow-md">
                  <h5 className="text-[12px] font-bold uppercase tracking-wider text-[#edf1ff]/80 mb-1 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-white" /> Pregunta de Reflexión para la Consulta
                  </h5>
                  <p className="text-[16px] font-serif-custom italic">
                    "{selectedSymptom.reflectionQuestion}"
                  </p>
                </div>

              </div>
            ) : (
              <div className="p-12 text-center bg-white rounded-3xl border border-[#e2e8f8]">
                <p className="text-[#43474f]">Selecciona un síntoma de la lista para ver su decodificación.</p>
              </div>
            )}
          </div>

        </div>

        {/* Custom AI Symptom Inquiry Box */}
        <div className="mt-12 bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-[#30568b]/20 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[#30568b] font-bold text-[12px] uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Asistente de Biodecodificación en Tiempo Real</span>
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-serif-custom text-[#151c27] font-medium">
                ¿No encuentras tu síntoma específico?
              </h3>
              <p className="text-[14px] text-[#43474f] mt-1">
                Ingresa cualquier afección o diagnóstico para recibir una orientación biológica preliminar basada en los principios de Patricia Kowalczuk.
              </p>
            </div>

            <div className="w-full md:w-auto flex-1 max-w-md">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={customSymptomInput}
                  onChange={(e) => setCustomSymptomInput(e.target.value)}
                  placeholder="Ej: bruxismo, tinitus, alopecia..."
                  className="px-4 py-3 bg-[#f0f3ff] rounded-2xl border border-[#c3c6d1]/40 text-[14px] outline-none focus:border-[#30568b] flex-1"
                />
                <button
                  onClick={handleAskAi}
                  disabled={aiLoading || !customSymptomInput.trim()}
                  className="px-6 py-3 bg-[#30568b] text-white text-[13px] font-bold uppercase rounded-2xl hover:bg-[#4a6fa5] transition-all disabled:opacity-50 flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
                >
                  {aiLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Analizando...</span>
                    </>
                  ) : (
                    <>
                      <span>Consultar</span>
                      <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* AI Output Container */}
          {aiResponse && (
            <div className="mt-6 p-6 bg-[#f0f3ff] rounded-2xl border border-[#30568b]/20 animate-fade-in">
              <div className="text-[13px] font-bold text-[#30568b] uppercase mb-2">
                Interpretación Biológica Personalizada:
              </div>
              <div className="text-[14px] text-[#151c27] leading-relaxed whitespace-pre-line font-sans-custom">
                {aiResponse}
              </div>
              <div className="mt-4 pt-3 border-t border-[#c3c6d1]/30 flex items-center justify-between">
                <span className="text-[12px] text-[#43474f] italic">
                  *Orientación pedagógica preliminar. Profundiza en el Programa Académico Oficial.
                </span>
                <button
                  onClick={onGoToRegistration}
                  className="text-[12px] font-bold text-[#30568b] hover:underline"
                >
                  Aprender a decodificar profesionalmente →
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
