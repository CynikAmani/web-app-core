import api from "@/core/http/axios-instance";
import { executeRequest } from "@/core/http/utils/execute-request";
import type {
  CreateManagedUserDto,
  ListManagedUsersQueryDto,
  ManagedUserDetail,
  ManagedUserListItem,
  MessageResponse,
  PaginatedManagedUsersResponse,
  UpdateManagedUserDto,
} from "@/features/users/managed-user/types/managed-user.types";

const ADMIN_USERS_PATH = "/admin/user";
const adminUserPath = (userId: string) => `/admin/user/${userId}`;

function buildListParams(query: ListManagedUsersQueryDto): URLSearchParams {
  const params = new URLSearchParams();

  if (query.page != null) params.set("page", String(query.page));
  if (query.limit != null) params.set("limit", String(query.limit));
  if (query.search?.trim()) params.set("search", query.search.trim());
  if (query.status) params.set("status", query.status);
  if (query.roleIds?.length) {
    query.roleIds.forEach((roleId) => {
      params.append("roleIds", String(roleId));
    });
  }

  return params;
}

export class ManagedUserService {
  listUsers(
    query: ListManagedUsersQueryDto,
  ): Promise<PaginatedManagedUsersResponse> {
    return executeRequest(async () => {
      try {
        const params = buildListParams(query);
        const queryString = params.toString();
        const url = queryString
          ? `${ADMIN_USERS_PATH}?${queryString}`
          : ADMIN_USERS_PATH;

        const { data } = await api.get<PaginatedManagedUsersResponse>(url);
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  getUser(userId: string): Promise<ManagedUserDetail> {
    return executeRequest(async () => {
      try {
        const { data } = await api.get<ManagedUserDetail>(adminUserPath(userId));
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  createUser(dto: CreateManagedUserDto): Promise<ManagedUserListItem> {
    return executeRequest(async () => {
      try {
        const { data } = await api.post<ManagedUserListItem>(
          ADMIN_USERS_PATH,
          dto,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  updateUser(
    userId: string,
    dto: UpdateManagedUserDto,
  ): Promise<ManagedUserDetail> {
    return executeRequest(async () => {
      try {
        const { data } = await api.patch<ManagedUserDetail>(
          adminUserPath(userId),
          dto,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  toggleBlock(userId: string, isBlocked: boolean): Promise<ManagedUserDetail> {
    return executeRequest(async () => {
      try {
        const { data } = await api.patch<ManagedUserDetail>(
          `${adminUserPath(userId)}/block`,
          { isBlocked },
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  softDeleteUser(userId: string): Promise<MessageResponse> {
    return executeRequest(async () => {
      try {
        const { data } = await api.delete<MessageResponse>(adminUserPath(userId));
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  restoreUser(userId: string): Promise<ManagedUserDetail> {
    return executeRequest(async () => {
      try {
        const { data } = await api.post<ManagedUserDetail>(
          `${adminUserPath(userId)}/restore`,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  regenerateRecoveryLink(userId: string): Promise<MessageResponse> {
    return executeRequest(async () => {
      try {
        const { data } = await api.post<MessageResponse>(
          `${adminUserPath(userId)}/recovery`,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  terminateSessions(userId: string): Promise<MessageResponse> {
    return executeRequest(async () => {
      try {
        const { data } = await api.post<MessageResponse>(
          `${adminUserPath(userId)}/terminate-sessions`,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  uploadAvatar(userId: string, file: File): Promise<ManagedUserDetail> {
    return executeRequest(async () => {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const { data } = await api.post<ManagedUserDetail>(
          `${adminUserPath(userId)}/avatar`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } },
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }
}

export const managedUserService = new ManagedUserService();
