import api from "@/core/http/axios-instance";
import { executeRequest } from "@/core/http/utils/execute-request";
import type {
  ChangePasswordDto,
  MeProfile,
  MessageResponse,
  SetInitialPasswordDto,
  UpdateProfileDto,
} from "@/features/users/me/types/me.types";

const ME_PATH = "/me";

export class MeService {
  getProfile(): Promise<MeProfile> {
    return executeRequest(async () => {
      try {
        const { data } = await api.get<MeProfile>(ME_PATH);
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  updateProfile(dto: UpdateProfileDto): Promise<MeProfile> {
    return executeRequest(async () => {
      try {
        const { data } = await api.patch<MeProfile>(`${ME_PATH}/profile`, dto);
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  changePassword(dto: ChangePasswordDto): Promise<MessageResponse> {
    return executeRequest(async () => {
      try {
        const { data } = await api.patch<MessageResponse>(
          `${ME_PATH}/password`,
          dto,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  setInitialPassword(dto: SetInitialPasswordDto): Promise<MessageResponse> {
    return executeRequest(async () => {
      try {
        const { data } = await api.post<MessageResponse>(
          `${ME_PATH}/password/initial`,
          dto,
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  uploadAvatar(file: File): Promise<MeProfile> {
    return executeRequest(async () => {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const { data } = await api.post<MeProfile>(
          `${ME_PATH}/avatar`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );
        return data;
      } catch (error) {
        throw error;
      }
    });
  }

  deleteAccount(): Promise<MessageResponse> {
    return executeRequest(async () => {
      try {
        const { data } = await api.delete<MessageResponse>(ME_PATH);
        return data;
      } catch (error) {
        throw error;
      }
    });
  }
}

export const meService = new MeService();