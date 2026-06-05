import { CheckCircle, Clock, XCircle, Calendar } from 'lucide-react';
import { ReactNode } from 'react';
import { EventStatus } from '@/components/types/eventstypes'; // Importe o tipo

export interface StatusConfig {
  bg: string;
  text: string;
  icon: ReactNode;
  label: string;
}

export const getStatusConfig = (status: EventStatus): StatusConfig => {
  switch (status) {
    case 'published':
      return {
        bg: 'bg-gradient-to-r from-green-500 to-emerald-600',
        text: 'text-white',
        icon: <CheckCircle size={16} />,
        label: 'Publicado'
      };
    case 'pendent':
      return {
        bg: 'bg-gradient-to-r from-amber-500 to-orange-500',
        text: 'text-white',
        icon: <Clock size={16} />,
        label: 'Pendente'
      };
    case 'denied':
      return {
        bg: 'bg-gradient-to-r from-red-500 to-rose-600',
        text: 'text-white',
        icon: <XCircle size={16} />,
        label: 'Negado'
      };
    case 'expired':
      return {
        bg: 'bg-gradient-to-r from-gray-500 to-slate-600',
        text: 'text-white',
        icon: <Calendar size={16} />,
        label: 'Expirado'
      };
    default:
      return {
        bg: 'bg-gradient-to-r from-gray-400 to-slate-500',
        text: 'text-white',
        icon: <Clock size={16} />,
        label: 'Desconhecido'
      };
  }
};