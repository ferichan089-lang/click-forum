/**
 * Data shaping y validación de frases / secretos de acceso (cliente).
 *
 * Objetivo: normalizar entrada, acotar longitud (referencia “L1”: límites típicos
 * de material criptográfico en cadena, p. ej. 32 bytes), reducir patrones débiles
 * (repetición excesiva, palabras triviales) y documentar buenas prácticas.
 *
 * IMPORTANTE: Nunca persistir frases en claro. En producción: Argon2id/bcrypt en backend,
 * rate limiting, MFA, auditoría y políticas legales (no sustituyen este módulo).
 */

/** 32 bytes — referencia habitual para claves simétricas / seeds binarios en contexto L1. */
export const L1_SYMMETRIC_KEY_BYTES = 32;

/** Longitud máxima de frase de acceso tras shaping (evita buffers enormes / abuso). */
export const L1_ACCESS_PHRASE_MAX_CHARS = 128;

/** Longitud mínima recomendada (entropía básica). */
export const L1_ACCESS_PHRASE_MIN_CHARS = 12;

/** Máximo de veces seguidas que se permite el mismo carácter (anti “aaaa…”). */
export const MAX_CONSECUTIVE_SAME_CHAR = 3;

/** Máximo de repeticiones de la misma palabra tokenizada seguida. */
export const MAX_CONSECUTIVE_SAME_WORD = 1;

const WEAK_WORDS = new Set(
  [
    "password",
    "contraseña",
    "123456",
    "qwerty",
    "admin",
    "avalanche",
    "wallet",
    "crypto",
    "bitcoin",
    "like",
    "meme",
  ].map((w) => w.toLowerCase()),
);

export type ShapeAccessPhraseResult = {
  /** Valor normalizado listo para validar o enviar a un backend (nunca guardar en claro). */
  value: string;
  /** Bytes UTF-8 del valor (útil para comprobar límites tipo L1). */
  utf8ByteLength: number;
  /** Si se truncó por exceder L1_ACCESS_PHRASE_MAX_CHARS */
  wasTruncated: boolean;
};

/**
 * Normaliza y recorta la entrada:
 * - NFC (Unicode)
 * - sin caracteres de control / null bytes
 * - espacios colapsados en un solo espacio (para frases con espacios)
 * - longitud máxima estricta
 */
export function shapeAccessPhrase(raw: string): ShapeAccessPhraseResult {
  let s = raw.normalize("NFC").trim();
  // Elimina caracteres de control y NULL (riesgo de confusión / bypass)
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  // Colapsa espacios internos
  s = s.replace(/\s+/g, " ");

  const wasTruncated = s.length > L1_ACCESS_PHRASE_MAX_CHARS;
  if (wasTruncated) {
    s = s.slice(0, L1_ACCESS_PHRASE_MAX_CHARS);
  }

  const utf8ByteLength = new TextEncoder().encode(s).length;

  return { value: s, utf8ByteLength, wasTruncated };
}

export type AccessPhraseValidation = {
  ok: boolean;
  errors: string[];
};

/**
 * Detecta repetición excesiva del mismo carácter (ej. "aaaa").
 */
export function hasExcessiveCharRuns(s: string): boolean {
  if (s.length < 2) return false;
  let run = 1;
  for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) {
      run++;
      if (run > MAX_CONSECUTIVE_SAME_CHAR) return true;
    } else {
      run = 1;
    }
  }
  return false;
}

/**
 * Tokeniza por espacios y detecta la misma palabra repetida consecutivamente.
 */
export function hasRepeatedWords(s: string): boolean {
  const tokens = s
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  for (let i = 1; i < tokens.length; i++) {
    if (tokens[i] === tokens[i - 1]) return true;
  }
  return false;
}

/**
 * Entropía simple: proporción de caracteres únicos (0–1).
 */
export function uniqueCharRatio(s: string): number {
  if (s.length === 0) return 0;
  return new Set(s.split("")).size / s.length;
}

const MIN_UNIQUE_RATIO = 0.35;

/**
 * Validación de política de acceso (cliente). Combinar con validación en servidor.
 */
export function validateAccessPhrasePolicy(shaped: ShapeAccessPhraseResult): AccessPhraseValidation {
  const errors: string[] = [];
  const { value, utf8ByteLength, wasTruncated } = shaped;

  if (wasTruncated) {
    errors.push(
      `La frase supera ${L1_ACCESS_PHRASE_MAX_CHARS} caracteres; se truncó. Usa una frase más corta o aumenta el límite solo si tu backend lo permite.`,
    );
  }

  if (value.length < L1_ACCESS_PHRASE_MIN_CHARS) {
    errors.push(
      `Mínimo ${L1_ACCESS_PHRASE_MIN_CHARS} caracteres para una frase de acceso razonable.`,
    );
  }

  // Alineación “tipo L1”: advertir si el secreto en UTF-8 supera 32 bytes (solo informativo)
  if (utf8ByteLength > L1_SYMMETRIC_KEY_BYTES) {
    // No es error por defecto: las passphrases suelen ser > 32 bytes; es aviso para integraciones binarias
    // errors.push(...) // opcional
  }

  if (hasExcessiveCharRuns(value)) {
    errors.push(
      `Evita más de ${MAX_CONSECUTIVE_SAME_CHAR} caracteres idénticos seguidos.`,
    );
  }

  if (hasRepeatedWords(value)) {
    errors.push("No repitas la misma palabra consecutivamente.");
  }

  if (uniqueCharRatio(value) < MIN_UNIQUE_RATIO) {
    errors.push("Aumenta la variedad de caracteres (demasiada repetición global).");
  }

  const lower = value.toLowerCase();
  for (const w of WEAK_WORDS) {
    if (w.length >= 4 && lower.includes(w)) {
      errors.push("Evita palabras de acceso muy comunes o predecibles.");
      break;
    }
  }

  return { ok: errors.length === 0, errors };
}

/**
 * Flujo recomendado: shaping → validación → (backend) hash + almacenamiento seguro.
 */
export function shapeAndValidateAccessPhrase(raw: string): {
  shaped: ShapeAccessPhraseResult;
  validation: AccessPhraseValidation;
} {
  const shaped = shapeAccessPhrase(raw);
  const validation = validateAccessPhrasePolicy(shaped);
  return { shaped, validation };
}
