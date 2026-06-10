/**
 * ROLE CONSTANTS - SINGLE SOURCE OF TRUTH (Xander Creditors System)
 *
 * All role string values are defined exactly 'once' here.
 * NEVER hardcode role strings anywhere else in the application.
 *
 * The backend only treats two roles specially:
 *   - SUPER_ADMIN: skips granular permission checks entirely
 *   - CUSTOMER: assigned by default on registration
 * Every other role is a frontend-facing label; the backend authorizes those
 * users purely through their granted permissions.
 */
export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ROOT_ADMIN: "ROOT_ADMIN",
  ADMIN: "ADMIN",
  CUSTOMER: "CUSTOMER",
  OPERATIONS_MANAGER: "OPERATIONS_MANAGER",
  CUSTOMER_SUPPORT: "CUSTOMER_SUPPORT",
  MARKETING_MANAGER: "MARKETING_MANAGER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

/**
 * The ONLY sanctioned role group. Use it exclusively for universal tabs
 * (profile, dashboard, etc.) that every authenticated user may access.
 *
 * For everything else, explicitly list the specific roles on the nav item /
 * guard — do NOT add convenience groups here. Broad groups hide who can see
 * what (e.g. a marketing manager is "staff" but must never see loan
 * applications or reports).
 */
export const ALL_USERS: readonly Role[] = Object.values(ROLES);
