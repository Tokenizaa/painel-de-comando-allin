import * as React from 'react';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Download,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { mockLeads, mockOrders } from '@/src/mockData';

const data = [
  { name: 'Seg', leads: 400, conv: 240 },
  { name: 'Ter', leads: 300, conv: 139 },
  { name: 'Qua', leads: 200, conv: 980 },
  { name: 'Qui', leads: 278, conv: 390 },
  { name: 'Sex', leads: 189, conv: 480 },
  { name: 'Sáb', leads: 239, conv: 380 },
  { name: 'Dom', leads: 349, conv: 430 },
];

const pieData = [
  { name: 'WhatsApp', value: 400 },
  { name: 'E-mail', value: 300 },
  { name: 'Orgânico', value: 300 },
  { name: 'Afiliados', value: 200 },
];

const COLORS = ['#0f172a', '#3b82f6', '#10b981', '#f59e0b'];

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  trend: 'up' | 'down';
  trendValue: string;
  icon: React.ElementType;
}

const StatCard = ({ title, value, trend, trendValue, colorClass }: { title: string, value: string, trend: 'up' | 'down', trendValue: string, colorClass: string }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
    <div className="flex justify-between items-start">
      <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest leading-none">{title}</p>
      <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-800/50", trend === 'up' ? "text-emerald-400" : "text-rose-400")}>
        {trend === 'up' ? '+' : '-'}{trendValue}
      </span>
    </div>
    <p className="text-2xl font-bold text-white mt-2 tracking-tight">{value}</p>
    <div className="w-full bg-slate-800 h-1 mt-3 rounded-full overflow-hidden">
      <div className={cn("h-full transition-all duration-500", colorClass)} style={{ width: '70%' }}></div>
    </div>
  </div>
);

export const Dashboard = () => {
  return (
    <div className="p-6 space-y-6 bg-slate-950">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Leads Totais" 
          value={mockLeads.length.toLocaleString()} 
          trend="up"
          trendValue="12%"
          colorClass="bg-indigo-500"
        />
        <StatCard 
          title="Taxa Conversão" 
          value="8.4%" 
          trend="up"
          trendValue="3.2%"
          colorClass="bg-emerald-500"
        />
        <StatCard 
          title="Ticket Médio" 
          value="R$ 1.240" 
          trend="up"
          trendValue="1.5%"
          colorClass="bg-blue-500"
        />
        <StatCard 
          title="Live Campanhas" 
          value="14" 
          trend="up"
          trendValue="Live"
          colorClass="bg-purple-500"
        />
      </div>

      {/* Operational Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl flex flex-col shadow-sm">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Pipeline de Leads Recentes</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-7 text-[10px] bg-slate-800 border-slate-700 text-slate-300 hover:text-white">
                <Filter className="w-3 h-3 mr-1" /> Filtrar
              </Button>
              <Button size="sm" className="h-7 text-[10px] bg-indigo-600 hover:bg-indigo-700 font-medium px-4">
                Exportar
              </Button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-950/50 text-slate-500 text-[10px] uppercase font-bold tracking-widest shrink-0">
                <tr>
                  <th className="px-4 py-3 border-b border-slate-800">Lead</th>
                  <th className="px-4 py-3 border-b border-slate-800">Status</th>
                  <th className="px-4 py-3 border-b border-slate-800 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="text-xs text-slate-300">
                {mockLeads.slice(0, 7).map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-800/50 group transition-colors">
                    <td className="px-4 py-3 border-b border-slate-800/50">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 bg-indigo-500/10 rounded-md flex items-center justify-center text-indigo-400 font-bold text-[10px] shrink-0">
                          {lead.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-white truncate text-[11px]">{lead.name}</p>
                          <p className="text-[9px] text-slate-500 truncate">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-b border-slate-800/50">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tighter",
                        lead.status === 'Qualified' ? "bg-emerald-500/10 text-emerald-400" : "bg-indigo-500/10 text-indigo-400"
                      )}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-b border-slate-800/50 text-right">
                      <button className="text-slate-500 hover:text-white transition-colors text-[10px] font-medium">Ver</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">Importações Ativas</h3>
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-slate-300 text-xs">Afiliados_Q4.xlsx</span>
                  <span className="text-indigo-400">78%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full" style={{ width: '78%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-slate-300 text-xs">Pedidos_Out.csv</span>
                  <span className="text-emerald-400">OK</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
            <Button className="w-full mt-6 py-2 h-9 bg-slate-800 hover:bg-slate-750 text-white text-xs rounded-lg border border-slate-700 font-semibold shadow-sm transition-all active:scale-[0.98]">
              Novo Processo
            </Button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Conversão WhatsApp</h3>
                <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
             </div>
             <div className="flex items-end gap-1.5 h-20 mb-4">
                {[40, 60, 55, 80, 45, 95, 70].map((h, i) => (
                  <div key={i} className={cn("flex-1 rounded-sm", i === 5 ? "bg-indigo-500" : "bg-slate-800 hover:bg-slate-700")} style={{ height: `${h}%` }}></div>
                ))}
             </div>
             <div className="flex justify-between items-center text-[9px] text-slate-500 font-bold px-1">
                <span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span className="text-indigo-400">S</span><span>D</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
