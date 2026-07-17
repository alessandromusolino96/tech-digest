import { z } from "zod";

export const newsletterSchema = z.object({
  name: z.string().trim().min(2, "Il nome deve avere almeno 2 caratteri"),
  email: z.string().trim().email("Inserisci un’email valida"),
  acceptUpdates: z.boolean().refine((value) => value === true, {
    message: "Devi accettare di ricevere aggiornamenti",
  }),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
