"use client";

import { useState } from "react";
import { BellRing, Loader2, RotateCw } from "lucide-react";
import { PermissionGuard, UnauthorizedView } from "@/core/auth";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { Button } from "@/shared/components/ui/button";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { NotificationListItem } from "@/features/notifications/components/NotificationListItem";
import { NotificationLoadSentinel } from "@/features/notifications/components/NotificationLoadSentinel";
import { usePaginatedNotifications } from "@/features/notifications/hooks/usePaginatedNotifications";
import type { NotificationFilterTab } from "@/features/notifications/types/notifications.types";

const FILTER_TABS: Array<{ value: NotificationFilterTab; label: string }> = [
  { value: "all", label: "All" },
  { value: "alert", label: "Alerts" },
  { value: "reminder", label: "Reminders" },
  { value: "info", label: "Info" },
  { value: "warning", label: "Warnings" },
];

function NotificationFeed({ activeTab }: { activeTab: NotificationFilterTab }) {
  const {
    items,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    loadMore,
    refetch,
  } = usePaginatedNotifications(activeTab);

  if (isLoading && items.length === 0) {
    return (
      <div className="flex min-h-[24rem] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error && items.length === 0) {
    return (
      <div
        className={cn(
          ui.compose.card("lg", "flex flex-col items-center gap-3 border-dashed text-center"),
        )}
      >
        <p className="text-sm text-muted-foreground">{error}</p>
        <Button type="button" variant="outline" size="sm" onClick={() => void refetch()}>
          <RotateCw className="size-3.5" aria-hidden />
          Retry
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div
        className={cn(
          ui.compose.card("lg", "flex flex-col items-center gap-2 border-dashed text-center"),
        )}
      >
        <BellRing className="size-8 text-muted-foreground/50" aria-hidden />
        <p className="text-sm font-medium text-foreground">No notifications here</p>
        <p className="text-xs text-muted-foreground">
          Updates for this filter will appear in your feed.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((notification) => (
        <NotificationListItem
          key={notification.notificationId}
          notification={notification}
        />
      ))}

      <NotificationLoadSentinel
        enabled={hasMore}
        isLoading={isLoadingMore}
        onLoadMore={() => void loadMore()}
      />

      {hasMore ? (
        <div className="flex justify-center pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isLoadingMore}
            onClick={() => void loadMore()}
          >
            {isLoadingMore ? (
              <>
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
                Loading…
              </>
            ) : (
              "Load more"
            )}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export function NotificationHub() {
  const [activeTab, setActiveTab] = useState<NotificationFilterTab>("all");

  return (
    <PermissionGuard
      permission={PERMISSIONS.NOTIFICATIONS.READ}
      fallback={
        <div className={`${ui.layout.flex.center} min-h-[60vh]`}>
          <UnauthorizedView />
        </div>
      }
    >
      <div className="flex flex-col gap-5 px-4 py-4 sm:p-0">
        <header className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Notifications
          </h1>
          <p className="text-xs text-muted-foreground">
            Review alerts, reminders, and system updates across your account.
          </p>
        </header>

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as NotificationFilterTab)}
          className="gap-4"
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-muted/70 p-1 dark:bg-white/[0.04]">
            {FILTER_TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="px-3 py-1.5 text-xs sm:text-sm"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-4">
            <NotificationFeed activeTab={activeTab} />
          </div>
        </Tabs>
      </div>
    </PermissionGuard>
  );
}
