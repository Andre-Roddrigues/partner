'use server';

import { routes } from "@/config/routes";
import { cookies } from "next/headers";

interface TicketPayload {
  name: string;
  type: string;
  eventId: string;
  price: string;
  availableQuantity: string;
  expiresAt: string;
}

interface Benefit {
  name: string;
  description: string;
}

interface TicketBenefitsPayload {
  ticketId: string;
  benefits: Benefit[];
}

const BASE_URL = routes.backend_url_events;

// 🔒 Função interna para pegar o token do cookie
function getToken() {
  return cookies().get("auth_token")?.value || "";
}

export async function createTicket(data: TicketPayload) {
  try {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/tickets/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || "Erro ao criar ticket");
    }

    return await res.json();
  } catch (error: any) {
    console.error("Erro createTicket:", error.message);
    throw new Error(error.message);
  }
}

export async function addTicketBenefits(data: TicketBenefitsPayload) {
  try {
    const token = getToken();

    const res = await fetch(`${BASE_URL}/ticket-benefits/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || "Erro ao adicionar benefícios");
    }

    return await res.json();
  } catch (error: any) {
    console.error("Erro addTicketBenefits:", error.message);
    throw new Error(error.message);
  }
}
