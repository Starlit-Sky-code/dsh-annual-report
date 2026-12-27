/**
 * Token estimation and secret redaction shared by the host and tests.
 */

export interface RedactResult {
  text: string
  count: number
}

const SECRET_PATTERNS: Array<{ re: RegExp; label: string }> = [
  { re: /\bsk-[A-Za-z0-9_-]{16,}\b/g, label: 'sk' },
  { re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/g, label: 'gh' },
  { re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g, label: 'ghp' },
  { re: /\bAKIA[0-9A-Z]{16}\b/g, label: 'akia' },
  { re: /\bBearer\s+[A-Za-z0-9._~+/=-]{10,}/gi, label: 'bearer' },
  { re: /\b[a-fA-F0-9]{40,}\b/g, label: 'hex' },
]

/** Replace common credential shapes with `[REDACTED]`; counts replacements only. */
export function redactSecrets(input: string): RedactResult {
  let text = input
  let count = 0
  for (const { re } of SECRET_PATTERNS) {
    text = text.replace(re, () => {
      count += 1
      return '[REDACTED]'
    })
  }
  return { text, count }
}

const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g

/**
 * Deterministic fallback estimate from the PRD:
 * tokens ≈ CJK characters / 1.5 + English words × 1.3.
 */
export function estimateTokensFallback(text: string): number {
  if (!text) return 0
  const cjk = (text.match(CJK_RE) || []).length
  const rest = text.replace(CJK_RE, ' ')
  const words = rest.split(/\s+/).filter(Boolean).length
  return Math.max(0, Math.round(cjk / 1.5 + words * 1.3))
}

export const TOKEN_ESTIMATE_NOTE = '±15%'
