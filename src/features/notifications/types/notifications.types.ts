export const NOTIFICATION_TYPES = {
  ALERT: "ALERT",
  REMINDER: "REMINDER",
  INFO: "INFO",
  WARNING: "WARNING",
} as const;

export type NotificationType =
  (typeof NOTIFICATION_TYPES)[keyof typeof NOTIFICATION_TYPES];

export interface SystemNotification {
  notificationId: number;
  notificationType: NotificationType;
  targetUser: string;
  content: string | null;
  date: string;
  isViewed: boolean;
}

export interface PaginatedNotificationsResult {
  data: SystemNotification[];
  nextCursor: number | null;
}

export interface MarkNotificationsViewedResult {
  updatedCount: number;
}

export interface GetNotificationsParams {
  type?: NotificationType;
  cursor?: number;
  limit?: number;
}

export type NotificationFilterTab =
  | "all"
  | "alert"
  | "reminder"
  | "info"
  | "warning";
