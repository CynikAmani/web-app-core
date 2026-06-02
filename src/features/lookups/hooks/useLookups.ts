"use client";

import { useCallback, useEffect, useState } from "react";
import { lookupsService } from "@/features/lookups/services/lookups.service";
import type { District, Gender } from "@/features/lookups/types";

type LookupsCache = {
  genders: Gender[];
  districts: District[];
};

let cache: LookupsCache | null = null;
let inflight: Promise<LookupsCache> | null = null;

async function fetchLookups(): Promise<LookupsCache> {
  if (cache) return cache;
  if (inflight) return inflight;

  inflight = Promise.all([
    lookupsService.getGenders(),
    lookupsService.getDistricts(),
  ]).then(([genders, districts]) => {
    cache = { genders, districts };
    inflight = null;
    return cache;
  });

  try {
    return await inflight;
  } catch (error) {
    inflight = null;
    throw error;
  }
}

export function useLookups() {
  const [genders, setGenders] = useState<Gender[]>(cache?.genders ?? []);
  const [districts, setDistricts] = useState<District[]>(cache?.districts ?? []);
  const [isLoading, setIsLoading] = useState(!cache);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchLookups();
      setGenders(data.genders);
      setDistricts(data.districts);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load form options. Please refresh the page.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (cache) {
      setGenders(cache.genders);
      setDistricts(cache.districts);
      setIsLoading(false);
      return;
    }

    void load();
  }, [load]);

  const refetch = useCallback(() => {
    cache = null;
    return load();
  }, [load]);

  return {
    genders,
    districts,
    isLoading,
    error,
    refetch,
  };
}
