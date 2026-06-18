export enum ManagedUserListStatus {
  ACTIVE = "ACTIVE",
  BLOCKED = "BLOCKED",
  DELETED = "DELETED",
}

export interface ManagedUserListItem {
  userId: string;
  fullname: string;
  email: string | null;
  phone: string | null;
  isBlocked: boolean;
  deletedAt: string | null;
  avatarUrl: string | null;
  roles: Array<{
    roleId: number;
    key: string;
    name: string;
  }>;
}

export interface ManagedUserDetail {
  userId: string;
  fullname: string;
  email: string | null;
  phone: string | null;
  nationalId: string;
  avatarUrl: string | null;
  genderId: number | null;
  districtId: number | null;
  isBlocked: boolean;
  deletedAt: string | null;
  genders: { genderId: number; gender: string } | null;
  districts: { id: number; districtName: string } | null;
  roles: string[];
  roleAssignments: Array<{
    roleId: number;
    key: string;
    name: string;
    description: string | null;
  }>;
}

export interface ListManagedUsersQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  roleIds?: number[];
  status?: ManagedUserListStatus;
}

export interface PaginatedManagedUsersResponse {
  data: ManagedUserListItem[];
  pagination: {
    page: number;
    hasNextPage: boolean;
  };
}

export interface CreateManagedUserDto {
  userId: string;
  fullname: string;
  email?: string;
  nationalId: string;
  phone?: string;
  districtId?: number;
  genderId?: number;
  roleIds: number[];
}

export interface UpdateManagedUserDto {
  fullname?: string;
  email?: string;
  phone?: string;
  nationalId?: string;
  genderId?: number;
  districtId?: number;
  roleIds?: number[];
}

export interface SetUserBlockStatusDto {
  isBlocked: boolean;
}

export interface MessageResponse {
  message: string;
}

export interface ManagedUsersQueryState {
  page: number;
  limit: number;
  search: string;
  roleIds: number[];
  status: ManagedUserListStatus;
}
