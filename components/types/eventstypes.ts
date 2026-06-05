export type EventStatus = 'pendent' | 'published' | 'denied' | 'expired';

export interface Benefit {
  id: string;
  name: string;
  description: string;
  icon: string | null;
}

export interface Ticket {
  id: string;
  name: string;
  type: string;
  availableQuantity: number;
  price: number;
  lastDayPayment: string | null; 
  benefits: Benefit[];
}

export interface Category {
  id: string;
  name: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'online' | 'presencial' | 'Presencial'; 
  startDate: string;
  endDate: string;
  province: string;
  location: string;
  capacity: string;
  img: string;
  status: EventStatus;
  categoryId: string;
  organizerId: string;
  category?: Category;
  tickets: Ticket[];
  updatedAt?: string;
  createdAt?: string;
}

export interface ApiEventsResponse {
  success: boolean;
  events: Event[];
}

export interface EventsResponse {
  success: boolean;
  message: string;
  data: Event[];
}