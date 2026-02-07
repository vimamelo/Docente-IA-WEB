
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-sky-500 text-white p-2 rounded-lg shadow-sm">
            <i className="fas fa-graduation-cap text-xl"></i>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Docente IA <span className="text-sky-500">Web</span>
          </h1>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-sky-500 transition-colors">Inicio</a>
          <a href="#" className="hover:text-sky-500 transition-colors">Mis Planes</a>
          <a href="#" className="hover:text-sky-500 transition-colors">Recursos</a>
        </nav>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-sm">
          Exportar PDF
        </button>
      </div>
    </header>
  );
};

export default Header;
