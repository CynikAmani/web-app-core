export const PHONE_PREFIX = "+265";

export function formatPhoneWithPrefix(localDigits: string): string {
  return `${PHONE_PREFIX}${localDigits}`;
}
