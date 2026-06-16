import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { ManagedUserListStatus } from "@/features/users/managed-user/types/managed-user.types";

export type UserLifecycleState = "active" | "deactivated" | "deleted";

export function resolveUserLifecycleState(input: {
  deletedAt?: string | null;
  isBlocked?: boolean;
  listStatus?: ManagedUserListStatus;
}): UserLifecycleState {
  if (input.deletedAt || input.listStatus === ManagedUserListStatus.DELETED) {
    return "deleted";
  }
  if (input.isBlocked || input.listStatus === ManagedUserListStatus.BLOCKED) {
    return "deactivated";
  }
  return "active";
}

const STATUS_LABEL: Record<UserLifecycleState, string> = {
  active: "Active",
  deactivated: "Deactivated",
  deleted: "Deleted",
};

const STATUS_BADGE_CLASS: Record<UserLifecycleState, string> = {
  active: cn(
    ui.compose.badge("default"),
    "border border-emerald-500/15 bg-emerald-500/[0.06] font-normal text-foreground",
  ),
  deactivated: cn(
    ui.compose.badge("default"),
    "border border-amber-500/15 bg-amber-500/[0.06] font-normal text-foreground",
  ),
  deleted: cn(
    ui.compose.badge("default"),
    "border border-red-500/15 bg-red-500/[0.06] font-normal text-foreground",
  ),
};

export function getUserStatusLabel(state: UserLifecycleState): string {
  return STATUS_LABEL[state];
}

export function getUserStatusBadgeClass(
  state: UserLifecycleState,
  className?: string,
): string {
  return cn(STATUS_BADGE_CLASS[state], className);
}
