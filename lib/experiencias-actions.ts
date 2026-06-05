// @/lib/experiencias-actions.ts

"use server"
import { getHeaders } from "./getToken";

const API_URL = 'https://backend-unimentors.unitec.ac.mz';

export interface Experiencia {
  id?: string;
  cargo: string;
  empresa: string;
  local: string;
  descricao: string;
  ano_inicio: number;
  ano_fim: number;
}

// Criar nova experiência
export async function createExperiencia(experiencia: Omit<Experiencia, 'id'>): Promise<Experiencia> {
  try {
    const response = await fetch(`${API_URL}/experiencias`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(experiencia),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao criar experiência');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Listar todas as experiências
export async function getExperiencias(): Promise<Experiencia[]> {
  try {
    const response = await fetch(`${API_URL}/experiencias`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao buscar experiências');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Buscar uma experiência específica
export async function getExperiencia(id: string): Promise<Experiencia> {
  try {
    const response = await fetch(`${API_URL}/experiencias/${id}`, {
      method: 'GET',
      headers: getHeaders(),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao buscar experiência');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Atualizar experiência
export async function updateExperiencia(id: string, experiencia: Partial<Experiencia>): Promise<Experiencia> {
  try {
    const response = await fetch(`${API_URL}/experiencias/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(experiencia),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao atualizar experiência');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}

// Deletar experiência
export async function deleteExperiencia(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_URL}/experiencias/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
      cache: 'no-store'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao deletar experiência');
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes('Token')) {
      throw new Error('Faça login novamente para continuar');
    }
    throw error;
  }
}