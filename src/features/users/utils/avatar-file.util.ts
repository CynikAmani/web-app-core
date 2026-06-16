export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;

export const AVATAR_ACCEPTED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export const AVATAR_ACCEPT = "image/jpeg,image/png,image/webp,image/gif";

export function validateAvatarFile(file: File): string | null {
  if (!AVATAR_ACCEPTED_TYPES.has(file.type)) {
    return "Use JPEG, PNG, WebP, or GIF.";
  }
  if (file.size > AVATAR_MAX_BYTES) {
    return "Max file size is 5 MB.";
  }
  return null;
}

export function getInitialsFromName(fullname: string): string {
  return fullname
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
