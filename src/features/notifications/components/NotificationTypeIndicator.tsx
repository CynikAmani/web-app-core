"use client";

import { cn } from "@/shared/utils/cn";
import { getNotificationTypeStyle } from "@/features/notifications/utils/notification-display.util";
import type { NotificationType } from "@/features/notifications/types/notifications.types";

interface NotificationTypeIndicatorProps {
  type: NotificationType;
  className?: string;
  showLabel?: boolean;
}

export function NotificationTypeIndicator({
  type,
  className,
  showLabel = false,
}: NotificationTypeIndicatorProps) {
  const style = getNotificationTypeStyle(type);

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        aria-hidden
        className={cn("size-2 shrink-0 rounded-full", style.dotClass)}
      />
      {showLabel ? (
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          {style.label}
        </span>
      ) : null}
    </span>
  );
}
