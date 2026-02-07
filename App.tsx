
import React from 'react';
import Header from './components/Header';
import LessonForm from './components/LessonForm';
import PlanDisplay from './components/PlanDisplay';
import { LessonContext, FullLessonPlan, GenerationStatus } from './types';
import { generateLessonPlan } from './geminiService';

const App: React.FC = () => {
  const [status, setStatus] = React.useState<GenerationStatus>(GenerationStatus.IDLE);
  const [lessonPlan, setLessonPlan] = React.useState<FullLessonPlan | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleGenerate = async (context: LessonContext) => {
    setStatus(GenerationStatus.LOADING);
    setError(null);
    try {
      const plan = await generateLessonPlan(context);
      setLessonPlan(plan);
      setStatus(GenerationStatus.SUCCESS);
      // Scroll smoothly to results
      setTimeout(() => {
        document.getElementById('plan-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al generar el plan. Por favor verifica tu conexión e intenta de nuevo.");
      setStatus(GenerationStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-sky-100 selection:text-sky-900">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Side: Form & Info */}
          <aside className="lg:col-span-4 space-y-6">
            <LessonForm onSubmit={handleGenerate} isLoading={status === GenerationStatus.LOADING} />
            
            <div className="bg-sky-500 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 text-sky-400 opacity-20 transform group-hover:scale-110 transition-transform duration-500">
                <i className="fas fa-lightbulb text-9xl"></i>
              </div>
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <i className="fas fa-info-circle"></i> Tip Pedagógico
              </h3>
              <p className="text-sky-50 font-medium text-sm leading-relaxed relative z-10">
                El modelo ABCD ayuda a definir objetivos medibles. Asegúrate de que el "Grado" especifique claramente cómo sabrás si el alumno logró la meta.
              </p>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl flex items-start gap-3 animate-in fade-in zoom-in">
                <i className="fas fa-exclamation-circle mt-1"></i>
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}
          </aside>

          {/* Right Side: Results */}
          <div className="lg:col-span-8">
            {status === GenerationStatus.IDLE && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-200 rounded-3xl opacity-50">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-magic text-3xl text-slate-400"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-600 mb-2">Tu plan aparecerá aquí</h3>
                <p className="text-slate-400 max-w-xs">Introduce los detalles de tu clase a la izquierda para empezar la magia pedagógica.</p>
              </div>
            )}

            {status === GenerationStatus.LOADING && (
              <div className="h-full flex flex-col items-center justify-center p-12 space-y-6">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-sky-100 border-t-sky-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fas fa-brain text-sky-500 animate-pulse"></i>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-800">Gemini está pensando...</h3>
                  <p className="text-slate-500 text-sm">Diseñando actividades y rúbricas personalizadas.</p>
                </div>
              </div>
            )}

            {status === GenerationStatus.SUCCESS && lessonPlan && (
              <div id="plan-results">
                <PlanDisplay plan={lessonPlan} />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="py-8 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Docente IA Web. Potenciado por Google Gemini API.
          </p>
          <div className="flex justify-center gap-4 mt-4 text-slate-400">
            <a href="#" className="hover:text-sky-500 transition-colors"><i className="fab fa-github"></i></a>
            <a href="#" className="hover:text-sky-500 transition-colors"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-sky-500 transition-colors"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
