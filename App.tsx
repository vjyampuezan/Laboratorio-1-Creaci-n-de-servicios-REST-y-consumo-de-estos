
import React, { useState, useCallback } from 'react';
import { 
  BookOpen, 
  Terminal as TerminalIcon, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  FileText, 
  Code2, 
  Beaker,
  Award,
  Settings
} from 'lucide-react';
import { Section, LabStep, ReportData } from './types';
import LabContent from './components/LabContent';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StepViewer from './components/StepViewer';
import Simulator from './components/Simulator';
import ReportGenerator from './components/ReportGenerator';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.INTRO);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [reportData, setReportData] = useState<ReportData>({
    nombre: '',
    nrc: '29359',
    conclusiones: ['', ''],
    recomendaciones: ['', '']
  });

  const handleNextStep = useCallback(() => {
    setCurrentStepIndex(prev => Math.min(prev + 1, LabContent.steps.length - 1));
  }, []);

  const handlePrevStep = useCallback(() => {
    setCurrentStepIndex(prev => Math.max(prev - 1, 0));
  }, []);

  const renderContent = () => {
    switch (currentSection) {
      case Section.INTRO:
        return (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                  <BookOpen size={28} />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">Guía de Práctica #5</h2>
              </div>
              
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p className="text-lg">
                  Bienvenido a la plataforma de apoyo para la práctica de <strong>Manejo de Pruebas Unitarias</strong>. 
                  En esta actividad, aprenderás a crear pruebas unitarias integradas en Angular utilizando Karma y Jasmine.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="p-5 border border-slate-100 rounded-xl bg-slate-50">
                    <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-emerald-500" /> Objetivos de Aprendizaje
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Manejar el ciclo de vida de TDD</li>
                      <li>Sintaxis de pruebas en Angular</li>
                      <li>Uso del mantra de las 3 As (Arrange, Act, Assert)</li>
                    </ul>
                  </div>
                  <div className="p-5 border border-slate-100 rounded-xl bg-slate-50">
                    <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                      <Settings size={18} className="text-blue-500" /> Requisitos
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Angular CLI instalado</li>
                      <li>Entorno de desarrollo (VS Code)</li>
                      <li>Nociones de JavaScript/TypeScript</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setCurrentSection(Section.STEPS)}
                className="mt-8 w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
              >
                Comenzar Práctica <ChevronRight size={20} />
              </button>
            </div>
          </div>
        );
      case Section.STEPS:
        return (
          <StepViewer 
            step={LabContent.steps[currentStepIndex]} 
            onNext={handleNextStep} 
            onPrev={handlePrevStep}
            isFirst={currentStepIndex === 0}
            isLast={currentStepIndex === LabContent.steps.length - 1}
            totalSteps={LabContent.steps.length}
            currentIdx={currentStepIndex}
          />
        );
      case Section.SIMULATOR:
        return <Simulator />;
      case Section.REPORT:
        return <ReportGenerator data={reportData} setData={setReportData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar 
        currentSection={currentSection} 
        setSection={setCurrentSection} 
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header section={currentSection} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
