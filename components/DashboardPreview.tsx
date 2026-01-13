
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// Fixed: KEYWORDS or KEYWORD_PROFIT_ANALYSIS was not exported. Using KEYWORD_POTENTIAL from constants instead.
import { KEYWORD_POTENTIAL } from '../constants';

const data = [
  { name: 'Jan', vis: 400 },
  { name: 'Fev', vis: 800 },
  { name: 'Mar', vis: 1500 },
  { name: 'Abr', vis: 2100 },
  { name: 'Mai', vis: 3200 },
  { name: 'Jun', vis: 4500 },
];

const DashboardPreview: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl mb-4">Dashboard de Acompanhamento</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Você terá acesso 24/7 a um painel exclusivo para monitorar o crescimento real do seu domínio.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-slate-800/50 p-8 rounded-3xl border border-slate-700/50">
            <h3 className="text-xl font-bold mb-8">Evolução de Tráfego Orgânico</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="vis" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVis)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700/50">
            <h3 className="text-xl font-bold mb-6">Keywords em Destaque</h3>
            <div className="space-y-4">
              {/* Fixed: Map through KEYWORD_POTENTIAL and access the 'term' property */}
              {KEYWORD_POTENTIAL.slice(0, 6).map((kw, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-slate-700/30">
                  <span className="text-sm font-medium">{kw.term}</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-lg font-bold">TOP 3</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
