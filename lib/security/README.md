# Seguridad — shaping de datos de acceso (referencia L1)

## Qué hace este módulo

- **Normaliza** la entrada (Unicode NFC, sin caracteres de control, espacios colapsados).
- **Limita longitud** (`L1_ACCESS_PHRASE_MAX_CHARS`) para evitar abusos y buffers excesivos.
- **Referencia “L1”**: `L1_SYMMETRIC_KEY_BYTES = 32` es el tamaño habitual de material criptográfico de 256 bits; las *passphrases* en texto suelen ser más largas — el límite en **caracteres** es independiente y se documenta para no confundir clave binaria con frase humana.
- **Reduce patrones débiles**: carácter repetido en exceso, misma palabra dos veces seguidas, lista corta de términos triviales, ratio mínimo de unicidad de caracteres.

## Qué no hace (importante)

- **No sustituye** hash fuerte en servidor (Argon2id / bcrypt), **ni** MFA, **ni** rate limiting, **ni** detección de fraude a nivel empresarial.
- **No almacenes** frases en claro en base de datos ni en `localStorage` para “recuperación”.

## Uso rápido

```ts
import { shapeAndValidateAccessPhrase } from "@/lib/security";

const { shaped, validation } = shapeAndValidateAccessPhrase(input);
if (!validation.ok) {
  console.error(validation.errors);
}
// shaped.value → enviar solo al backend sobre HTTPS para hashing
```

Con Zod + formulario:

```ts
import { accessPhraseSchema } from "@/lib/security";
```

## Cumplimiento y fraude

Este código es **técnico** (validación). Las obligaciones legales (RGPD, avisos, KYC/AML si aplica) requieren asesoramiento específico.
