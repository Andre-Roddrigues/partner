// last-event.ts
export interface EventTicket {
  id: string;
  name: string;
  type: string;
  availableQuantity: number;
  price: number;
  lastDayPayment: string | null;
  benefits: Array<{
    id: string;
    name: string;
    description: string;
    icon: string | null;
  }>;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  capacity: string;
  startDate: string;
  endDate: string;
  province: string;
  location: string;
  img: string;
  categoryId: string;
  organizerId: string;
  category: {
    id: string;
    name: string;
  };
  tickets: EventTicket[];
}

interface ApiResponse {
  success: boolean;
  events: Event[];
}

export async function getLatestEvents(limit: number = 20): Promise<Event[]> {
  try {
    const response = await fetch('https://backend-eventos.unitec.academy/events', {
      next: { revalidate: 3600 }, // Revalida a cada hora
    });
    
    if (!response.ok) {
      throw new Error('Erro ao carregar eventos');
    }
    
    const data: ApiResponse = await response.json();
    
    if (!data.success) {
      throw new Error('API retornou erro');
    }
    
    // Ordena por data de início (mais recentes primeiro)
    const sortedEvents = [...data.events].sort((a, b) => 
      new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    );
    
    return sortedEvents.slice(0, limit);
  } catch (error) {
    console.error('Erro ao buscar eventos:', error);
    return [];
  }
}

export async function getUpcomingEvents(limit: number = 20): Promise<Event[]> {
  try {
    const events = await getLatestEvents(limit);
    const now = new Date();
    
    // Filtra apenas eventos futuros
    return events.filter(event => new Date(event.startDate) > now);
  } catch (error) {
    console.error('Erro ao buscar eventos futuros:', error);
    return [];
  }
}

export function formatEventDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getLowestTicketPrice(tickets: EventTicket[]): number {
  if (!tickets || tickets.length === 0) return 0;
  return Math.min(...tickets.map(ticket => ticket.price));
}

export function formatPrice(price: number): string {
  return price.toLocaleString('pt-BR');
}