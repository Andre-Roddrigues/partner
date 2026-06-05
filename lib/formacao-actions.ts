// lib/formacao-actions.ts
'use server';

import { getAuthToken } from "./getToken";


const API_URL = 'https://backend-unimentors.unitec.ac.mz';

export interface Formacao {
  id?: string;
  nome: string;
  instituicao: string;
  ano_conclusao: number;
  comprovativo_url: string;
}

// helper interno
function getHeaders(contentType = false) {
  const token = getAuthToken();

  if (!token) {
    throw new Error('Token de autenticação não encontrado');
  }

  return {
    ...(contentType && { 'Content-Type': 'application/json' }),
    'Authorization': `Bearer ${token}`,
  };
}

// Criar nova formação
export async function createFormacao(
  formacao: Omit<Formacao, 'id'>
): Promise<Formacao> {
  const response = await fetch(`${API_URL}/formacoes`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(formacao),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro ao criar formação');
  }

  return response.json();
}

// Listar todas as formações
export async function getFormacoes(): Promise<Formacao[]> {
  const response = await fetch(`${API_URL}/formacoes`, {
    method: 'GET',
    headers: getHeaders(),
    cache: 'no-store',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro ao buscar formações');
  }

  return response.json();
}

// Buscar formação por ID
export async function getFormacao(id: string): Promise<Formacao> {
  const response = await fetch(`${API_URL}/formacoes/${id}`, {
    method: 'GET',
    headers: getHeaders(),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro ao buscar formação');
  }

  return response.json();
}

// Atualizar formação
export async function updateFormacao(
  id: string,
  formacao: Partial<Formacao>
): Promise<Formacao> {
  const response = await fetch(`${API_URL}/formacoes/${id}`, {
    method: 'PUT',
    headers: getHeaders(true),
    body: JSON.stringify(formacao),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro ao atualizar formação');
  }

  return response.json();
}

// Deletar formação
export async function deleteFormacao(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/formacoes/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erro ao deletar formação');
  }
}
