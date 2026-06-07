import {
  NAV_GROUP_LABELS,
  NAV_GROUP_ORDER,
  type NavGroup,
  type NavItem,
} from "@/shared/config/navigation.config";

export function isRouteActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function groupNavItems(items: NavItem[]) {
  const buckets = new Map<NavGroup, NavItem[]>();

  for (const item of items) {
    const list = buckets.get(item.group) ?? [];
    list.push(item);
    buckets.set(item.group, list);
  }

  return NAV_GROUP_ORDER.filter((group) => buckets.has(group)).map((group) => ({
    group,
    label: NAV_GROUP_LABELS[group],
    items: buckets.get(group)!,
  }));
}
