import React from 'react';
import { Star, Quote, Award, CheckCircle } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data/courseData';

export const TestimonialesSection: React.FC = () => {
  return (
    <section className="w-full bg-[#f9f9ff] py-16 lg:py-24 border-b border-[#c3c6d1]/20">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[12px] font-bold text-[#30568b] tracking-widest uppercase mb-3">
            Experiencias de Graduados
          </span>
          <h2 className="text-[32px] sm:text-[42px] font-serif-custom text-[#151c27] font-medium leading-tight max-w-2xl">
            Testimonios & Casos de Éxito
          </h2>
          <p className="text-[16px] text-[#43474f] max-w-xl mt-3">
            Descubre cómo médicos, psicólogos y terapeutas han transformado su práctica profesional a través del método de Patricia Kowalczuk.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(22,43,77,0.03)] border border-[#e2e8f8] hover:shadow-[0_20px_50px_rgba(48,86,139,0.08)] transition-all flex flex-col justify-between relative"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-[15px] text-[#151c27] italic font-serif-custom leading-relaxed mb-6">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#c3c6d1]/20">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#30568b]/20"
                />
                <div>
                  <h4 className="text-[16px] font-bold text-[#151c27] font-serif-custom">
                    {test.name}
                  </h4>
                  <span className="text-[12px] text-[#43474f]">
                    {test.role}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* FAQ Accordion Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[12px] font-bold text-[#30568b] tracking-widest uppercase mb-2 block">
              Preguntas Frecuentes
            </span>
            <h3 className="text-[28px] font-serif-custom font-medium text-[#151c27]">
              Respuestas a tus Dudas Frecuentes
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#e2e8f8] shadow-sm"
              >
                <h4 className="text-[17px] font-bold text-[#151c27] font-serif-custom mb-2">
                  {faq.question}
                </h4>
                <p className="text-[14px] text-[#43474f] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
