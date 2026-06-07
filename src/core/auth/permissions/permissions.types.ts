import { PERMISSIONS } from "./permissions.config";

type ValueOf<T> = T[keyof T];

/**
 * Recursive deeply-flattened inference tool.
 * Safeguards against nested configuration structures.
 */
type FlattenPermissions<T> = T extends string
  ? T
  : { [K in keyof T]: FlattenPermissions<T[K]> }[keyof T];

/* -------------------------------------------------------------------------- */
/* Grouped & System-Wide Inferred Types                                        */
/* -------------------------------------------------------------------------- */
export type UserPermission = ValueOf<typeof PERMISSIONS.USERS>;
export type RolePermission = ValueOf<typeof PERMISSIONS.ROLES>;
export type LoanAppPermission = ValueOf<typeof PERMISSIONS.LOAN_APPLICATIONS>;
export type LoanPermission = ValueOf<typeof PERMISSIONS.LOANS>;
export type PaymentPermission = ValueOf<typeof PERMISSIONS.PAYMENTS>;
export type SavingsPermission = ValueOf<typeof PERMISSIONS.SAVINGS>;
export type FeedbackPermission = ValueOf<typeof PERMISSIONS.FEEDBACK>;

/**
 * Application-wide permission type.
 * Automatically inferred as a clean union string literal of all values.
 */
export type AppPermission = FlattenPermissions<typeof PERMISSIONS>;

/**
 * Dynamic flattening array built for programmatic database seeding or local validation.
 * Outputs a strongly-typed string array matching every permission value.
 */
export const ALL_PERMISSIONS_ARRAY = Object.values(PERMISSIONS).flatMap(
  (entityObj) => Object.values(entityObj),
) as unknown as AppPermission[];

/* -------------------------------------------------------------------------- */
/* Strictly Typed UI Operational Mappings                                     */
/* -------------------------------------------------------------------------- */

const actionMap = {
  user: {
    block: PERMISSIONS.USERS.BLOCK,
    delete: PERMISSIONS.USERS.DELETE,
    edit: PERMISSIONS.USERS.UPDATE,
  },
  loanApplication: {
    apply: PERMISSIONS.LOAN_APPLICATIONS.CREATE,
    edit: PERMISSIONS.LOAN_APPLICATIONS.UPDATE,
    review: PERMISSIONS.LOAN_APPLICATIONS.READ,
  },
  loan: {
    activate: PERMISSIONS.LOANS.CREATE,
    modify: PERMISSIONS.LOANS.UPDATE,
    clear: PERMISSIONS.LOANS.CLEAR,
  },
  payment: {
    record: PERMISSIONS.PAYMENTS.CREATE,
    reverse: PERMISSIONS.PAYMENTS.DELETE,
  },
  savings: {
    open: PERMISSIONS.SAVINGS.CREATE,
    payout: PERMISSIONS.SAVINGS.WITHDRAW,
  },
  feedback: {
    toggleSeen: PERMISSIONS.FEEDBACK.MARK_SEEN,
    reply: PERMISSIONS.FEEDBACK_CHATS.CREATE,
  },
} as const;

/* Precise cross-boundary guardrails based on the custom mapping keys */
type ResourceKey = keyof typeof actionMap;
type ActionKeyFor<R extends ResourceKey> = keyof (typeof actionMap)[R];

/**
 * Action-to-Permission mapping helper.
 * Automatically matches frontend event interactions directly to security string keys.
 *
 * @example getPermissionFor('loan', 'clear') -> 'loan:clear'
 */
export function getPermissionFor<R extends ResourceKey>(
  resource: R,
  action: ActionKeyFor<R>,
): AppPermission {
  // @ts-expect-error - Internal fast lookup lookup map is bounded securely by the generic parameters
  return actionMap[resource][action];
}
