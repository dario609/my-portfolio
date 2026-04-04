import type { ContactInput } from "@/lib/validators/contact";

export interface ContactResponse {
  ok: boolean;
  message: string;
}

const CONTACT_REQUEST_TIMEOUT_MS = 15000;

export async function submitContactForm(payload: ContactInput): Promise<ContactResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), CONTACT_REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const data = (await response.json().catch(() => null)) as ContactResponse | null;

    if (!response.ok) {
      throw new Error(data?.message ?? "Something went wrong while sending your message.");
    }

    return data ?? { ok: true, message: "Message sent successfully." };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
