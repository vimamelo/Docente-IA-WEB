
import React from 'react';
import { LessonContext } from '../types';

interface Props {
  onSubmit: (data: LessonContext) => void;
  isLoading: boolean;
}

const LessonForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = React.useState<LessonContext>({
    gradeLevel: '6to Grado de Primaria',
    subject: 'Ciencias Naturales',
    topic: 'El ciclo del agua',
    duration: '45 minutos',
    previousKnowledge: 'Conceptos básicos de estados de la materia'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-sky-50 rounded-full flex items-center justify-center text-sky-600">
          <i className="fas fa-pencil-alt"></i>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Detalles de la Lección</h2>
          <p className="text-sm text-slate-500">Completa la información básica para generar el plan.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nivel Educativo</label>
            <input
              name="gradeLevel"
              value={formData.gradeLevel}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
              placeholder="Ej: 5to Primaria"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Asignatura</label>
            <input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
              placeholder="Ej: Matemáticas"
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tema Central</label>
          <input
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
            placeholder="Ej: El ecosistema marino"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Duración</label>
            <input
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
              placeholder="Ej: 90 minutos"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Conocimientos Previos</label>
            <input
              name="previousKnowledge"
              value={formData.previousKnowledge}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
              placeholder="Conceptos que ya manejan los alumnos"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 ${
            isLoading ? 'bg-sky-400 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-600 shadow-md hover:shadow-lg active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Generando Plan...
            </>
          ) : (
            <>
              <i className="fas fa-magic"></i>
              Generar Plan de Clase IA
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default LessonForm;
