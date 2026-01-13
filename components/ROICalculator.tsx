
import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
// Added TrendingUp to the main lucide-react import
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

const ROICalculator: React.FC = () => {
  const [leads, setLeads] = useState(10);
  const [ticket, setTicket] = useState(2000);
  
  const monthlyInvestment = 3000;
  const estimatedRevenue = leads * ticket;
  const roiValue = ((estimatedRevenue - monthlyInvestment) / monthlyInvestment) * 100;

  const data = [
    { name: 'Investimento', value: monthlyInvestment },
    { name: 'Retorno Potencial', value: Math.max(0, estimatedRevenue - monthlyInvestment) },
  ];

  const COLORS = ['#3b82f6', '#10b981'];

  return (
    <section id="roi" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
              O Retorno Sobre Investimento (ROI)
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              SEO não é um gasto, é um investimento em ativos digitais. Cada nova posição conquistada é uma porta aberta para novos clientes, sem custos por clique.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 mt-1" />
                <div>
                  <p className="font-bold text-slate-900 text-lg">Visibilidade 24/7</p>
                  <p className="text-slate-500">Seu site trabalha enquanto você dorme.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 mt-1" />
                <div>
                  <p className="font-bold text-slate-900 text-lg">Custo por Lead Decrescente</p>
                  <p className="text-slate-500">Diferente do Ads, quanto mais tempo passa, mais barato fica cada clique.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Simulação de Retorno
              </h4>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Novos Clientes/Mês (SEO): {leads}</label>
                  <input 
                    type="range" min="1" max="50" value={leads} 
                    onChange={(e) => setLeads(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Ticket Médio por Serviço: R$ {ticket.toLocaleString('pt-BR')}</label>
                  <input 
                    type="range" min="500" max="10000" step="500" value={ticket} 
                    onChange={(e) => setTicket(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-0">
            <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp className="w-32 h-32" />
              </div>
              
              <div className="relative z-10 text-center">
                <p className="text-slate-400 uppercase tracking-widest text-sm font-bold mb-2">Estimativa Mensal</p>
                <h3 className="text-5xl font-black text-green-400 mb-4">
                  R$ {estimatedRevenue.toLocaleString('pt-BR')}
                </h3>
                <p className="text-slate-400 mb-8">Receita Adicional Estimada</p>

                <div className="h-64 w-full mb-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">ROI</p>
                    <p className="text-2xl font-bold">{roiValue.toFixed(0)}%</p>
                  </div>
                  <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Custo Fixo</p>
                    <p className="text-2xl font-bold">R$ 3.000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
