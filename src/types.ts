export type LeadStatus = 'New' | 'Qualified' | 'Attempted' | 'Contacted' | 'Converted' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  status: LeadStatus;
  score: number;
  tags: string[];
  lastContactAt: string;
  createdAt: string;
  source: string;
}

export interface Order {
  id: string;
  leadId: string;
  customerName: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Cancelled' | 'Refunded';
  paymentMethod: string;
  products: OrderItem[];
  createdAt: string;
  city: string;
  state: string;
}

export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'Draft' | 'Running' | 'Paused' | 'Completed';
  sentCount: number;
  openRate: number;
  replyRate: number;
  createdAt: string;
}

export interface CustomerProfile {
  id: string;
  lead: Lead;
  orders: Order[];
  lifetimeValue: number;
  segment: 'VIP' | 'Regular' | 'At Risk' | 'New';
  activityHistory: Activity[];
}

export interface Activity {
  id: string;
  type: 'email' | 'call' | 'whatsapp' | 'order' | 'note';
  title: string;
  description: string;
  timestamp: string;
}
