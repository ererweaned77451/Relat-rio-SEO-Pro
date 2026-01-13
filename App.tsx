
import React, { useState, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Globe, 
  Target, 
  DollarSign, 
  Calculator, 
  Layers, 
  Zap, 
  Phone, 
  ExternalLink, 
  CheckCircle2, 
  ChevronRight,
  ArrowUpRight,
  Search,
  Users,
  Percent,
  FileText,
  Download,
  Loader2
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { PROPOSAL_GOALS, SERVICES, PLANS, CHART_DATA, KEYWORD_POTENTIAL, INCLUDED_SITES } from './constants';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isExporting, setIsExporting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // ROI State
  const [visitors, setVisitors] = useState(3000);
  const [conv, setConv] = useState(3);
  const [ticket, setTicket] = useState(2500);

  const roiMetrics = useMemo(() => {
    const leads = Math.round(visitors * (conv / 100));
    const sales = Math.round(leads * 0.2); // 20% closure baseline
    const revenue = sales * ticket;
    const profit = revenue - 3000;
    return { leads, sales, revenue, profit };
  }, [visitors, conv, ticket]);

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511984926561?text=Olá Wanderson, vi a proposta do SEO PRO 2026 e quero dominar o Google com meus sites!', '_blank');
  };

  const handleDownloadPDF = async () => {
    if (!contentRef.current) return;
    setIsExporting(true);
    
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#F8FAFC'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`SEO-PRO-2026-Relatorio-${activeTab}.pdf`);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Não foi possível gerar o PDF. Tente novamente.');
    } finally {
      setIsExporting(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROPOSAL_GOALS.map((g, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                  <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {g.icon}
                  </div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{g.label}</h4>
                  <p className="text-2xl font-black text-slate-900 mt-1">{g.value}</p>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">{g.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Chart */}
              <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-xl font-black text-slate-900">Evolução Orgânica (Cliques)</h3>
                    <p className="text-sm text-slate-500">Expectativa de tráfego unificado para os 2 sites</p>
                  </div>
                  <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-2xl text-xs font-black flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    +450% ROI
                  </div>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={CHART_DATA}>
                      <defs>
                        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                      <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                      <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={4} fill="url(#grad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Sites Card */}
              <div className="bg-slate-900 rounded-[40px] p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-2xl">
                <div className="relative z-10">
                  <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                    <Globe className="w-6 h-6 text-blue-400" />
                    Sites do Projeto
                  </h3>
                  <div className="space-y-4">
                    {INCLUDED_SITES.map((site, i) => (
                      <a key={i} href={site} target="_blank" className="block p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all group">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-400 truncate max-w-[180px]">{site.replace('https://', '')}</span>
                          <ExternalLink className="w-4 h-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="mt-8 relative z-10">
                  <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mb-2">Valor Total do Pacote</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black">R$ 3.000</span>
                    <span className="text-slate-500 font-bold">/mês</span>
                  </div>
                </div>
                <Zap className="absolute -right-10 -bottom-10 w-48 h-48 text-white/5" />
              </div>
            </div>

            {/* CTA Strategy */}
            <div className="bg-blue-600 p-10 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-500/20">
              <div className="max-w-xl">
                <h3 className="text-3xl font-black mb-2">Pronto para dominar São Paulo?</h3>
                <p className="text-blue-100 text-lg">Nossa estratégia 100% Off-Page coloca seus sites no topo sem complicação técnica para você.</p>
              </div>
              <button onClick={() => setActiveTab('strategy')} className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl flex items-center gap-2">
                Ver Plano de Ataque
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        );
      case 'strategy':
        return (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="max-w-3xl">
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">O Método SEO PRO</h2>
              <p className="text-slate-500 text-xl leading-relaxed">Focamos no que realmente traz resultado em 2026: **Autoridade Real**. Não perdemos tempo com ajustes internos irrelevantes; conquistamos a confiança do Google.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SERVICES.map((s, i) => (
                <div key={i} className="bg-white p-10 rounded-[40px] border border-slate-100 flex gap-8 items-start group hover:shadow-2xl transition-all">
                  <div className="bg-slate-50 p-6 rounded-[28px] group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 mb-4">{s.title}</h4>
                    <p className="text-slate-500 text-lg leading-relaxed">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'roi_calc':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in duration-500">
            <div className="space-y-10">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Simulador de ROI Realista</h2>
                <p className="text-slate-500 text-lg">Ajuste os controles abaixo com os números reais do seu negócio.</p>
              </div>
              
              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-10">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-500" /> Visitantes Totais (2 sites)
                    </label>
                    <span className="text-2xl font-black text-blue-600">{visitors.toLocaleString()}</span>
                  </div>
                  <input type="range" min="500" max="15000" step="100" value={visitors} onChange={e => setVisitors(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Percent className="w-4 h-4 text-emerald-500" /> Conversão em Orçamentos (%)
                    </label>
                    <span className="text-2xl font-black text-emerald-600">{conv}%</span>
                  </div>
                  <input type="range" min="1" max="10" step="0.5" value={conv} onChange={e => setConv(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-amber-500" /> Ticket Médio por Serviço
                    </label>
                    <span className="text-2xl font-black text-amber-600">R$ {ticket.toLocaleString()}</span>
                  </div>
                  <input type="range" min="500" max="10000" step="500" value={ticket} onChange={e => setTicket(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-600" />
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-12 rounded-[50px] shadow-2xl flex flex-col justify-center text-center relative overflow-hidden">
               <div className="relative z-10 space-y-12">
                  <div>
                    <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-4">Faturamento Bruto Projetado</p>
                    <h3 className="text-7xl font-black tracking-tighter">R$ {roiMetrics.revenue.toLocaleString('pt-BR')}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white/5 p-8 rounded-[32px] border border-white/10">
                      <p className="text-[10px] text-slate-500 uppercase font-black mb-2">Lucro Líquido</p>
                      <p className="text-3xl font-black text-emerald-400">R$ {roiMetrics.profit.toLocaleString()}</p>
                    </div>
                    <div className="bg-white/5 p-8 rounded-[32px] border border-white/10">
                      <p className="text-[10px] text-slate-500 uppercase font-black mb-2">Serviços Fechados</p>
                      <p className="text-3xl font-black text-blue-400">{roiMetrics.sales}</p>
                    </div>
                  </div>

                  <button onClick={handleWhatsApp} className="w-full bg-blue-600 py-6 rounded-3xl font-black text-xl hover:bg-blue-500 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-blue-500/20">
                    Garantir esse Faturamento
                    <ArrowUpRight className="w-6 h-6" />
                  </button>
               </div>
               <Calculator className="absolute -left-12 -top-12 w-64 h-64 text-white/5" />
            </div>
          </div>
        );
      case 'pricing':
        return (
          <div className="space-y-12 animate-in zoom-in-95 duration-500">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Planos de Crescimento</h2>
              <p className="text-slate-500 text-xl font-medium">Investimento único unificado para os dois sites: R$ 3.000/mês.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {PLANS.map((p, i) => (
                <div key={i} className={`relative bg-white p-10 rounded-[50px] border ${p.recommended ? 'border-blue-600 ring-4 ring-blue-600/10 scale-105 z-10 shadow-2xl' : 'border-slate-100'} flex flex-col transition-all group`}>
                  {p.recommended && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black uppercase px-6 py-2 rounded-full">
                      Mais Escolhido
                    </div>
                  )}
                  <div className="mb-8">
                    <h4 className="text-2xl font-black text-slate-900">{p.duration} Meses</h4>
                    <p className="text-blue-500 text-xs font-black uppercase tracking-widest">{p.tag}</p>
                  </div>
                  <div className="mb-10 bg-slate-50 p-6 rounded-3xl mb-10 group-hover:bg-blue-50 transition-colors">
                    <span className="text-5xl font-black text-slate-900">R$ 3k</span>
                    <span className="text-slate-400 font-bold text-sm">/mês</span>
                  </div>
                  <ul className="space-y-5 mb-10 flex-grow">
                    {p.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={handleWhatsApp} className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${p.recommended ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-500/30' : 'bg-slate-900 text-white hover:bg-black'}`}>
                    Iniciar {p.duration} Meses
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'keywords':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Oportunidades de Busca</h2>
              <p className="text-slate-500 text-xl">Mapeamos os termos com maior conversão direta para o seu negócio.</p>
            </div>
            <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] border-b border-slate-100">
                  <tr>
                    <th className="px-10 py-6">Palavra-Chave</th>
                    <th className="px-10 py-6 text-center">Volume/Mês</th>
                    <th className="px-10 py-6 text-center">Intenção de Clique</th>
                    <th className="px-10 py-6 text-right">Prioridade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {KEYWORD_POTENTIAL.map((k, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-10 py-6">
                        <span className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">{k.term}</span>
                      </td>
                      <td className="px-10 py-6 text-center text-slate-500 font-medium">{k.volume}</td>
                      <td className="px-10 py-6 text-center">
                        <span className="bg-blue-50 text-blue-600 text-[10px] font-black uppercase px-3 py-1 rounded-lg">{k.clickPotential}</span>
                      </td>
                      <td className="px-10 py-6 text-right">
                        <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase px-3 py-1 rounded-lg">{k.impact}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans selection:bg-blue-100">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-slate-200 hidden lg:flex flex-col p-8 z-50">
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-xl shadow-blue-500/30">
            <Zap className="w-8 h-8 text-white fill-white" />
          </div>
          <div>
            <h1 className="font-black text-2xl tracking-tighter text-slate-900 leading-none">SEO PRO</h1>
            <p className="text-[10px] text-blue-500 uppercase tracking-[0.2em] font-black mt-1">Wanderson 2026</p>
          </div>
        </div>

        <nav className="flex-grow space-y-2">
          <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${activeTab === 'overview' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-100'}`}>
            <LayoutDashboard className="w-5 h-5" /> Visão Geral
          </button>
          <button onClick={() => setActiveTab('strategy')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${activeTab === 'strategy' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-100'}`}>
            <Layers className="w-5 h-5" /> Estratégia
          </button>
          <button onClick={() => setActiveTab('keywords')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${activeTab === 'keywords' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-100'}`}>
            <Search className="w-5 h-5" /> Potencial de Busca
          </button>
          <button onClick={() => setActiveTab('roi_calc')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${activeTab === 'roi_calc' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-100'}`}>
            <Calculator className="w-5 h-5" /> Calculadora ROI
          </button>
          <button onClick={() => setActiveTab('pricing')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${activeTab === 'pricing' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-100'}`}>
            <DollarSign className="w-5 h-5" /> Investimento
          </button>
        </nav>

        <div className="mt-auto bg-slate-50 p-6 rounded-[32px] border border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Dúvidas?</p>
          <button onClick={handleWhatsApp} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all">
            <Phone className="w-4 h-4" /> WhatsApp
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-grow overflow-y-auto relative">
        <header className="sticky top-0 z-40 bg-[#F8FAFC]/80 backdrop-blur-2xl border-b border-slate-100 px-10 lg:px-14 py-8 flex justify-between items-center">
          <div className="lg:hidden flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter">SEO PRO</span>
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Ambiente Exclusivo de Proposta</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleDownloadPDF} 
              disabled={isExporting}
              className="bg-white text-slate-900 border border-slate-200 px-6 py-3.5 rounded-2xl font-black text-sm hover:bg-slate-50 transition-all shadow-sm flex items-center gap-2 disabled:opacity-50"
            >
              {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              Relatório PDF
            </button>
            <button onClick={handleWhatsApp} className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm hover:scale-105 transition-all shadow-xl shadow-slate-900/10">Aceitar Plano 2026</button>
          </div>
        </header>

        <div ref={contentRef} className="p-10 lg:p-14 max-w-[1400px] mx-auto pb-32">
          {renderContent()}
        </div>
      </main>

      <AIAssistant />
    </div>
  );
};

export default App;
