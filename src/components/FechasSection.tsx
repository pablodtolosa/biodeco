import React from 'react';
import { Calendar, Clock, Video, Users, CheckCircle, ArrowRight, Shield } from 'lucide-react';
import { INTAKE_COHORTS } from '../data/courseData';
import { IntakeCohort } from '../types';

interface FechasSectionProps {
  onSelectCohort: (cohortId: string) => void;
}

export const FechasSection: React.FC<FechasSectionProps> = ({ onSelectCohort }) => {
  return (
    <section id="fechas" className="w-full bg-[#f9f9ff] py-16 lg:py-24 border-b border-[#c3c6d1]/20">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[12px] font-bold text-[#30568b] tracking-widest uppercase mb-3">
            Cronograma & Modalidades
          </span>
          <h2 className="text-[32px] sm:text-[42px] font-serif-custom text-[#151c27] font-medium leading-tight max-w-2xl">
            Próximas Fechas de Inicio
          </h2>
          <p className="text-[16px] text-[#43474f] max-w-xl mt-3">
            Grupos reducidos para garantizar un seguimiento personalizado durante cada módulo. Selecciona la modalidad que mejor se adapte a tu rutina.
          </p>
        </div>

        {/* Cohorts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INTAKE_COHORTS.map((cohort) => (
            <div
              key={cohort.id}
              className="bg-white rounded-3xl p-7 shadow-[0_10px_40px_rgba(22,43,77,0.04)] border border-[#e2e8f8] hover:border-[#30568b]/40 hover:shadow-[0_20px_50px_rgba(48,86,139,0.12)] transition-all flex flex-col justify-between relative group"
            >
              
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-5">
                <span className="px-3.5 py-1 bg-[#e7eefe] text-[#30568b] text-[11px] font-bold uppercase tracking-wider rounded-full">
                  {cohort.status}
                </span>
                <span className="text-[12px] font-bold text-[#30568b] flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {cohort.spotsLeft} vacantes
                </span>
              </div>

              {/* Title & Date */}
              <div>
                <h3 className="text-[22px] font-serif-custom text-[#151c27] font-medium leading-snug mb-3 group-hover:text-[#30568b] transition-colors">
                  {cohort.name}
                </h3>

                <div className="space-y-2.5 mb-6 text-[14px] text-[#43474f]">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#30568b] shrink-0" />
                    <span className="font-semibold text-[#151c27]">{cohort.startDate}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#30568b] shrink-0 mt-0.5" />
                    <span>{cohort.schedule}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Video className="w-4 h-4 text-[#30568b] shrink-0 mt-0.5" />
                    <span>{cohort.modality}</span>
                  </div>
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="pt-6 border-t border-[#c3c6d1]/20">
                <div className="mb-4">
                  <span className="text-[12px] uppercase text-[#43474f] font-semibold block">Inversión Total</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[30px] font-bold font-serif-custom text-[#30568b]">
                      ${cohort.priceUSD} USD
                    </span>
                    <span className="text-[13px] text-[#43474f]">
                      (o ${cohort.priceARS.toLocaleString()} ARS)
                    </span>
                  </div>
                  <span className="text-[12px] text-[#30568b] font-semibold block mt-1">
                    {cohort.installmentsUSD}
                  </span>
                </div>

                <button
                  onClick={() => onSelectCohort(cohort.id)}
                  className="w-full py-3.5 bg-[#30568b] text-white text-[12px] font-bold uppercase tracking-widest rounded-full hover:bg-[#4a6fa5] transition-all shadow-md flex items-center justify-center gap-2 group-hover:scale-[1.02]"
                >
                  <span>Inscribirme en este grupo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Support Callout */}
        <div className="mt-12 bg-[#f0f3ff] p-6 rounded-2xl border border-[#30568b]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-[#30568b] shrink-0 hidden sm:block" />
            <div>
              <h4 className="text-[15px] font-bold text-[#151c27]">Garantía de Satisfacción y Flexibilidad</h4>
              <p className="text-[13px] text-[#43474f]">
                Si surgen imprevistos laborales o personales, podrás recuperar las clases en vivo en la cohorte siguiente o ver la grabación 24/7.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contacto');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-2.5 bg-white text-[#30568b] border border-[#30568b] text-[12px] font-bold uppercase rounded-full hover:bg-[#e2e8f8] transition-colors whitespace-nowrap"
          >
            Hacer una consulta
          </button>
        </div>

      </div>
    </section>
  );
};
