export function capitalize(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function truncate(
  value: string,
  maxLength: number,
  options?: { suffix?: string },
): string {
  const suffix = options?.suffix ?? "…";
  if (value.length <= maxLength) return value;
  if (maxLength <= suffix.length) return suffix.slice(0, maxLength);
  return value.slice(0, maxLength - suffix.length) + suffix;
}
