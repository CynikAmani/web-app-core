export function formatBackendMessage(message: string | string[]): string {
  if (Array.isArray(message)) {
    return message.filter(Boolean).join(", ");
  }
  return message;
}
