import {
  LayoutDashboard,
  FileClock,
  Wallet,
  PiggyBank,
  ShieldCheck,
  Palette,
  CreditCard,
  Banknote,
  SlidersHorizontal,
  BarChart3,
  Bell,
  CircleUser,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ALL_USERS, ROLES } from "@/core/auth/permissions/roles.config";

export type AllowedRoles = "*" | readonly string[];

export type NavGroup = "core" | "management" | "system" | "account";

export const NAV_GROUP_LABELS: Record<NavGroup, string> = {
  core: "Core Operations",
  management: "Management",
  system: "System Configuration",
  account: "Account",
};

export const NAV_GROUP_ORDER: NavGroup[] = [
  "core",
  "management",
  "system",
  "account",
];

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  mobileLabel?: string;
  allowedRoles: AllowedRoles;
  group: NavGroup;
  /** Keyboard hint shown on row hover (desktop sidebar). */
  shortcut?: string;
  /** Optional status badge shown on row hover (desktop sidebar). */
  statusBadge?: string;
  /** Primary mobile dock tab. Defaults to true when omitted. */
  showInMobileDock?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/app/dashboard",
    icon: LayoutDashboard,
    mobileLabel: "Home",
    allowedRoles: ALL_USERS,
    group: "core",
    shortcut: "⌘D",
  },
  {
    label: "Loan Applications",
    href: "/app/loan-applications",
    icon: FileClock,
    mobileLabel: "Applications",
    allowedRoles: [
      ROLES.OPERATIONS_MANAGER,
      ROLES.ADMIN,
      ROLES.ROOT_ADMIN,
      ROLES.SUPER_ADMIN,
    ],
    group: "core",
    shortcut: "⌘K",
  },
  {
    label: "Active Portfolio",
    href: "/app/active-portfolio",
    icon: Wallet,
    mobileLabel: "Portfolio",
    allowedRoles: [
      ROLES.OPERATIONS_MANAGER,
      ROLES.ADMIN,
      ROLES.ROOT_ADMIN,
      ROLES.SUPER_ADMIN,
    ],
    group: "core",
  },
  {
    label: "Savings Hub",
    href: "/app/savings-hub",
    icon: PiggyBank,
    mobileLabel: "Savings",
    allowedRoles: [
      ROLES.CUSTOMER,
      ROLES.OPERATIONS_MANAGER,
      ROLES.ADMIN,
      ROLES.ROOT_ADMIN,
      ROLES.SUPER_ADMIN,
    ],
    group: "core",
  },
  {
    label: "My Loans",
    href: "/app/my-loans",
    icon: CreditCard,
    mobileLabel: "Loans",
    allowedRoles: [ROLES.CUSTOMER],
    group: "core",
  },
  {
    label: "Payment Details",
    href: "/app/payment-details",
    icon: Banknote,
    mobileLabel: "Payments",
    allowedRoles: [ROLES.CUSTOMER],
    group: "core",
  },
  {
    label: "Reports",
    href: "/app/reports",
    icon: BarChart3,
    mobileLabel: "Reports",
    allowedRoles: [ROLES.ROOT_ADMIN, ROLES.SUPER_ADMIN],
    group: "management",
    showInMobileDock: false,
  },
  {
    label: "User Management",
    href: "/app/users",
    icon: Users,
    mobileLabel: "Users",
    allowedRoles: [ROLES.ADMIN, ROLES.ROOT_ADMIN, ROLES.SUPER_ADMIN],
    group: "management",
    showInMobileDock: false,
  },
  {
    label: "Role Management",
    href: "/app/role-management",
    icon: ShieldCheck,
    mobileLabel: "Roles",
    allowedRoles: [ROLES.ROOT_ADMIN, ROLES.SUPER_ADMIN],
    group: "management",
    showInMobileDock: false,
  },
  {
    label: "Content Management",
    href: "/app/content-management",
    icon: Palette,
    mobileLabel: "Content",
    allowedRoles: [
      ROLES.MARKETING_MANAGER,
      ROLES.ROOT_ADMIN,
      ROLES.SUPER_ADMIN,
    ],
    group: "system",
    showInMobileDock: false,
  },
  {
    label: "Loan Configurations",
    href: "/app/loan-configurations",
    icon: SlidersHorizontal,
    mobileLabel: "Config",
    allowedRoles: [
      ROLES.OPERATIONS_MANAGER,
      ROLES.ADMIN,
      ROLES.ROOT_ADMIN,
      ROLES.SUPER_ADMIN,
    ],
    group: "system",
    showInMobileDock: false,
  },
  {
    label: "Notifications",
    href: "/app/notifications",
    icon: Bell,
    mobileLabel: "Alerts",
    allowedRoles: ALL_USERS,
    group: "account",
    showInMobileDock: false,
  },
  {
    label: "My Profile",
    href: "/app/my-profile",
    icon: CircleUser,
    mobileLabel: "Profile",
    allowedRoles: ALL_USERS,
    group: "account",
  },
];
