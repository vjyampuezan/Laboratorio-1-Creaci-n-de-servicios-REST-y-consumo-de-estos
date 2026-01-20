
import React from 'react';
import { LabStep } from '../types';
import { ChevronLeft, ChevronRight, Terminal as TerminalIcon, Copy, Check } from 'lucide-react';

interface StepViewerProps {
  step: LabStep;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
  totalSteps: number;
  currentIdx: number;
}

const StepViewer: React.FC<StepViewerProps> = ({ 
  step, 
  onNext, 
  onPrev, 
  isFirst, 
  isLast,
  totalSteps,
  currentIdx
}) => {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col h-full animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            Paso {currentIdx + 1} de {totalSteps}
          </span>
          <h2 className="text-2xl font-bold text-slate-800 mt-2">{step.title}</h2>
        </div>
        <div className="flex gap-2">
          <button 
            disabled={isFirst}
            onClick={onPrev}
            className="p-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            disabled={isLast}
            onClick={onNext}
            className="p-2 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        <div className="space-y-6">
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 text-lg leading-relaxed">
              {step.description}
            </p>
            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg mt-4">
              <p className="text-emerald-800 text-sm italic">
                {step.content}
              </p>
            </div>
          </div>

          {step.commands && step.commands.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <TerminalIcon size={18} /> Comandos Necesarios
              </h3>
              {step.commands.map((cmd, i) => (
                <div key={i} className="group relative">
                  <pre className="bg-slate-900 text-emerald-400 p-4 rounded-xl font-mono text-sm overflow-x-auto">
                    $ {cmd}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(cmd)}
                    className="absolute right-3 top-3 p-2 bg-slate-800 text-slate-400 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"
                  >
                    {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 flex flex-col overflow-hidden shadow-2xl">
          <div className="bg-slate-800 px-4 py-3 flex items-center gap-2 border-b border-slate-700">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-xs text-slate-400 font-mono ml-4">IDE - editor de código</span>
          </div>
          <div className="flex-1 p-6 overflow-auto font-mono text-sm">
            {step.code ? (
              <pre className="text-slate-300">
                <code>{step.code}</code>
              </pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 italic space-y-4">
                <TerminalIcon size={48} className="text-slate-700" />
                <p>Esperando ejecución de comandos...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepViewer;
