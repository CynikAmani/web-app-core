import { parseToDate } from "../format/date.format.util";

export function isNil(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

export function isBlank(value: unknown): boolean {
  if (isNil(value)) return true;
  if (typeof value === "string") return value.trim().length === 0;
  return false;
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function isValidDate(value: unknown): boolean {
  if (value instanceof Date || typeof value === "string" || typeof value === "number") {
    return parseToDate(value) !== null;
  }
  return false;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
