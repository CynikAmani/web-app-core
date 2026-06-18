"use client";

import { forwardRef, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Bell, CheckCheck, Loader2, X } from "lucide-react";
import { PermissionGuard } from "@/core/auth";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import {
  topBarHudAccentVisible,
  topBarHudFlyoutSurface,
  topBarHudShellAccent,
  topBarHudShellBase,
  topBarHudShellGradient,
  topBarHudTriggerStates,
} from "@/shared/components/layout/top-bar/topBarHudStyles";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { NotificationPreviewItem } from "@/features/notifications/components/NotificationPreviewItem";
import { useUnseenNotifications } from "@/features/notifications/hooks/useUnseenNotifications";
import { useNotificationsStore } from "@/features/notifications/store/notifications.store";

const COMPACT_LAYOUT_QUERY = "(max-width: 1023px)";

function useCompactNotificationLayout() {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_LAYOUT_QUERY);
    const update = () => setIsCompact(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return isCompact;
}

interface NotificationBellPanelProps {
  unseenCount: number;
  isLoading: boolean;
  error: string | null;
  unseen: ReturnType<typeof useUnseenNotifications>["unseen"];
  isMarking: boolean;
  onClose: () => void;
  onMarkAll: () => void;
}

function NotificationBellPanel({
  unseenCount,
  isLoading,
  error,
  unseen,
  isMarking,
  onClose,
  onMarkAll,
}: NotificationBellPanelProps) {
  return (
    <>
      <div className="border-b border-border/60 px-4 py-3 dark:border-white/10">
        <PopoverHeader className="gap-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <PopoverTitle className="text-sm font-semibold tracking-tight">
                Notifications
              </PopoverTitle>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Tap outside or close when you&apos;re done reviewing.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className={cn(
                ui.compose.glassButton("sm", "size-8 shrink-0 rounded-full px-0"),
              )}
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={unseenCount === 0 || isMarking}
            onClick={onMarkAll}
            className="mt-2 h-8 w-full justify-center px-2 text-xs sm:w-auto sm:justify-start"
          >
            {isMarking ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
            ) : (
              <CheckCheck className="size-3.5" aria-hidden />
            )}
            Mark all as read
          </Button>
        </PopoverHeader>
      </div>

      <ScrollArea className="max-h-80 min-h-48 flex-1 lg:max-h-80">
        <div className="space-y-2 p-3">
          {isLoading ? (
            <div className="flex items-center justify-center py-10 text-sm text-muted-foreground">
              <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
              Loading notifications…
            </div>
          ) : error ? (
            <div className="rounded-lg border border-dashed border-border/70 px-3 py-6 text-center text-sm text-muted-foreground">
              {error}
            </div>
          ) : unseen.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border/70 px-3 py-8 text-center">
              <p className="text-sm font-medium text-foreground">
                You&apos;re all caught up
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                No unread notifications right now.
              </p>
            </div>
          ) : (
            unseen.map((notification) => (
              <NotificationPreviewItem
                key={notification.notificationId}
                notification={notification}
              />
            ))
          )}
        </div>
      </ScrollArea>

      <div className="border-t border-border/60 p-2 dark:border-white/10">
        <Link
          href="/app/notifications"
          onClick={onClose}
          className={cn(
            ui.compose.button("ghost", "sm", "w-full justify-center"),
            "text-brand hover:text-brand",
          )}
        >
          View all notifications
        </Link>
      </div>
    </>
  );
}

const NotificationBellTrigger = forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<"button"> & {
    unseenCount: number;
    isOpen?: boolean;
  }
>(function NotificationBellTrigger(
  { unseenCount, isOpen, onClick, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={
        unseenCount > 0
          ? `Notifications, ${unseenCount} unread`
          : "Notifications"
      }
      aria-expanded={isOpen}
      className={cn(
        "group flex size-9 shrink-0 cursor-pointer items-center justify-center sm:size-10",
        topBarHudShellBase,
        topBarHudShellGradient,
        topBarHudTriggerStates,
        isOpen &&
          "border-violet-400/30 bg-background/60 before:opacity-100 shadow-[0_0_24px_-8px_rgba(139,92,246,0.4)]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(topBarHudAccentVisible, isOpen && "opacity-100")}
      />

      <Bell
        className="relative z-10 size-[17px] text-muted-foreground transition-colors group-hover:text-foreground"
        aria-hidden
      />

      {unseenCount > 0 ? (
        <Badge
          className={cn(
            "absolute -right-1 -top-1 z-10 h-5 min-w-5 px-1",
            "border-violet-300/30 bg-violet-500 text-[10px] font-bold text-white",
            "shadow-[0_0_16px_rgba(139,92,246,0.55)] dark:border-violet-400/20 dark:bg-violet-500",
          )}
        >
          {unseenCount > 9 ? "9+" : unseenCount}
        </Badge>
      ) : null}
    </button>
  );
});

function NotificationBellPanelSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        topBarHudFlyoutSurface,
        "relative z-[100] flex flex-col overflow-hidden p-0",
        className,
      )}
    >
      <span aria-hidden className={cn(topBarHudShellAccent, "opacity-100")} />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function NotificationBellInner() {
  const isCompact = useCompactNotificationLayout();
  const [open, setOpen] = useState(false);
  const [isMarking, setIsMarking] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const {
    unseen,
    unseenCount,
    isLoading,
    error,
    refreshUnseen,
    markTopBarAsViewed,
  } = useUnseenNotifications({ autoFetch: false });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen) {
      void refreshUnseen();
      return;
    }

    const currentUnseen = useNotificationsStore.getState().unseen;
    if (currentUnseen.length > 0) {
      void markTopBarAsViewed();
    }
  };

  const handleClose = () => {
    handleOpenChange(false);
  };

  const handleMarkAll = async () => {
    if (unseen.length === 0 || isMarking) return;

    setIsMarking(true);
    try {
      await markTopBarAsViewed();
    } finally {
      setIsMarking(false);
    }
  };

  const panelProps = {
    unseenCount,
    isLoading,
    error,
    unseen,
    isMarking,
    onClose: handleClose,
    onMarkAll: () => void handleMarkAll(),
  };

  if (isCompact) {
    return (
      <>
        <NotificationBellTrigger
          unseenCount={unseenCount}
          isOpen={open}
          onClick={() => handleOpenChange(!open)}
        />

        {isMounted && open
          ? createPortal(
              <>
                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={handleClose}
                  className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px]"
                />

                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Notifications"
                  className={cn(
                    "fixed inset-x-3 top-[calc(env(safe-area-inset-top)+3.75rem)] z-[100]",
                    "max-h-[min(32rem,calc(100dvh-5.5rem))]",
                  )}
                >
                  <NotificationBellPanelSurface className="max-h-[min(32rem,calc(100dvh-5.5rem))] rounded-2xl">
                    <NotificationBellPanel {...panelProps} />
                  </NotificationBellPanelSurface>
                </div>
              </>,
              document.body,
            )
          : null}
      </>
    );
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <NotificationBellTrigger unseenCount={unseenCount} isOpen={open} />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        side="bottom"
        sideOffset={6}
        collisionPadding={16}
        className={cn(
          topBarHudFlyoutSurface,
          "relative z-[100] flex flex-col overflow-hidden p-0",
          "w-[min(22rem,calc(100vw-1.5rem))] max-h-[min(32rem,calc(100dvh-5.5rem))]",
          "origin-(--radix-popover-content-transform-origin)",
          "data-[side=bottom]:slide-in-from-top-2",
        )}
      >
        <span aria-hidden className={cn(topBarHudShellAccent, "opacity-100")} />
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          <NotificationBellPanel {...panelProps} />
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function NotificationBell() {
  return (
    <PermissionGuard permission={PERMISSIONS.NOTIFICATIONS.READ}>
      <NotificationBellInner />
    </PermissionGuard>
  );
}
