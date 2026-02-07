
import React from 'react';
import { FullLessonPlan } from '../types';

interface Props {
  plan: FullLessonPlan;
}

const PlanDisplay: React.FC<Props> = ({ plan }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Modelo ABCD Section */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
          <h3 className="text-white font-bold flex items-center gap-2">
            <i className="fas fa-layer-group text-sky-400"></i> Modelo ABCD
          </h3>
          <span className="text-slate-400 text-xs font-mono uppercase">Metodología Estándar</span>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AbcdCard label="Audiencia" value={plan.abcd.audience} icon="fa-users" color="border-sky-500" />
          <AbcdCard label="Conducta" value={plan.abcd.behavior} icon="fa-running" color="border-emerald-500" />
          <AbcdCard label="Condición" value={plan.abcd.condition} icon="fa-clipboard-check" color="border-amber-500" />
          <AbcdCard label="Grado" value={plan.abcd.degree} icon="fa-chart-line" color="border-rose-500" />
        </div>
      </section>

      {/* Objectives Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-slate-800 font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-bullseye text-sky-500"></i> Objetivos
          </h3>
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">General</p>
              <p className="text-slate-700 leading-relaxed font-medium">{plan.objectives.general}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Específicos</p>
              <ul className="space-y-3">
                {plan.objectives.specifics.map((obj, i) => (
                  <li key={i} className="flex gap-3 text-slate-600 text-sm">
                    <span className="flex-shrink-0 w-5 h-5 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center text-[10px] font-bold">
                      {i + 1}
                    </span>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Activities Section */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-slate-800 font-bold flex items-center gap-2 px-1">
            <i className="fas fa-tasks text-emerald-600"></i> Actividades y Secuencia
          </h3>
          <div className="space-y-4">
            {plan.activities.map((act, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 group hover:border-emerald-200 transition-colors">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-slate-100 group-hover:text-emerald-50 transition-colors">0{i + 1}</span>
                    <h4 className="font-bold text-slate-800">{act.title}</h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
                    <i className="far fa-clock"></i> {act.timing}
                  </span>
                </div>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{act.description}</p>
                <div className="flex flex-wrap gap-2">
                  {act.materials.map((m, j) => (
                    <span key={j} className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-medium uppercase tracking-wider">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rubric Section */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b">
          <h3 className="text-slate-800 font-bold flex items-center gap-2">
            <i className="fas fa-table text-sky-500"></i> Rúbrica de Evaluación
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b">
              <tr>
                <th className="px-6 py-4 w-1/4">Aspecto</th>
                <th className="px-6 py-4">Excelente</th>
                <th className="px-6 py-4">Bueno</th>
                <th className="px-6 py-4">Necesita Mejora</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {plan.rubric.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-800">{row.aspect}</td>
                  <td className="px-6 py-4 text-slate-600">{row.excellent}</td>
                  <td className="px-6 py-4 text-slate-600">{row.good}</td>
                  <td className="px-6 py-4 text-slate-600">{row.needsImprovement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

interface AbcdCardProps {
  label: string;
  value: string;
  icon: string;
  color: string;
}

const AbcdCard: React.FC<AbcdCardProps> = ({ label, value, icon, color }) => (
  <div className={`p-4 rounded-xl border-l-4 ${color} bg-slate-50 space-y-2`}>
    <div className="flex items-center gap-2 text-slate-400">
      <i className={`fas ${icon} text-xs`}></i>
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </div>
    <p className="text-slate-800 text-sm font-medium leading-tight">{value}</p>
  </div>
);

export default PlanDisplay;
