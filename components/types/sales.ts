// components/types/sales.ts
export type TicketStatus = 'active' | 'used' | 'expired' | 'cancelled';

export interface Sale {
  id: string;
  code: string;
  userId: string;
  user: {
    id: string;
    nome: string;
    apelido: string;
    email: string;
    userType: UserType;
    contacto: string;
  };
  ticket: {
    id: string;
    name: string;
    type: TicketType;
    price: number;
    status: TicketStatus;  // Aqui está a definição correta
    expiresAt: string | Date;
    eventId: string;
    event: {
      id: string;
      title: string;
      description: string;
      location: string;
      img: string;
      province: string;
    };
  } | null;
}

export type UserType = 'associado' | 'organizador' | 'admin';
export type TicketType = 'normal' | 'vip' | 'early_bird' | 'general';

export interface SalesResponse {
  success: boolean;
  itemsWithUsers: Sale[];
}

// Mantendo os tipos antigos para compatibilidade, mas ajustando conforme necessário
export interface TicketSale {
  id: string;
  code: string;
  ticketId: string;
  ticketName: string;
  ticketType: TicketType;
  price: number;
  quantity?: number; // Opcional, pois no JSON cada item é um ticket individual
  subtotal?: number; // Opcional
  ticketCodes?: string[]; // Opcional, pois cada item tem um único code
  event: {
    id: string;
    title: string;
    location: string;
    img: string;
    province: string;
  };
  user: {
    id: string;
    nome: string;
    apelido: string;
    email: string;
    contacto: string;
  };
}

// Atualizando PaymentInfo para refletir possíveis métodos de pagamento
export interface PaymentInfo {
  method: 'mpesa' | 'card' | 'cash' | 'bank_transfer' | 'free' | 'other';
  transactionId?: string;
  reference?: string;
  status: PaymentStatus;
  paidAt?: Date;
}

export type SaleStatus = 'completed' | 'pending' | 'cancelled' | 'refunded' | 'active' | 'used';
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded' | 'free';

// Atualizando SalesSummary para incluir métricas baseadas nos novos dados
export interface SalesSummary {
  totalSales: number;
  totalRevenue: number;
  totalTicketsSold: number;
  averageTicketPrice: number;
  pendingSales: number;
  completedSales: number;
  activeTickets: number;
  usedTickets: number;
}

export interface EventSales {
  eventId: string;
  eventTitle: string;
  totalSales: number;
  totalRevenue: number;
  ticketsSold: number;
  availableTickets: number;
}