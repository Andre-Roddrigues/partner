// @/lib/getToken.ts
import { cookies } from "next/headers";

export function getAuthToken() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get("auth_token")?.value || null;
    
    if (!token) {
      console.warn("Token de autenticação não encontrado nos cookies");
    }
    
    return token;
  } catch (error) {
    console.error("Erro ao obter auth_token:", error);
    return null;
  }
}

export function getHeaders(contentType = false) {
  const token = getAuthToken();

  if (!token) {
    throw new Error('Token de autenticação não encontrado');
  }

  const headers: HeadersInit = {
    'Authorization': `Bearer ${token}`,
  };

  if (contentType) {
    headers['Content-Type'] = 'application/json';
  }

  return headers;
}