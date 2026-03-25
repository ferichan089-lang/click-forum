export {
  L1_SYMMETRIC_KEY_BYTES,
  L1_ACCESS_PHRASE_MAX_CHARS,
  L1_ACCESS_PHRASE_MIN_CHARS,
  MAX_CONSECUTIVE_SAME_CHAR,
  MAX_CONSECUTIVE_SAME_WORD,
  shapeAccessPhrase,
  validateAccessPhrasePolicy,
  shapeAndValidateAccessPhrase,
  hasExcessiveCharRuns,
  hasRepeatedWords,
  uniqueCharRatio,
  type ShapeAccessPhraseResult,
  type AccessPhraseValidation,
} from "./l1-access-shaping";

export { accessPhraseSchema, accessPhraseRawSchema } from "./access-secret.schema";
