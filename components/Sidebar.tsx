
import React from 'react';
import { 
  LayoutDashboard, 
  ListOrdered, 
  PlayCircle, 
  FileSpreadsheet,
  GraduationCap
} from 'lucide-react';
import { Section } from '../types';

interface SidebarProps {
  currentSection: Section;
  setSection: (s: Section) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentSection, setSection }) => {
  const items = [
    { id: Section.INTRO, label: 'Inicio', icon: LayoutDashboard },
    { id: Section.STEPS, label: 'Procedimiento', icon: ListOrdered },
    { id: Section.SIMULATOR, label: 'Laboratorio', icon: PlayCircle },
    { id: Section.REPORT, label: 'Informe', icon: FileSpreadsheet },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          E
        </div>
        <div>
          <h2 className="text-white font-bold leading-none">ESPE Lab</h2>
          <span className="text-[10px] uppercase tracking-wider text-slate-500">Programación Avanzada</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800 p-4 rounded-xl flex items-center gap-3">
          <GraduationCap className="text-emerald-500" />
          <div className="text-xs">
            <p className="text-slate-400">Asignatura</p>
            <p className="font-semibold text-white">Prog. Avanzada</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
