import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().optional().or(z.literal("")),
  message: z.string().min(20, "Please share at least a few details.")
});

export type ContactInput = z.infer<typeof contactSchema>;
