"use client";

import { cn } from "@/shared/utils/cn";
import { NotificationTypeIndicator } from "@/features/notifications/components/NotificationTypeIndicator";
import {
  formatRelativeNotificationTime,
  getNotificationContent,
  getNotificationTypeStyle,
} from "@/features/notifications/utils/notification-display.util";
import type { SystemNotification } from "@/features/notifications/types/notifications.types";

interface NotificationListItemProps {
  notification: SystemNotification;
}

export function NotificationListItem({
  notification,
}: NotificationListItemProps) {
  const style = getNotificationTypeStyle(notification.notificationType);
  const isUnread = !notification.isViewed;

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/60 bg-background/70 p-4",
        "transition-colors dark:border-white/10 dark:bg-zinc-950/50",
        isUnread && cn("border-l-[3px]", style.borderClass, style.glowClass),
      )}
    >
      <div className="flex items-start gap-3">
        <div className="relative mt-0.5 shrink-0">
          <NotificationTypeIndicator type={notification.notificationType} />
          {isUnread ? (
            <span
              aria-hidden
              className={cn(
                "absolute -right-1 -top-1 size-2 rounded-full ring-2 ring-background",
                style.dotClass,
              )}
            />
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {style.label}
            </span>
            <span className="text-[11px] text-muted-foreground/80">
              {formatRelativeNotificationTime(notification.date)}
            </span>
            {isUnread ? (
              <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                Unread
              </span>
            ) : null}
          </div>

          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {getNotificationContent(notification.content)}
          </p>
        </div>
      </div>
    </article>
  );
}
