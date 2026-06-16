/**
 * Avatar sources:
 * - External OAuth URLs (Google): absolute `https://…` — used as-is.
 * - API-hosted files: relative paths such as `uploads/avatars/{uuid}.jpg` or
 *   `/public/…` — prefixed with the static file origin.
 *
 * Static files are served from the server origin, NOT under `/api/v1`.
 * Uses `NEXT_PUBLIC_STATIC_URL` when set, otherwise the origin of `NEXT_PUBLIC_API_URL`.
 */
function getStaticBaseUrl(): string | null {
  const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL?.trim();
  if (staticUrl) {
    return staticUrl.endsWith("/") ? staticUrl.slice(0, -1) : staticUrl;
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!apiUrl) return null;

  try {
    return new URL(apiUrl).origin;
  } catch {
    return null;
  }
}

function appendRevision(url: string, revision: number): string {
  if (revision <= 0) return url;
  return url.includes("?") ? `${url}&v=${revision}` : `${url}?v=${revision}`;
}

function isAbsoluteUrl(path: string): boolean {
  return /^https?:\/\//i.test(path);
}

export function resolveAvatarSrc(
  avatarPath: string | null | undefined,
  revision = 0,
): string | null {
  if (!avatarPath?.trim()) return null;

  const path = avatarPath.trim();

  if (path.startsWith("blob:") || path.startsWith("data:")) {
    return path;
  }

  if (isAbsoluteUrl(path)) {
    return appendRevision(path, revision);
  }

  const base = getStaticBaseUrl();
  if (!base) return null;

  const url = path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;

  return appendRevision(url, revision);
}
