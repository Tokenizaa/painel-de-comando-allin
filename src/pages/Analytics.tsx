import * as React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell,
  PieChart,
  Pie,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { 
  Filter, 
  Download, 
  Calendar, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target,
  ArrowUpRight,
  Map
} from 'lucide-react';

const revenueData = [
  { month: 'Jan', rev: 45000, ltv: 1200 },
  { month: 'Fev', rev: 52000, ltv: 1350 },
  { month: 'Mar', rev: 48000, ltv: 1100 },
  { month: 'Abr', rev: 61000, ltv: 1580 },
  { month: 'Mai', rev: 55000, ltv: 1420 },
  { month: 'Jun', rev: 67000, ltv: 1650 },
];

const segmentData = [
  { name: 'VIP', count: 120, revenue: 450000 },
  { name: 'Fiel', count: 450, revenue: 320000 },
  { name: 'Ocasional', count: 1200, revenue: 150000 },
  { name: 'Inativo', count: 2400, revenue: 10000 },
];

const COLORS = ['#0f172a', '#3b82f6', '#10b981', '#f59e0b'];

export const Analytics = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics Comercial</h1>
          <p className="text-gray-500">Inteligência de dados para tomada de decisão estratégica.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" /> Filtros Avançados
          </Button>
          <Button size="sm">
            <Download className="mr-2 h-4 w-4" /> Relatório Completo
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Taxa de Conversão</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold">12.4%</h3>
              <Badge className="bg-emerald-100 text-emerald-700">+2.1%</Badge>
            </div>
            <div className="mt-4 h-1 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
               <div className="h-full bg-emerald-500 w-[12.4%]"></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Custo por Lead (CPL)</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold">R$ 4,12</h3>
              <Badge className="bg-emerald-100 text-emerald-700">-12%</Badge>
            </div>
            <div className="mt-4 h-1 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
               <div className="h-full bg-blue-500 w-[45%]"></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">ROI Campanhas</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold">4.2x</h3>
              <Badge className="bg-emerald-100 text-emerald-700">+0.5x</Badge>
            </div>
            <div className="mt-4 h-1 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
               <div className="h-full bg-purple-500 w-[80%]"></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-500 font-bold uppercase mb-1">Churn Rate</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold">2.1%</h3>
              <Badge variant="secondary" className="text-amber-700 border-amber-200 bg-amber-50">+0.2%</Badge>
            </div>
            <div className="mt-4 h-1 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
               <div className="h-full bg-amber-500 w-[2.1%]"></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Crescimento de Receita vs LTV</CardTitle>
            <CardDescription>Comparativo semestral de geração de valor.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="rev" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                <Area type="monotone" dataKey="ltv" stroke="#0f172a" fill="#0f172a" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Composição de Receita por Segmento</CardTitle>
            <CardDescription>Qual fatia da base gera mais valor para o negócio.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segmentData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12}} width={80} />
                <Tooltip />
                <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
                  {segmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Distribuição Geográfica de Pedidos</CardTitle>
          <CardDescription>Concentração de clientes por região.</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
           <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 w-full bg-gray-50 dark:bg-zinc-900 rounded-xl h-64 flex items-center justify-center border border-gray-100 dark:border-zinc-800">
                 <div className="text-center group">
                    <Map className="w-12 h-12 text-gray-300 mx-auto mb-2 group-hover:text-blue-500 transition-colors" />
                    <p className="text-sm font-medium text-gray-500">Mapa de Calor (Integração Google Maps necessária)</p>
                    <Button variant="link" size="sm">Habilitar Visualização</Button>
                 </div>
              </div>
              <div className="w-full md:w-64 space-y-4">
                 {[
                   { name: 'São Paulo', val: 45 },
                   { name: 'Rio de Janeiro', val: 22 },
                   { name: 'Minas Gerais', val: 15 },
                   { name: 'Paraná', val: 8 },
                   { name: 'Distrito Federal', val: 5 },
                 ].map((loc, i) => (
                   <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                         <span>{loc.name}</span>
                         <span>{loc.val}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                         <div className="h-full bg-blue-500" style={{ width: `${loc.val}%` }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </CardContent>
      </Card>
    </div>
  );
};
