import type { ContactInput } from "@/lib/validators/contact";

export interface ContactResponse {
  ok: boolean;
  message: string;
}

export async function submitContactForm(payload: ContactInput): Promise<ContactResponse> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = (await response.json().catch(() => null)) as ContactResponse | null;

  if (!response.ok) {
    throw new Error(data?.message ?? "Something went wrong while sending your message.");
  }

  return data ?? { ok: true, message: "Message sent successfully." };
}
