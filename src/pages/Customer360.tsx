import * as React from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  ShoppingBag, 
  MessageSquare, 
  Tag, 
  Star,
  ExternalLink,
  Plus,
  Send,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { getCustomerProfile } from '@/src/mockData';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

export const Customer360 = () => {
  const profile = getCustomerProfile('lead-1'); // Mocking specific lead for view
  
  if (!profile) return <div>Lead não encontrado.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <ArrowLeft size={18} />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">{profile.lead.name}</h1>
            <Badge variant="outline" className="text-[10px] font-mono uppercase bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 border-blue-200 dark:border-blue-800">
              {profile.segment}
            </Badge>
          </div>
          <p className="text-sm text-gray-500 font-mono">ID: {profile.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Ações em Lote</Button>
          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white border-none">
            <MessageCircle className="mr-2 h-4 w-4" /> Abrir WhatsApp
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gray-50/50 dark:bg-zinc-900/50 border-b border-gray-100 dark:border-zinc-800">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Star size={14} className="text-amber-500 fill-amber-500" /> Lead Score: {profile.lead.score}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">E-mail</p>
                <div className="flex items-center justify-between group">
                  <span className="text-sm font-medium">{profile.lead.email}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100"><ExternalLink size={12}/></Button>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Telefone</p>
                <div className="flex items-center justify-between group">
                  <span className="text-sm font-medium">{profile.lead.phone}</span>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 text-[9px]">VALIDADO</Badge>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Localização</p>
                <span className="text-sm font-medium">São Paulo, SP</span>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Origem</p>
                <Badge variant="outline" className="text-xs">{profile.lead.source}</Badge>
              </div>
              <div className="pt-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Tags</p>
                <div className="flex flex-wrap gap-1">
                  {profile.lead.tags.map(t => <Badge key={t} className="text-[10px]">{t}</Badge>)}
                  <Button variant="outline" size="sm" className="h-5 px-1.5 text-[9px] border-dashed"><Plus size={10} className="mr-1"/> Adicionar</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Resumo Financeiro</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Lifetime Value</span>
                <span className="font-bold">R$ {profile.lifetimeValue.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Total Pedidos</span>
                <span className="font-bold">{profile.orders.length}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Ticket Médio</span>
                <span className="font-bold">R$ {(profile.lifetimeValue / (profile.orders.length || 1)).toLocaleString('pt-BR')}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-transparent border-b border-gray-100 dark:border-zinc-800 w-full justify-start rounded-none h-auto p-0 gap-6">
              <TabsTrigger 
                value="overview" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 dark:data-[state=active]:border-zinc-50 data-[state=active]:bg-transparent shadow-none px-0 pb-2 h-auto"
              >
                Visão Geral
              </TabsTrigger>
              <TabsTrigger 
                value="orders" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 dark:data-[state=active]:border-zinc-50 data-[state=active]:bg-transparent shadow-none px-0 pb-2 h-auto"
              >
                Pedidos Detalhados
              </TabsTrigger>
              <TabsTrigger 
                value="timeline" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 dark:data-[state=active]:border-zinc-50 data-[state=active]:bg-transparent shadow-none px-0 pb-2 h-auto"
              >
                Timeline de Atividades
              </TabsTrigger>
              <TabsTrigger 
                value="automation" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-gray-900 dark:data-[state=active]:border-zinc-50 data-[state=active]:bg-transparent shadow-none px-0 pb-2 h-auto"
              >
                Automações
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/20">
                  <CardHeader className="pb-2">
                    <CardDescription className="text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">Última Interação</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium">WhatsApp: Campanha de Recuperação</p>
                    <p className="text-xs text-emerald-600 mt-1">Aberta há 15 minutos • Clicou no link</p>
                  </CardContent>
                </Card>
                <Card className="border-blue-100 dark:border-blue-900/30 bg-blue-50/20">
                  <CardHeader className="pb-2">
                    <CardDescription className="text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">Próximo Passo Recomendado</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium">Enviar Cupom Reativação</p>
                    <p className="text-xs text-blue-600 mt-1">Lead não compra há 45 dias.</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Histórico de Pedidos</CardTitle>
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nº Pedido</TableHead>
                      <TableHead>Data</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {profile.orders.map(order => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-xs">{order.id}</TableCell>
                        <TableCell className="text-xs text-gray-500">{format(new Date(order.createdAt), 'dd/MM/yyyy')}</TableCell>
                        <TableCell className="font-bold">R$ {order.amount.toLocaleString('pt-BR')}</TableCell>
                        <TableCell>
                          <Badge variant={order.status === 'Paid' ? 'default' : 'secondary'} className={order.status === 'Paid' ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none" : ""}>
                            {order.status === 'Paid' ? 'Pago' : 'Pendente'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="pt-6">
              <div className="relative space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-gray-100 dark:before:bg-zinc-800">
                {profile.activityHistory.map((act) => (
                  <div key={act.id} className="relative pl-8 group">
                    <div className={cn(
                      "absolute left-0 top-1 w-5 h-5 rounded-full border-2 border-white dark:border-zinc-950 flex items-center justify-center z-10",
                      act.type === 'whatsapp' ? "bg-green-500 text-white" : 
                      act.type === 'order' ? "bg-blue-500 text-white" : "bg-gray-400 text-white"
                    )}>
                      {act.type === 'whatsapp' ? <MessageSquare size={10} /> : <Clock size={10} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold">{act.title}</span>
                        <span className="text-[10px] text-gray-400 px-1.5 py-0.5 bg-gray-50 dark:bg-zinc-900 rounded uppercase font-bold tracking-wider">
                          {format(new Date(act.timestamp), 'dd MMM, HH:mm')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">{act.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="automation" className="pt-6">
              <div className="grid gap-4">
                {[
                  { name: 'Régua de Boas-vindas', active: true, desc: 'Acionado em novos leads' },
                  { name: 'Recuperação de Carrinho', active: true, desc: 'Acionado após 30min de inatividade' },
                  { name: 'Upsell de Produto', active: false, desc: 'Acionado após 1ª compra' },
                ].map((auto, i) => (
                  <Card key={i} className="group hover:border-gray-300 dark:hover:border-zinc-700 transition-all cursor-pointer">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", auto.active ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-gray-400")}>
                          {auto.active ? <CheckCircle2 size={24}/> : <AlertCircle size={24}/>}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{auto.name}</p>
                          <p className="text-xs text-gray-500">{auto.desc}</p>
                        </div>
                      </div>
                      <Badge variant={auto.active ? 'default' : 'secondary'}>
                        {auto.active ? 'Ativa' : 'Pausada'}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </motion.div>
  );
};
