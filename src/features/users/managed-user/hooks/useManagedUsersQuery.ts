"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { managedUserService } from "@/features/users/managed-user/services/managed-user.service";
import {
  ManagedUserListStatus,
  type ManagedUserListItem,
  type ManagedUsersQueryState,
  type PaginatedManagedUsersResponse,
} from "@/features/users/managed-user/types/managed-user.types";

const DEFAULT_LIMIT = 20;
const SEARCH_DEBOUNCE_MS = 450;

const DEFAULT_QUERY: ManagedUsersQueryState = {
  page: 1,
  limit: DEFAULT_LIMIT,
  search: "",
  roleIds: [],
  status: ManagedUserListStatus.ACTIVE,
};

export function useManagedUsersQuery() {
  const [query, setQueryState] = useState<ManagedUsersQueryState>(DEFAULT_QUERY);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [users, setUsers] = useState<ManagedUserListItem[]>([]);
  const [pagination, setPagination] = useState<
    PaginatedManagedUsersResponse["pagination"]
  >({ page: 1, hasNextPage: false });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusCounts, setStatusCounts] = useState<
    Partial<Record<ManagedUserListStatus, number>>
  >({});

  const requestIdRef = useRef(0);
  const isSearchPending = query.search !== debouncedSearch;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(query.search);
      setQueryState((current) =>
        current.page === 1 ? current : { ...current, page: 1 },
      );
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [query.search]);

  const load = useCallback(async () => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setIsLoading(true);
    setError(null);

    try {
      const response = await managedUserService.listUsers({
        page: query.page,
        limit: query.limit,
        search: debouncedSearch || undefined,
        roleIds: query.roleIds.length ? query.roleIds : undefined,
        status: query.status,
      });

      if (requestIdRef.current !== requestId) return;

      setUsers(response.data);
      setPagination(response.pagination);
      setStatusCounts((current) => ({
        ...current,
        [query.status]: response.data.length,
      }));
    } catch (err) {
      if (requestIdRef.current !== requestId) return;

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load managed users. Please retry.",
      );
    } finally {
      if (requestIdRef.current === requestId) {
        setIsLoading(false);
      }
    }
  }, [
    debouncedSearch,
    query.limit,
    query.page,
    query.roleIds,
    query.status,
  ]);

  useEffect(() => {
    if (isSearchPending) return;
    void load();
  }, [isSearchPending, load]);

  const setQuery = useCallback(
    (patch: Partial<ManagedUsersQueryState>) => {
      setQueryState((current) => ({ ...current, ...patch }));
    },
    [],
  );

  const setStatus = useCallback((status: ManagedUserListStatus) => {
    setQueryState((current) => ({ ...current, status, page: 1 }));
  }, []);

  const setSearch = useCallback((search: string) => {
    setQueryState((current) => ({ ...current, search, page: 1 }));
  }, []);

  const toggleRoleFilter = useCallback((roleId: number) => {
    setQueryState((current) => {
      const exists = current.roleIds.includes(roleId);
      const roleIds = exists
        ? current.roleIds.filter((id) => id !== roleId)
        : [...current.roleIds, roleId];

      return { ...current, roleIds, page: 1 };
    });
  }, []);

  const clearRoleFilters = useCallback(() => {
    setQueryState((current) => ({ ...current, roleIds: [], page: 1 }));
  }, []);

  const goToPage = useCallback((page: number) => {
    setQueryState((current) => ({ ...current, page: Math.max(1, page) }));
  }, []);

  const patchListItem = useCallback(
    (userId: string, patch: Partial<ManagedUserListItem>) => {
      setUsers((current) =>
        current.map((user) =>
          user.userId === userId ? { ...user, ...patch } : user,
        ),
      );
    },
    [],
  );

  const removeListItem = useCallback((userId: string) => {
    setUsers((current) => current.filter((user) => user.userId !== userId));
  }, []);

  return {
    query,
    debouncedSearch,
    isSearchPending,
    users,
    pagination,
    isLoading,
    isTableBusy: isLoading || isSearchPending,
    error,
    statusCounts,
    setQuery,
    setStatus,
    setSearch,
    toggleRoleFilter,
    clearRoleFilters,
    goToPage,
    refetch: load,
    patchListItem,
    removeListItem,
  };
}
