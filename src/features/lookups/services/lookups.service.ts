import api from "@/core/http/axios-instance";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import type { District, Gender } from "@/features/lookups/types";

const GENDERS_PATH = "/lookups/genders";
const DISTRICTS_PATH = "/lookups/districts";

export class LookupsService {
  async getGenders(): Promise<Gender[]> {
    try {
      const { data } = await api.get<Gender[]>(GENDERS_PATH);
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async getDistricts(): Promise<District[]> {
    try {
      const { data } = await api.get<District[]>(DISTRICTS_PATH);
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }
}

export const lookupsService = new LookupsService();
