export const PHONE_PREFIX = "+265";

export function formatPhoneWithPrefix(localDigits: string): string {
  return `${PHONE_PREFIX}${localDigits}`;
}

export function parsePhoneLocalDigits(stored: string | null | undefined): string {
  if (!stored?.trim()) return "";

  let digits = stored.replace(/\D/g, "");

  if (digits.startsWith("265")) {
    digits = digits.slice(3);
  }

  return digits.slice(0, 9);
}
