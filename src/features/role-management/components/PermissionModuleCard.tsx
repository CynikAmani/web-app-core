"use client";

import { useId } from "react";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { toActionLabel } from "@/features/role-management/utils/permission-grouping.util";
import type { PermissionModuleGroup } from "@/features/role-management/types";

interface PermissionModuleCardProps {
  group: PermissionModuleGroup;
  draftIds: ReadonlySet<number>;
  canManage: boolean;
  onTogglePermission: (permissionId: number) => void;
  onSetModule: (permissionIds: number[], enabled: boolean) => void;
}

/** One module cluster of the matrix with a "select all" fast-toggle. */
export function PermissionModuleCard({
  group,
  draftIds,
  canManage,
  onTogglePermission,
  onSetModule,
}: PermissionModuleCardProps) {
  const moduleToggleId = useId();

  const moduleIds = group.permissions.map(
    (permission) => permission.permissionId,
  );
  const grantedCount = moduleIds.filter((id) => draftIds.has(id)).length;
  const allGranted = grantedCount === moduleIds.length;
  const someGranted = grantedCount > 0 && !allGranted;

  return (
    <section
      className={ui.compose.card(
        "md",
        "group/module flex flex-col gap-1 transition-colors duration-200 hover:border-brand/40",
      )}
    >
      <header className="flex items-center justify-between gap-3 pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <h3 className="truncate font-mono text-[11px] font-semibold tracking-[0.14em] text-muted-foreground">
            {group.label}
          </h3>
          <span
            className={cn(
              ui.compose.badge("default", "tabular-nums"),
              allGranted &&
                "bg-brand/15 text-brand-dark dark:text-brand",
            )}
          >
            {grantedCount}/{moduleIds.length}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Label
            htmlFor={moduleToggleId}
            className="cursor-pointer text-[11px] font-medium text-muted-foreground/80"
          >
            Select all
          </Label>
          <Checkbox
            id={moduleToggleId}
            checked={allGranted ? true : someGranted ? "indeterminate" : false}
            disabled={!canManage}
            onCheckedChange={() => onSetModule(moduleIds, !allGranted)}
            aria-label={`Toggle every ${group.label} permission`}
          />
        </div>
      </header>

      <div className="-mx-2 grid grid-cols-1 gap-x-4 border-t border-border/70 pt-1.5 md:grid-cols-2">
        {group.permissions.map((permission) => {
          const isGranted = draftIds.has(permission.permissionId);

          return (
            <label
              key={permission.permissionId}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 transition-colors duration-150",
                "hover:bg-accent/50 dark:hover:bg-accent/30",
                !canManage && "cursor-default",
              )}
            >
              <Checkbox
                checked={isGranted}
                disabled={!canManage}
                onCheckedChange={() =>
                  onTogglePermission(permission.permissionId)
                }
                className="mt-0.5"
                aria-label={permission.name}
              />

              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors duration-150",
                      isGranted ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {toActionLabel(permission.name)}
                  </span>
                  <span className="font-mono text-[10px] tracking-wide text-muted-foreground/60">
                    {permission.name}
                  </span>
                </span>
                {permission.description ? (
                  <span className="text-xs leading-relaxed text-muted-foreground/75">
                    {permission.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
