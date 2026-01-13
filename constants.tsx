
import React from 'react';
import { 
  TrendingUp, 
  Target,
  Search,
  PieChart,
  Clock,
  DollarSign,
  Globe,
  Zap,
  MousePointer2,
  ShieldCheck
} from 'lucide-react';

export const INCLUDED_SITES = [
  'https://cacavazamentosdagualeste.com.br/',
  'https://jlcacavazamentos.com.br/'
];

export const PROPOSAL_GOALS = [
  { label: 'Autoridade (DA)', value: '45+', detail: 'Estratégia 100% Externa', icon: <ShieldCheck className="w-5 h-5 text-blue-500" /> },
  { label: 'Crescimento Est.', value: '+450%', detail: 'Em 12 meses', icon: <TrendingUp className="w-5 h-5 text-indigo-500" /> },
  { label: 'Sites Inclusos', value: '02 Domínios', detail: 'Gestão Única', icon: <Globe className="w-5 h-5 text-emerald-500" /> },
  { label: 'Mensalidade', value: 'R$ 3.000', detail: 'Valor Fixo 2026', icon: <DollarSign className="w-5 h-5 text-blue-500" /> },
];

export const SERVICES = [
  {
    title: 'Autoridade Off-Page',
    description: 'Foco total em conquistar links potentes para os 2 sites. O Google passará a ver seus domínios como as maiores referências de SP.',
    icon: <Zap className="w-6 h-6 text-blue-500" />
  },
  {
    title: 'Monitoramento de Cliques',
    description: 'Acompanhamos o comportamento real do usuário. Não focamos apenas em posição, mas em quem clica e chama no WhatsApp.',
    icon: <MousePointer2 className="w-6 h-6 text-indigo-500" />
  },
  {
    title: 'Expansão de Mercado',
    description: 'Sua presença digital cresce conforme a demanda. Se o público muda o jeito de buscar, nós mudamos a estratégia na hora.',
    icon: <Search className="w-6 h-6 text-emerald-500" />
  },
  {
    title: 'Inteligência Competitiva',
    description: 'Análise constante dos concorrentes para garantir que você sempre ocupe o espaço mais nobre da primeira página.',
    icon: <Target className="w-6 h-6 text-slate-500" />
  }
];

// Added monthly and total fields to match the Plan interface and fix type errors in components that use this array
export const PLANS = [
  {
    duration: 3,
    monthly: 3000,
    total: 9000,
    tag: 'Fase de Tração',
    features: ['Gestão dos 2 Sites', 'Backlinks Base', 'Relatórios Mensais', 'Suporte WhatsApp'],
    recommended: false
  },
  {
    duration: 6,
    monthly: 3000,
    total: 18000,
    tag: 'Aceleração Real',
    features: ['Gestão dos 2 Sites', 'Backlinks Premium', 'Monitoramento de Cliques', 'Expansão de Keywords', 'Prioridade Wanderson'],
    recommended: true
  },
  {
    duration: 12,
    monthly: 3000,
    total: 36000,
    tag: 'Dominância Total',
    features: ['Gestão dos 2 Sites', 'Autoridade Máxima', 'Consultoria de Mercado', 'Guest Posts Elite', 'Vaga Exclusiva na Rede'],
    recommended: false
  }
];

export const KEYWORD_POTENTIAL = [
  { term: 'caça vazamento são paulo', volume: '12.400', clickPotential: 'Forte', impact: 'Alto' },
  { term: 'empresa de caça vazamento sp', volume: '8.200', clickPotential: 'Médio', impact: 'Médio' },
  { term: 'caça vazamento zona sul', volume: '4.500', clickPotential: 'Forte', impact: 'Alto' },
  { term: 'detecção de vazamento 24h', volume: '3.800', clickPotential: 'Crítico', impact: 'Máximo' },
  { term: 'caça vazamento zona leste', volume: '3.100', clickPotential: 'Médio', impact: 'Forte' },
];

export const CHART_DATA = [
  { name: 'Mês 1', val: 200 },
  { name: 'Mês 2', val: 500 },
  { name: 'Mês 4', val: 1800 },
  { name: 'Mês 6', val: 3500 },
  { name: 'Mês 9', val: 4800 },
  { name: 'Mês 12', val: 6200 },
];
