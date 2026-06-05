// components/types/salesadmin.ts

// Status de pagamento baseado no ENUM do banco
export type PaymentStatus = 
  | 'pending'      // Pendente
  | 'processing'   // Processando
  | 'confirmed'    // Confirmado
  | 'failed'       // Falhou
  | 'rejeited'     // Rejeitado (ajustar para 'rejected' se preferir)
  | 'canceled';    // Cancelado

// Métodos de pagamento baseado no ENUM do banco
export type PaymentMethod = 
  | 'tranference'  // Transferência
  | 'card'         // Cartão
  | 'mpesa'        // M-Pesa
  | 'emola';       // E-Mola

export interface Payment {
  id: string;              // char(36) UUID
  amount: number;          // double
  method: PaymentMethod;   // enum
  status: PaymentStatus;   // enum
  paymentDate?: Date;      // datetime
  itemName: string;        // varchar(255) - nome do item (ex: "Bilhete VIP")
  itemId: string;         // char(36) - ID do item (ticketId)
  entityId: string;       // char(36) - ID da entidade (userId)
  reference?: string;     // varchar(255) - referência do pagamento
  reason?: string;        // varchar(255) - motivo de rejeição/cancelamento
  createdAt: Date;
  updatedAt: Date;
  
  // Relacionamentos (opcionais)
  user?: {
    id: string;
    nome: string;
    apelido: string;
    email: string;
    contacto: string;
  };
  ticket?: {
    id: string;
    name: string;
    type: string;
    price: number;
    event?: {
      id: string;
      title: string;
      location: string;
      province: string;
    };
  };
}

// Status de venda
export type SaleStatus = 'pending' | 'completed' | 'cancelled' | 'refunded' | 'active' | 'used';

// Status de ticket
export type TicketStatus = 'active' | 'used' | 'expired' | 'cancelled';

export interface Sale {
  id: string;
  code: string;
  userId: string;
  ticketId: string;
  status: SaleStatus;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    nome: string;
    apelido: string;
    email: string;
    contacto: string;
    userType?: string;
  };
  ticket?: {
    id: string;
    name: string;
    type: string;
    price: number;
    status?: TicketStatus;
    expiresAt?: Date;
    event?: {
      id: string;
      title: string;
      location: string;
      province: string;
      description?: string;
      img?: string;
    };
  };
}

export interface PaymentResponse {
  success: boolean;
  message?: string;
  data: Payment[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PaymentStatistics {
  totalPayments: number;
  totalAmount: number;
  pendingPayments: number;
  pendingAmount: number;
  processingPayments: number;
  processingAmount: number;
  confirmedPayments: number;
  confirmedAmount: number;
  failedPayments: number;
  failedAmount: number;
  rejectedPayments: number;
  rejectedAmount: number;
  canceledPayments: number;
  canceledAmount: number;
}