"use client";

import { cn } from "@/shared/utils/cn";
import { NotificationTypeIndicator } from "@/features/notifications/components/NotificationTypeIndicator";
import {
  formatRelativeNotificationTime,
  getNotificationContent,
  getNotificationTypeStyle,
} from "@/features/notifications/utils/notification-display.util";
import type { SystemNotification } from "@/features/notifications/types/notifications.types";

interface NotificationPreviewItemProps {
  notification: SystemNotification;
}

export function NotificationPreviewItem({
  notification,
}: NotificationPreviewItemProps) {
  const style = getNotificationTypeStyle(notification.notificationType);

  return (
    <article
      className={cn(
        "rounded-lg border border-border/50 bg-background/60 px-3 py-2.5",
        "dark:border-white/10 dark:bg-white/[0.03]",
        style.glowClass,
      )}
    >
      <div className="flex items-start gap-2.5">
        <NotificationTypeIndicator
          type={notification.notificationType}
          className="mt-1"
        />
        <div className="min-w-0 flex-1">
          <p className="line-clamp-3 text-[13px] leading-snug text-foreground">
            {getNotificationContent(notification.content)}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {formatRelativeNotificationTime(notification.date)}
          </p>
        </div>
      </div>
    </article>
  );
}
