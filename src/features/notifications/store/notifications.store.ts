import { create } from "zustand";
import { notificationsService } from "@/features/notifications/services/notifications.service";
import type { SystemNotification } from "@/features/notifications/types/notifications.types";

interface NotificationsStoreState {
  unseen: SystemNotification[];
  isLoadingUnseen: boolean;
  unseenError: string | null;
  fetchUnseen: () => Promise<void>;
  setUnseen: (items: SystemNotification[]) => void;
  clearUnseen: () => void;
  markUnseenAsViewed: (notificationIds?: number[]) => Promise<number>;
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Unable to load notifications.";
}

export const useNotificationsStore = create<NotificationsStoreState>(
  (set, get) => ({
    unseen: [],
    isLoadingUnseen: false,
    unseenError: null,

    fetchUnseen: async () => {
      set({ isLoadingUnseen: true, unseenError: null });

      try {
        const data = await notificationsService.getUnseen();
        set({ unseen: data, isLoadingUnseen: false });
      } catch (error) {
        set({
          unseenError: toErrorMessage(error),
          isLoadingUnseen: false,
        });
      }
    },

    setUnseen: (items) => set({ unseen: items }),

    clearUnseen: () => set({ unseen: [] }),

    markUnseenAsViewed: async (notificationIds) => {
      const ids =
        notificationIds ?? get().unseen.map((item) => item.notificationId);

      if (ids.length === 0) return 0;

      const snapshot = get().unseen;
      set({ unseen: [] });

      try {
        const result = await notificationsService.markAsViewed(ids);
        return result.updatedCount;
      } catch (error) {
        set({ unseen: snapshot });
        throw error;
      }
    },
  }),
);
