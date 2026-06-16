"use client";

import { useEffect, useState } from "react";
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
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { NotificationPreviewItem } from "@/features/notifications/components/NotificationPreviewItem";
import { useUnseenNotifications } from "@/features/notifications/hooks/useUnseenNotifications";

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

      <ScrollArea className="max-h-80 min-h-[12rem] flex-1 lg:max-h-80">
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

function NotificationBellTrigger({
  unseenCount,
  onClick,
  isOpen,
}: {
  unseenCount: number;
  onClick?: () => void;
  isOpen?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        unseenCount > 0
          ? `Notifications, ${unseenCount} unread`
          : "Notifications"
      }
      aria-expanded={isOpen}
      className={cn(
        "group relative flex size-9 shrink-0 items-center justify-center sm:size-10",
        "rounded-[10px] border border-foreground/[0.07] bg-background/35 backdrop-blur-md",
        "transition-all duration-300 ease-out",
        "hover:border-violet-400/25 hover:bg-background/55 hover:shadow-[0_0_20px_-6px_rgba(139,92,246,0.35)] active:scale-95",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[10px] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.07),transparent_55%)] before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100",
        isOpen && "border-violet-400/30 bg-background/55 shadow-[0_0_20px_-6px_rgba(139,92,246,0.35)]",
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 size-2 border-l border-t border-foreground/20 transition-colors duration-300 group-hover:border-violet-400/40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 size-2 border-b border-r border-foreground/20 transition-colors duration-300 group-hover:border-violet-400/40"
      />

      <Bell
        className="size-[17px] text-muted-foreground transition-colors group-hover:text-foreground"
        aria-hidden
      />

      {unseenCount > 0 ? (
        <Badge
          className={cn(
            "absolute -right-1 -top-1 h-5 min-w-5 px-1",
            "border-violet-300/30 bg-violet-500 text-[10px] font-bold text-white",
            "shadow-[0_0_16px_rgba(139,92,246,0.55)] dark:border-violet-400/20 dark:bg-violet-500",
          )}
        >
          {unseenCount > 9 ? "9+" : unseenCount}
        </Badge>
      ) : null}
    </button>
  );
}

function NotificationBellInner() {
  const isCompact = useCompactNotificationLayout();
  const [open, setOpen] = useState(false);
  const [isMarking, setIsMarking] = useState(false);

  const {
    unseen,
    unseenCount,
    isLoading,
    error,
    refreshUnseen,
    markTopBarAsViewed,
  } = useUnseenNotifications({ autoFetch: false });

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen) {
      void refreshUnseen();
      return;
    }

    if (unseen.length > 0) {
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

  const panelSurfaceClass = cn(
    "flex flex-col overflow-hidden p-0",
    ui.surface.elevated,
    "dark:bg-zinc-950/95",
  );

  if (isCompact) {
    return (
      <>
        <NotificationBellTrigger
          unseenCount={unseenCount}
          isOpen={open}
          onClick={() => handleOpenChange(!open)}
        />

        {open ? (
          <>
            <button
              type="button"
              aria-label="Close notifications"
              onClick={handleClose}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-label="Notifications"
              className={cn(
                panelSurfaceClass,
                "fixed z-50 max-h-[min(32rem,calc(100dvh-5.5rem))]",
                "inset-x-3 top-[calc(env(safe-area-inset-top)+3.75rem)]",
                "rounded-2xl border border-white/15 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.55)]",
                "dark:border-white/10",
              )}
            >
              <NotificationBellPanel {...panelProps} />
            </div>
          </>
        ) : null}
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
        sideOffset={10}
        collisionPadding={16}
        className={cn(
          panelSurfaceClass,
          "w-[min(22rem,calc(100vw-1.5rem))]",
        )}
      >
        <NotificationBellPanel {...panelProps} />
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
