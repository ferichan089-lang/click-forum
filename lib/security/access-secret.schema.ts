import { z } from "zod";
import {
  shapeAccessPhrase,
  validateAccessPhrasePolicy,
  L1_ACCESS_PHRASE_MIN_CHARS,
  L1_ACCESS_PHRASE_MAX_CHARS,
} from "./l1-access-shaping";

/**
 * Schema Zod: aplica shaping y política anti-repetición / longitud.
 * Uso en formularios React Hook Form + zodResolver.
 */
export const accessPhraseSchema = z
  .string()
  .min(1, "Introduce una frase de acceso.")
  .transform((raw) => shapeAccessPhrase(raw))
  .superRefine((shaped, ctx) => {
    const { ok, errors } = validateAccessPhrasePolicy(shaped);
    if (!ok) {
      for (const msg of errors) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: msg });
      }
    }
  })
  .transform((shaped) => shaped.value);

export type AccessPhraseInput = z.infer<typeof accessPhraseSchema>;

/** Schema más estricto: exige rango explícito antes del shaping (opcional). */
export const accessPhraseRawSchema = z
  .string()
  .min(L1_ACCESS_PHRASE_MIN_CHARS)
  .max(L1_ACCESS_PHRASE_MAX_CHARS * 2); // entrada bruta puede ser más larga antes de trim
