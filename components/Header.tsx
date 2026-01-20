
import React from 'react';
import { Section } from '../types';

interface HeaderProps {
  section: Section;
}

const Header: React.FC<HeaderProps> = ({ section }) => {
  const getTitle = () => {
    switch(section) {
      case Section.INTRO: return "Introducción";
      case Section.STEPS: return "Pasos de la Práctica";
      case Section.SIMULATOR: return "Simulador de Código";
      case Section.REPORT: return "Generador de Informe";
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-400 font-medium">Departamento de Ciencias de la Computación</span>
        <span className="text-slate-200">|</span>
        <h1 className="text-lg font-bold text-slate-800">{getTitle()}</h1>
      </div>
      <div className="hidden md:flex items-center gap-4">
        <div className="flex -space-x-2">
           <img src="https://picsum.photos/seed/espe1/32/32" className="w-8 h-8 rounded-full border-2 border-white" alt="avatar" />
           <img src="https://picsum.photos/seed/espe2/32/32" className="w-8 h-8 rounded-full border-2 border-white" alt="avatar" />
        </div>
        <span className="text-xs font-semibold px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md">VIVE ESPE</span>
      </div>
    </header>
  );
};

export default Header;
