import { parseToDate } from "@/shared/utils/format/date.format.util";
import {
  NOTIFICATION_TYPES,
  type NotificationFilterTab,
  type NotificationType,
} from "@/features/notifications/types/notifications.types";

export interface NotificationTypeStyle {
  label: string;
  dotClass: string;
  borderClass: string;
  glowClass: string;
}

const TYPE_STYLES: Record<NotificationType, NotificationTypeStyle> = {
  [NOTIFICATION_TYPES.ALERT]: {
    label: "Alert",
    dotClass: "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.55)]",
    borderClass: "border-l-red-500/80",
    glowClass: "shadow-[inset_3px_0_0_0_rgba(239,68,68,0.65)]",
  },
  [NOTIFICATION_TYPES.WARNING]: {
    label: "Warning",
    dotClass: "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.55)]",
    borderClass: "border-l-amber-400/80",
    glowClass: "shadow-[inset_3px_0_0_0_rgba(251,191,36,0.65)]",
  },
  [NOTIFICATION_TYPES.INFO]: {
    label: "Info",
    dotClass: "bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.55)]",
    borderClass: "border-l-sky-500/80",
    glowClass: "shadow-[inset_3px_0_0_0_rgba(14,165,233,0.65)]",
  },
  [NOTIFICATION_TYPES.REMINDER]: {
    label: "Reminder",
    dotClass: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.55)]",
    borderClass: "border-l-emerald-500/80",
    glowClass: "shadow-[inset_3px_0_0_0_rgba(16,185,129,0.65)]",
  },
};

export function getNotificationTypeStyle(
  type: NotificationType,
): NotificationTypeStyle {
  return TYPE_STYLES[type];
}

export function formatRelativeNotificationTime(dateInput: string): string {
  const date = parseToDate(dateInput);
  if (!date) return "";

  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.max(0, Math.floor(diffMs / 1000));

  if (diffSec < 45) return "Just now";

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;

  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function filterTabToNotificationType(
  tab: NotificationFilterTab,
): NotificationType | undefined {
  switch (tab) {
    case "alert":
      return NOTIFICATION_TYPES.ALERT;
    case "reminder":
      return NOTIFICATION_TYPES.REMINDER;
    case "info":
      return NOTIFICATION_TYPES.INFO;
    case "warning":
      return NOTIFICATION_TYPES.WARNING;
    default:
      return undefined;
  }
}

export function getNotificationContent(content: string | null): string {
  const trimmed = content?.trim();
  return trimmed || "No message provided.";
}
