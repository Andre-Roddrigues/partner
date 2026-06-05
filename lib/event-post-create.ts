"use server";

import { cookies } from "next/headers";

export async function createEvent(formData: FormData) {
  try {
    const token = cookies().get("auth_token")?.value;

    const response = await fetch(
      "https://backend-eventos.unitec.academy/events/create",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const result = await response.json();
    console.log("API Response:", result);

    if (result.success && result.data?.data) {
      return {
        success: true,
        data: {
          id: result.data.data.id,
        },
      };
    }

    return result;
  } catch (error) {
    console.error("Error creating event:", error);
    return { success: false, message: "Erro ao criar evento" };
  }
}
