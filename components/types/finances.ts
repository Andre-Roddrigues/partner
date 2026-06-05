export interface TicketBuyer {
  user: {
    id: string;
    nome: string;
    apelido: string;
    email: string;
    userType: string;
    contacto: string;
  };
  ticketPrice: number;
  ticketType: string;
  ticketCode: string;
}

export interface EventEarnings {
  event: {
    id: string;
    title: string;
  };
  totalValue: number;
  ticketsByType: Record<string, number>;
  buyers: TicketBuyer[];
}

export interface EarningsResponse {
  success: boolean;
  earnings: {
    success: boolean;
    totalEarnings: Record<string, EventEarnings>;
  };
}

export interface EarningsSummary {
  totalGeral: number;
  totalEventos: number;
  eventos: Array<{
    id: string;
    titulo: string;
    totalGanho: number;
    totalIngressos: number;
    ingressosPorTipo: Record<string, number>;
    compradores: TicketBuyer[];
  }>;
}