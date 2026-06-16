"use client";

import { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface NotificationLoadSentinelProps {
  enabled: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
}

export function NotificationLoadSentinel({
  enabled,
  isLoading,
  onLoadMore,
}: NotificationLoadSentinelProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !isLoading) {
          onLoadMore();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, isLoading, onLoadMore]);

  if (!enabled) return null;

  return (
    <div
      ref={sentinelRef}
      className={cn(
        "flex items-center justify-center py-6 text-xs text-muted-foreground",
      )}
      aria-live="polite"
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
          Loading more…
        </>
      ) : (
        "Scroll for more"
      )}
    </div>
  );
}
