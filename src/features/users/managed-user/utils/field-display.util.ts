export const EMPTY_FIELD_LABEL = "Not set";

export function displayFieldValue(value: string | null | undefined): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : EMPTY_FIELD_LABEL;
}

export function isEmptyFieldValue(value: string | null | undefined): boolean {
  return !value?.trim();
}
