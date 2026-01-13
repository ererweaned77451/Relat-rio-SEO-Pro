
import React from 'react';
import { ChevronRight, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-16 pb-32 lg:pt-32 lg:pb-48">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full text-blue-700 font-semibold text-xs mb-6 uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              <span>Proposta Exclusiva 2024</span>
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
              Domine as buscas de <span className="text-blue-600">Caça Vazamentos</span> em São Paulo
            </h1>
            <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              Uma estratégia completa de SEO e Link Building focada em posicionar seu site nas primeiras posições do Google e gerar leads qualificados todos os dias.
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#pricing" className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all">
                  Ver Planos e Investimento
                </a>
                <a href="#roi" className="flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg md:px-10 transition-all">
                  Analisar ROI
                  <ChevronRight className="ml-2 w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
             <div className="relative mx-auto w-full rounded-2xl shadow-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img src="https://picsum.photos/800/600?grayscale" alt="SEO Dashboard Mockup" className="w-full h-auto opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent"></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
