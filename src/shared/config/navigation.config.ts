import {
  LayoutDashboard,
  FileClock,
  Wallet,
  PiggyBank,
  ShieldCheck,
  Palette,
  type LucideIcon,
} from "lucide-react";

export type AllowedRoles = "*" | string[];

export type NavGroup = "core" | "management" | "system";

export const NAV_GROUP_LABELS: Record<NavGroup, string> = {
  core: "Core Operations",
  management: "Management",
  system: "System Configuration",
};

export const NAV_GROUP_ORDER: NavGroup[] = [
  "core",
  "management",
  "system",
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
    allowedRoles: ["admin", "customer", "root_admin", "SUPER_ADMIN"],
    group: "core",
    shortcut: "⌘D",
  },
  {
    label: "Loan Applications",
    href: "/app/loan-applications",
    icon: FileClock,
    mobileLabel: "Applications",
    allowedRoles: ["admin", "root_admin", "SUPER_ADMIN"],
    group: "core",
    shortcut: "⌘K",
  },
  {
    label: "Active Portfolio",
    href: "/app/active-portfolio",
    icon: Wallet,
    mobileLabel: "Portfolio",
    allowedRoles: ["admin", "root_admin", "SUPER_ADMIN"],
    group: "core",
  },
  {
    label: "Savings Hub",
    href: "/app/savings-hub",
    icon: PiggyBank,
    mobileLabel: "Savings",
    allowedRoles: ["admin", "customer", "root_admin", "SUPER_ADMIN"],
    group: "core",
  },
  {
    label: "Role Management",
    href: "/app/role-management",
    icon: ShieldCheck,
    mobileLabel: "Roles",
    allowedRoles: ["admin", "root_admin", "SUPER_ADMIN"],
    group: "management",
    showInMobileDock: false,
  },
  {
    label: "Content Management",
    href: "/app/content-management",
    icon: Palette,
    mobileLabel: "Content",
    allowedRoles: ["root_admin", "SUPER_ADMIN"],
    group: "system",
    showInMobileDock: false,
  },
];
