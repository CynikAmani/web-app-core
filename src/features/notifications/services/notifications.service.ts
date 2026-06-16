import api from "@/core/http/axios-instance";
import { executeRequest } from "@/core/http/utils/execute-request";
import type {
  GetNotificationsParams,
  MarkNotificationsViewedResult,
  PaginatedNotificationsResult,
  SystemNotification,
} from "@/features/notifications/types/notifications.types";

const NOTIFICATIONS_PATH = "/notifications";

function buildListParams(params: GetNotificationsParams): URLSearchParams {
  const searchParams = new URLSearchParams();

  if (params.type) searchParams.set("type", params.type);
  if (params.cursor != null) searchParams.set("cursor", String(params.cursor));
  if (params.limit != null) searchParams.set("limit", String(params.limit));

  return searchParams;
}

export class NotificationsService {
  getUnseen(): Promise<SystemNotification[]> {
    return executeRequest(async () => {
      try {
        const { data } = await api.get<SystemNotification[]>(
          `${NOTIFICATIONS_PATH}/unseen`,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  getNotifications(
    params: GetNotificationsParams = {},
  ): Promise<PaginatedNotificationsResult> {
    return executeRequest(async () => {
      try {
        const query = buildListParams(params).toString();
        const url = query
          ? `${NOTIFICATIONS_PATH}?${query}`
          : NOTIFICATIONS_PATH;

        const { data } = await api.get<PaginatedNotificationsResult>(url);
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  markAsViewed(
    notificationIds?: number[],
  ): Promise<MarkNotificationsViewedResult> {
    return executeRequest(async () => {
      try {
        const { data } = await api.patch<MarkNotificationsViewedResult>(
          `${NOTIFICATIONS_PATH}/mark-viewed`,
          { notificationIds },
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }
}

export const notificationsService = new NotificationsService();
