import { UserType } from '@/components/formadorPage/types/user.types';

export function getUserTypeLabel(type: UserType): string {
  const labels: Record<UserType, string> = {
    'admin': 'Administrador',
    'formador': 'Formador',
    'client': 'Cliente',
    'socio': 'Sócio'
  };
  return labels[type] || type;
}

export function getUserTypeColor(type: UserType): string {
  const colors: Record<UserType, string> = {
    'admin': 'bg-purple-100 text-purple-800',
    'formador': 'bg-blue-100 text-blue-800',
    'client': 'bg-green-100 text-green-800',
    'socio': 'bg-yellow-100 text-yellow-800'
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
}

export function getUserStatusColor(status?: string): string {
  const colors: Record<string, string> = {
    'active': 'bg-green-100 text-green-800',
    'blocked': 'bg-red-100 text-red-800',
    'pending': 'bg-yellow-100 text-yellow-800'
  };
  return colors[status || 'active'] || 'bg-gray-100 text-gray-800';
}

export function getUserStatusLabel(status?: string): string {
  const labels: Record<string, string> = {
    'active': 'Ativo',
    'blocked': 'Bloqueado',
    'pending': 'Pendente'
  };
  return labels[status || 'active'] || status || 'Ativo';
}