
import React from 'react';
import { PLANS } from '../constants';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Planos de Investimento</h2>
          <p className="mt-4 text-xl text-slate-500">Escolha o período que melhor se adequa aos seus objetivos de crescimento.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white p-8 rounded-3xl border ${plan.recommended ? 'border-blue-600 ring-2 ring-blue-600 ring-opacity-10 scale-105' : 'border-slate-200'} shadow-xl transition-all flex flex-col`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Mais Recomendado
                </div>
              )}
              <h3 className="text-lg font-bold text-slate-900 mb-2">Contrato de {plan.duration} Meses</h3>
              <div className="flex items-baseline justify-center gap-1 mb-4">
                <span className="text-4xl font-black text-slate-900">R$ 3.000</span>
                <span className="text-slate-500 font-medium">/mês</span>
              </div>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">{plan.tag}</p>
              
              <div className="space-y-4 mb-10 text-left flex-grow">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-slate-600">Investimento Total: R$ {plan.total.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-slate-600">Relatórios Mensais Inclusos</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-slate-600">Suporte Prioritário WhatsApp</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-slate-600">Otimização On-Page Constante</span>
                </div>
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.recommended ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>
                Selecionar Plano
              </button>
            </div>
          ))}
        </div>
        
        <p className="mt-12 text-slate-400 text-sm italic">
          * Após o período contratado, haverá reajuste de valores caso deseje continuar com os serviços.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
