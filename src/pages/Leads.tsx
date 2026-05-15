import * as React from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Plus, 
  Download, 
  Tag, 
  Mail, 
  Phone, 
  MessageCircle,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { Card, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/src/components/ui/table';
import { Badge } from '@/src/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/src/components/ui/dropdown-menu';
import { mockLeads } from '@/src/mockData';
import { Lead } from '@/src/types';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';

interface LeadsProps {
  onSelectLead: (id: string) => void;
}

export const Leads = ({ onSelectLead }: LeadsProps) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [leads, setLeads] = React.useState<Lead[]>(mockLeads);
  
  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusChange = (leadId: string, newStatus: Lead['status']) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const getStatusBadge = (status: Lead['status']) => {
    const variants: Record<string, string> = {
      New: "bg-indigo-500/10 text-indigo-400 border-none",
      Qualified: "bg-emerald-500/10 text-emerald-400 border-none",
      Attempted: "bg-amber-500/10 text-amber-400 border-none",
      Contacted: "bg-purple-500/10 text-purple-400 border-none",
      Converted: "bg-emerald-600/20 text-emerald-300 border-none",
      Lost: "bg-slate-800/50 text-slate-400 border-none",
    };
    return <Badge className={cn("text-[10px] font-bold uppercase tracking-tighter px-2 h-5", variants[status] || "")}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6 bg-slate-950">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white mb-1">Gestão de Leads</h1>
          <p className="text-[11px] text-slate-500 uppercase tracking-widest font-medium">Captação em tempo real</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 bg-slate-900 border-slate-800 text-[11px] text-slate-300">
            <Download className="mr-2 h-3.5 w-3.5" /> Exportar
          </Button>
          <Button size="sm" className="h-8 bg-indigo-600 hover:bg-indigo-700 text-[11px] text-white font-semibold">
            <Plus className="mr-2 h-3.5 w-3.5" /> Novo Lead
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input 
            placeholder="Buscar por nome, email, telefone..." 
            className="pl-10 h-9 bg-slate-900 border-slate-800 text-xs text-white" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 bg-slate-900 border-slate-800 text-slate-400 text-xs">
            <Filter className="mr-2 h-3.5 w-3.5" /> Filtros
          </Button>
          <Button variant="outline" size="sm" className="h-9 bg-slate-900 border-slate-800 text-slate-400 text-xs">
            <Tag className="mr-2 h-3.5 w-3.5" /> Tags
          </Button>
        </div>
      </div>

      <Card className="bg-slate-900 border-slate-800 shadow-none overflow-hidden rounded-xl">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-950/50">
              <TableRow className="hover:bg-transparent border-slate-800">
                <TableHead className="w-12 px-4"><Input type="checkbox" className="h-3 w-3 bg-slate-900 border-slate-700" /></TableHead>
                <TableHead className="text-[10px] text-slate-500 uppercase font-bold tracking-widest py-3">Lead</TableHead>
                <TableHead className="text-[10px] text-slate-500 uppercase font-bold tracking-widest py-3">Status</TableHead>
                <TableHead className="text-[10px] text-slate-500 uppercase font-bold tracking-widest py-3">Score</TableHead>
                <TableHead className="text-[10px] text-slate-500 uppercase font-bold tracking-widest py-3">Tags</TableHead>
                <TableHead className="text-[10px] text-slate-500 uppercase font-bold tracking-widest py-3">Último Contato</TableHead>
                <TableHead className="text-[10px] text-slate-500 uppercase font-bold tracking-widest py-3 text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.slice(0, 15).map((lead) => (
                <TableRow key={lead.id} className="cursor-pointer group hover:bg-slate-800/50 border-slate-800 transition-colors" onClick={() => onSelectLead(lead.id)}>
                  <TableCell className="px-4" onClick={(e) => e.stopPropagation()}>
                    <Input type="checkbox" className="h-3 w-3 bg-slate-900 border-slate-700" />
                  </TableCell>
                  <TableCell className="py-2">
                    <div className="flex flex-col">
                      <span className="font-semibold text-white group-hover:text-indigo-400 transition-colors flex items-center gap-1.5 text-sm">
                        {lead.name} <ExternalLink size={10} className="text-slate-500" />
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">{lead.email}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-2" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-1 group/status focus:outline-none">
                          {getStatusBadge(lead.status)}
                          <ChevronDown size={10} className="text-slate-500 opacity-0 group-hover/status:opacity-100 transition-opacity" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="bg-slate-900 border-slate-800 text-slate-300">
                        {(['New', 'Qualified', 'Attempted', 'Contacted', 'Converted', 'Lost'] as Lead['status'][]).map((status) => (
                          <DropdownMenuItem 
                            key={status} 
                            onClick={() => handleStatusChange(lead.id, status)}
                            className="text-[10px] uppercase font-bold tracking-tighter hover:bg-slate-800 focus:bg-slate-800"
                          >
                            {status}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  <TableCell className="py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-slate-800 rounded-full h-1 overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-700",
                            lead.score > 70 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : 
                            lead.score > 40 ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" : 
                            "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]"
                          )} 
                          style={{ width: `${lead.score}%` }} 
                        />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">{lead.score}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-2">
                    <div className="flex gap-1 flex-wrap max-w-[120px]">
                      {lead.tags.map(tag => (
                        <Badge key={tag} className="bg-slate-800 border-none text-[9px] px-1 py-0 text-slate-400 font-normal">{tag}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="py-2 text-[10px] text-slate-400 font-medium font-mono uppercase">
                    {format(new Date(lead.lastContactAt), 'dd/MM · HH:mm')}
                  </TableCell>
                  <TableCell className="py-2 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-slate-800">
                        <MessageCircle size={14} className="text-emerald-500" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-white hover:bg-slate-800">
                        <MoreVertical size={14} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="flex items-center justify-between px-2 pb-4">
        <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Mostrando 15 de {filteredLeads.length} registros</p>
        <div className="flex gap-1.5 font-bold">
          <Button variant="outline" size="sm" className="h-7 text-[10px] bg-slate-900 border-slate-800 text-slate-400 disabled:opacity-20" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="h-7 text-[10px] bg-slate-900 border-slate-800 text-slate-300">Next</Button>
        </div>
      </div>
    </div>
  );
};
