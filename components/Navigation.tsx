
import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <span className="text-slate-900 font-bold text-lg hidden sm:block">Wanderson SEO Pro</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Sobre</a>
            <a href="#services" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Serviços</a>
            <a href="#roi" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">ROI</a>
            <a href="#pricing" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Planos</a>
            <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all font-semibold text-sm">Falar com Consultor</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
