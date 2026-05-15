import * as React from 'react';
import { 
  Plus, 
  MessageSquare, 
  Send, 
  Users, 
  BarChart2, 
  MoreVertical,
  Play,
  Pause,
  Trash2,
  Calendar,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/src/components/ui/table';
import { mockCampaigns } from '@/src/mockData';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';

export const Campaigns = () => {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Running: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      Paused: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      Draft: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
      Completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    };
    return <Badge className={variants[status] || ""}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Campanhas WhatsApp</h1>
          <p className="text-gray-500">Gerencie seus envios em massa e automações de mensagem.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BarChart2 className="mr-2 h-4 w-4" /> Global Analytics
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" /> Nova Campanha
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg dark:bg-blue-900/20 dark:text-blue-400">
              <Send size={24}/>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Enviado</p>
              <h2 className="text-2xl font-bold">14.520</h2>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg dark:bg-emerald-900/20 dark:text-emerald-400">
              <MessageSquare size={24}/>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Respostas Totais</p>
              <h2 className="text-2xl font-bold">2.410</h2>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg dark:bg-purple-900/20 dark:text-purple-400">
              <Users size={24}/>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Leads Atingidos</p>
              <h2 className="text-2xl font-bold">12.800</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Campanhas Recentes</CardTitle>
          <CardDescription>Acompanhe o desempenho de cada disparo.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campanha</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Enviados</TableHead>
                <TableHead>Taxas (Abr/Res)</TableHead>
                <TableHead>Data Criação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCampaigns.map((camp) => (
                <TableRow key={camp.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 group">
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900 dark:text-zinc-50">{camp.name}</span>
                      <span className="text-xs text-gray-500 font-mono">#{camp.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(camp.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-medium">{camp.sentCount.toLocaleString('pt-BR')}</span>
                       <div className="w-12 h-1 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                         <div className="h-full bg-blue-500" style={{ width: camp.status === 'Running' ? '65%' : '100%' }}></div>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="bg-blue-50/50 text-blue-700 dark:bg-blue-900/10 dark:text-blue-300">
                        <Clock size={10} className="mr-1"/> {(camp.openRate * 100).toFixed(0)}%
                      </Badge>
                      <Badge variant="outline" className="bg-emerald-50/50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-300">
                        <MessageSquare size={10} className="mr-1"/> {(camp.replyRate * 100).toFixed(0)}%
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-gray-500">
                    {format(new Date(camp.createdAt), 'dd/MM/yyyy')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {camp.status === 'Running' ? (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-amber-500">
                          <Pause size={14} />
                        </Button>
                      ) : (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-500">
                          <Play size={14} />
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 opacity-0 group-hover:opacity-100">
                        <Trash2 size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Próximos Agendamentos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 dark:border-zinc-800">
                <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center">
                  <Calendar size={18} className="text-gray-500"/>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold italic text-gray-400">Sem agendamentos próximos.</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Message (Beta)</CardTitle>
            <CardDescription>Envie uma mensagem rápida para um segmento.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="p-8 border-2 border-dashed border-gray-100 dark:border-zinc-800 rounded-lg flex flex-col items-center justify-center text-center">
                <p className="text-sm font-medium">Selecione um segmento para começar</p>
                <Button variant="outline" size="sm" className="mt-4">Explorar Segmentos</Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
