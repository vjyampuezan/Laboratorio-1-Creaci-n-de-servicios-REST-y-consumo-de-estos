
import React from 'react';
import { ReportData } from '../types';
import { FileDown, Plus, Trash2 } from 'lucide-react';

interface ReportGeneratorProps {
  data: ReportData;
  setData: (d: ReportData) => void;
}

const ReportGenerator: React.FC<ReportGeneratorProps> = ({ data, setData }) => {

  const updateConclusion = (idx: number, val: string) => {
    const newC = [...data.conclusiones];
    newC[idx] = val;
    setData({ ...data, conclusiones: newC });
  };

  const updateRecomendacion = (idx: number, val: string) => {
    const newR = [...data.recomendaciones];
    newR[idx] = val;
    setData({ ...data, recomendaciones: newR });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 print:shadow-none print:border-none">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Generador de Informe</h2>
            <p className="text-slate-500">Completa tus datos para exportar el reporte final.</p>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-all print:hidden"
          >
            <FileDown size={18} /> Imprimir PDF
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre del Estudiante</label>
            <input 
              type="text" 
              value={data.nombre}
              onChange={(e) => setData({...data, nombre: e.target.value})}
              placeholder="Ej. Juan Pérez"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">NRC</label>
            <input 
              type="text" 
              value={data.nrc}
              onChange={(e) => setData({...data, nrc: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">1</span>
              Conclusiones
            </h3>
            <div className="space-y-3">
              {data.conclusiones.map((c, i) => (
                <div key={i} className="flex gap-2">
                  <textarea 
                    value={c}
                    onChange={(e) => updateConclusion(i, e.target.value)}
                    placeholder={`Conclusión ${i+1}...`}
                    className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none h-20 resize-none"
                  />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">2</span>
              Recomendaciones
            </h3>
            <div className="space-y-3">
              {data.recomendaciones.map((r, i) => (
                <div key={i} className="flex gap-2">
                  <textarea 
                    value={r}
                    onChange={(e) => updateRecomendacion(i, e.target.value)}
                    placeholder={`Recomendación ${i+1}...`}
                    className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      {/* Footer solo para print */}
      <div className="hidden print:block mt-20 pt-10 border-t border-slate-300">
         <div className="grid grid-cols-3 gap-10 text-center">
            <div className="border-t border-slate-800 pt-2">
               <p className="font-bold">{data.nombre || 'Nombre Estudiante'}</p>
               <p className="text-xs uppercase">Estudiante</p>
            </div>
            <div className="border-t border-slate-800 pt-2">
               <p className="font-bold text-sm">Ing. Luis Castillo, Mgtr.</p>
               <p className="text-xs uppercase">Docente</p>
            </div>
            <div className="border-t border-slate-800 pt-2">
               <p className="font-bold text-sm">Crl. Fidel Castro</p>
               <p className="text-xs uppercase">Jefe de Laboratorio</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ReportGenerator;
