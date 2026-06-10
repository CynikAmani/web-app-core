const ROLE_KEY_PATTERN = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/;

/** Normalizes arbitrary text into a backend-valid UPPERCASE_SNAKE_CASE role key. */
export function toRoleKey(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export function isValidRoleKey(key: string): boolean {
  return ROLE_KEY_PATTERN.test(key);
}
