import React from 'react';
import { Mail, Share2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Patricia Kowalczuk - Biodecodificación',
        text: 'Terapeuta en Biodecodificación y Nueva Medicina Germánica.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace del sitio copiado al portapapeles!');
    }
  };

  return (
    <footer className="w-full bg-[#f0f3ff] border-t border-[#c3c6d1]/30 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6 flex flex-col items-center gap-6 text-center">
        
        {/* Brand Title */}
        <div className="font-serif-custom text-[28px] sm:text-[32px] text-[#30568b] font-medium tracking-tight">
          Biodecodificación Original
        </div>

        {/* Tagline */}
        <p className="max-w-2xl text-[#43474f] font-sans-custom text-[15px] sm:text-[16px] leading-relaxed">
          Un espacio de sanación profunda y educación médica rigurosa para tu transformación personal.
        </p>

        {/* Action Icons */}
        <div className="flex items-center gap-6 mt-2">
          <a
            href="mailto:patriciakowalczuk.bio.fcf@gmail.com"
            aria-label="Enviar Correo"
            className="p-3 bg-white rounded-full text-[#30568b] shadow-sm hover:bg-[#30568b] hover:text-white transition-all"
          >
            <Mail className="w-5 h-5" />
          </a>

          <button
            onClick={handleShare}
            aria-label="Compartir Sitio"
            className="p-3 bg-white rounded-full text-[#30568b] shadow-sm hover:bg-[#30568b] hover:text-white transition-all"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-[#42474c] text-[12px] font-semibold opacity-70 uppercase tracking-widest font-sans-custom">
          © 2024 PATRICIA KOWALCZUK. TODOS LOS DERECHOS RESERVADOS.
        </div>

      </div>
    </footer>
  );
};
