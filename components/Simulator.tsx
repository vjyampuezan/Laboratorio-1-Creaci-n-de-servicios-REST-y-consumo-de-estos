
import React, { useState } from 'react';
import { Play, RotateCcw, ShieldCheck, ShieldAlert } from 'lucide-react';

const Simulator: React.FC = () => {
  const [val1, setVal1] = useState(5);
  const [val2, setVal2] = useState(2);
  const [testResult, setTestResult] = useState<{msg: string, success: boolean} | null>(null);

  const runTest = () => {
    // Simulando lógica de la clase Calculator
    const multiply = (a: number, b: number) => a * b;
    const result = multiply(val1, val2);
    const expected = val1 * val2; // En este simulador siempre coincidirá a menos que forcemos error

    setTestResult({
      msg: `Assert: Expect(${result}).toBe(${expected})`,
      success: result === expected
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">Sandbox de Pruebas</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-700">Configuración de Prueba</h3>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-sm text-slate-500 block mb-1">Valor A</label>
                <input 
                  type="number" 
                  value={val1} 
                  onChange={(e) => setVal1(Number(e.target.value))}
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
                />
              </div>
              <div>
                <label className="text-sm text-slate-500 block mb-1">Valor B</label>
                <input 
                  type="number" 
                  value={val2} 
                  onChange={(e) => setVal2(Number(e.target.value))}
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
                />
              </div>
            </div>
            
            <button 
              onClick={runTest}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
            >
              <Play size={18} /> Ejecutar Unit Test
            </button>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
            {testResult ? (
              <div className="animate-in zoom-in duration-300">
                {testResult.success ? (
                  <ShieldCheck size={64} className="text-emerald-500 mb-4" />
                ) : (
                  <ShieldAlert size={64} className="text-red-500 mb-4" />
                )}
                <p className={`text-xl font-bold ${testResult.success ? 'text-emerald-600' : 'text-red-600'}`}>
                  {testResult.success ? 'TEST PASSED' : 'TEST FAILED'}
                </p>
                <p className="text-slate-500 mt-2 font-mono text-sm">{testResult.msg}</p>
                <button 
                  onClick={() => setTestResult(null)}
                  className="mt-6 text-slate-400 hover:text-slate-600 flex items-center gap-1 mx-auto text-sm"
                >
                  <RotateCcw size={14} /> Reiniciar
                </button>
              </div>
            ) : (
              <div className="text-slate-400">
                <ShieldCheck size={48} className="mx-auto mb-4 opacity-20" />
                <p>Configura los valores y presiona ejecutar para ver el resultado del test</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-xl font-bold mb-4 text-slate-800">5 Casos de Prueba (Angular DOM)</h3>
        <p className="text-slate-600 mb-6 italic">Ejemplos de cómo testear elementos HTML según la documentación de Jasmine:</p>
        
        <div className="space-y-4">
          {[
            { q: 'Verificar título H1', c: "expect(compiled.querySelector('h1')?.textContent).toContain('Bienvenido');" },
            { q: 'Verificar botón deshabilitado', c: "expect(fixture.nativeElement.querySelector('button').disabled).toBeTruthy();" },
            { q: 'Contar elementos de una lista', c: "const items = fixture.debugElement.queryAll(By.css('.list-item'));\nexpect(items.length).toBe(5);" },
            { q: 'Verificar clase CSS activa', c: "const div = fixture.nativeElement.querySelector('.box');\nexpect(div.classList).toContain('active');" },
            { q: 'Simular click y ver cambio', c: "button.triggerEventHandler('click', null);\nfixture.detectChanges();\nexpect(component.clicked).toBeTrue();" },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="font-semibold text-slate-700 mb-2 text-sm">{i+1}. {item.q}</p>
              <pre className="text-xs font-mono text-emerald-700 bg-white p-3 rounded-lg border border-slate-200 overflow-x-auto">
                {item.c}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Simulator;
