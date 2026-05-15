import { Lead, Order, Campaign, CustomerProfile } from './types';
import { subDays, formatISO } from 'date-fns';

const statuses: Lead['status'][] = ['New', 'Qualified', 'Attempted', 'Contacted', 'Converted', 'Lost'];
const sources = ['Google Ads', 'Affiliate - Hotmart', 'LinkedIn', 'Referral', 'Organic'];
const states = ['SP', 'RJ', 'MG', 'RS', 'PR', 'BA', 'PE', 'SC'];

export const mockLeads: Lead[] = Array.from({ length: 50 }).map((_, i) => ({
  id: `lead-${i + 1}`,
  name: `Lead ${i + 1}`,
  email: `lead${i + 1}@example.com`,
  phone: `+55 11 9${Math.floor(Math.random() * 90000000 + 10000000)}`,
  company: Math.random() > 0.5 ? `Empresa ${i + 1} S.A.` : undefined,
  status: statuses[Math.floor(Math.random() * statuses.length)],
  score: Math.floor(Math.random() * 100),
  tags: [Math.random() > 0.5 ? 'VIP' : 'Interessado', Math.random() > 0.7 ? 'Alta Prioridade' : 'Morno'],
  lastContactAt: formatISO(subDays(new Date(), Math.floor(Math.random() * 10))),
  createdAt: formatISO(subDays(new Date(), Math.floor(Math.random() * 30))),
  source: sources[Math.floor(Math.random() * sources.length)],
}));

export const mockOrders: Order[] = Array.from({ length: 120 }).map((_, i) => ({
  id: `order-${1000 + i}`,
  leadId: `lead-${Math.floor(Math.random() * 50) + 1}`,
  customerName: `Lead ${Math.floor(Math.random() * 50) + 1}`,
  amount: Math.floor(Math.random() * 5000) + 500,
  status: Math.random() > 0.2 ? 'Paid' : 'Pending',
  paymentMethod: Math.random() > 0.5 ? 'Credit Card' : 'Pix',
  products: [
    { sku: 'PROD-A', name: 'Software License', quantity: 1, price: 1000 },
    { sku: 'PROD-B', name: 'Onboarding Fee', quantity: 1, price: 500 }
  ],
  createdAt: formatISO(subDays(new Date(), Math.floor(Math.random() * 60))),
  city: 'São Paulo',
  state: states[Math.floor(Math.random() * states.length)],
}));

export const mockCampaigns: Campaign[] = [
  { id: 'camp-1', name: 'Boas-vindas Afiliados Outubro', status: 'Running', sentCount: 1250, openRate: 0.65, replyRate: 0.12, createdAt: formatISO(subDays(new Date(), 5)) },
  { id: 'camp-2', name: 'Reativação Leads Frios', status: 'Paused', sentCount: 850, openRate: 0.42, replyRate: 0.05, createdAt: formatISO(subDays(new Date(), 15)) },
  { id: 'camp-3', name: 'Lançamento Produto X', status: 'Draft', sentCount: 0, openRate: 0, replyRate: 0, createdAt: formatISO(subDays(new Date(), 1)) },
  { id: 'camp-4', name: 'Campanha Retenção Q3', status: 'Completed', sentCount: 3400, openRate: 0.78, replyRate: 0.18, createdAt: formatISO(subDays(new Date(), 45)) },
];

export const getCustomerProfile = (leadId: string): CustomerProfile | undefined => {
  const lead = mockLeads.find(l => l.id === leadId);
  if (!lead) return undefined;

  const orders = mockOrders.filter(o => o.leadId === leadId);
  const ltv = orders.reduce((sum, o) => sum + (o.status === 'Paid' ? o.amount : 0), 0);

  return {
    id: lead.id,
    lead,
    orders,
    lifetimeValue: ltv,
    segment: ltv > 5000 ? 'VIP' : ltv > 1000 ? 'Regular' : 'New',
    activityHistory: [
      { id: 'act-1', type: 'whatsapp', title: 'Mensagem enviada', description: 'Template de boas-vindas enviado via bot.', timestamp: formatISO(subDays(new Date(), 1)) },
      { id: 'act-2', type: 'order', title: 'Pedido realizado', description: `Pedido #${orders[0]?.id || '123'} no valor de R$ ${orders[0]?.amount || '0'}`, timestamp: formatISO(subDays(new Date(), 2)) },
      { id: 'act-3', type: 'note', title: 'Observação interna', description: 'Cliente interessado no plano enterprise.', timestamp: formatISO(subDays(new Date(), 5)) },
    ]
  };
};
