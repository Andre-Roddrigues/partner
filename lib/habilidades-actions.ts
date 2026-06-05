
// @/lib/habilidades-actions.ts
"use server"
import { getHeaders } from "./getToken";

const API_URL = 'https://backend-unimentors.unitec.ac.mz';

export interface Habilidade {
  id?: string;
  nome: string;
  descricao: string;
}

// Criar nova habilidade
export async function createHabilidade(habilidade: Omit<Habilidade, 'id'>): Promise<Habilidade> {
  try {
    const response = await fetch(`${API_URL}/habilidades`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(habilidade),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao criar habilidade');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Listar todas as habilidades
export async function getHabilidades(): Promise<Habilidade[]> {
  try {
    const response = await fetch(`${API_URL}/habilidades`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao buscar habilidades');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Buscar uma habilidade específica
export async function getHabilidade(id: string): Promise<Habilidade> {
  try {
    const response = await fetch(`${API_URL}/habilidades/${id}`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao buscar habilidade');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Atualizar habilidade
export async function updateHabilidade(id: string, habilidade: Partial<Habilidade>): Promise<Habilidade> {
  try {
    const response = await fetch(`${API_URL}/habilidades/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(habilidade),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao atualizar habilidade');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Deletar habilidade
export async function deleteHabilidade(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_URL}/habilidades/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao deletar habilidade');
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}