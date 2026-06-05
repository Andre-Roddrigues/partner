export type MentoriaStatus = 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled';

export interface MentoriaCategory {
  id: string;
  name: string;
  description?: string;
}

export interface MentoriaSession {
  id: string;
  date: Date;
  duration: number; // em minutos
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  meetingLink?: string;
}

export interface Mentoria {
  id: string;
  title: string;
  description: string;
  category: MentoriaCategory;
  mentorId: string;
  mentorName: string;
  mentorPhoto?: string;
  menteeId: string;
  menteeName: string;
  menteePhoto?: string;
  
  // Configurações
  type: 'individual' | 'group';
  maxParticipants?: number; // para mentorias em grupo
  price: number;
  currency: string;
  
  // Status e datas
  status: MentoriaStatus;
  startDate: Date;
  endDate?: Date;
  
  // Sessões
  totalSessions: number;
  completedSessions: number;
  sessions: MentoriaSession[];
  
  // Metadados
  tags: string[];
  skills: string[];
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  
  // Controle
  createdAt: Date;
  updatedAt: Date;
  
  // Stats
  averageRating?: number;
  totalReviews?: number;
}

export interface MentoriaFormData {
  title: string;
  description: string;
  categoryId: string;
  type: 'individual' | 'group';
  maxParticipants?: number;
  price: number;
  currency: string;
  startDate: Date;
  endDate?: Date;
  totalSessions: number;
  tags: string[];
  skills: string[];
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}