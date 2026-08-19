import React, { useState } from 'react';
import { Menu, X, Sparkles, BookOpen, Calendar, Search, Send, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenSymptomSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection, onOpenSymptomSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'inicio', label: 'INICIO' },
    { id: 'programa', label: 'PROGRAMA' },
    { id: 'fechas', label: 'FECHAS' },
    { id: 'buscador', label: 'BUSCADOR SÍNTOMAS' },
    { id: 'inscripcion', label: 'INSCRIPCIÓN' },
    { id: 'contacto', label: 'CONTACTO' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    if (id === 'buscador') {
      onOpenSymptomSearch();
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]/90 backdrop-blur-md border-b border-[#c3c6d1]/20 shadow-[0_10px_40px_rgba(22,43,77,0.05)] transition-all">
      <div className="h-20 max-w-[1200px] mx-auto px-5 lg:px-6 flex items-center justify-between">
        
        {/* Brand Logo & Avatar */}
        <button 
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-3.5 text-left group"
        >
          <img 
            src="assets/img/logo_circular.png" 
            alt="Patricia Kowalczuk"
            className="w-10 h-10 rounded-full object-cover shadow-sm ring-2 ring-[#30568b]/20 group-hover:ring-[#30568b] transition-all" 
          />
          <div className="flex flex-col">
            <span className="font-serif-custom text-[22px] leading-tight text-[#30568b] font-medium tracking-tight group-hover:text-[#4a6fa5] transition-colors">
              Patricia Kowalczuk
            </span>
            <span className="text-[11px] uppercase tracking-widest text-[#43474f] font-semibold">
              Biodecodificación & NMG
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-[13px] font-semibold tracking-wider transition-all relative py-1 ${
                  isActive 
                    ? 'text-[#30568b] font-bold' 
                    : 'text-[#43474f] hover:text-[#30568b]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#30568b] rounded-full animate-fade-in" />
                )}
              </button>
            );
          })}

          <button
            onClick={() => handleNavClick('inscripcion')}
            className="ml-2 px-5 py-2.5 bg-[#30568b] text-white text-[12px] font-bold tracking-widest uppercase rounded-full hover:bg-[#4a6fa5] transition-all shadow-sm hover:shadow-md hover:scale-105"
          >
            Inscribirme
          </button>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#30568b] hover:bg-[#e2e8f8]/50 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#f9f9ff] border-b border-[#c3c6d1]/30 px-6 py-6 shadow-xl animate-fade-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left py-2.5 px-4 rounded-xl text-[14px] font-semibold tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#e2e8f8] text-[#30568b] font-bold'
                      : 'text-[#151c27] hover:bg-[#f0f3ff]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-[#c3c6d1]/20">
              <button
                onClick={() => handleNavClick('inscripcion')}
                className="w-full py-3.5 bg-[#30568b] text-white text-[13px] font-bold tracking-widest uppercase rounded-full shadow-md text-center"
              >
                Inscribirme Ahora
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
