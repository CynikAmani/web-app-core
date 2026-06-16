"use client";

import { Checkbox } from "@/shared/components/ui/checkbox";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import type { RoleSummary } from "@/features/role-management/types";

interface RoleAssignmentPickerProps {
  roles: RoleSummary[];
  selectedRoleIds: number[];
  onChange: (roleIds: number[]) => void;
  disabled?: boolean;
  minSelection?: number;
}

export function RoleAssignmentPicker({
  roles,
  selectedRoleIds,
  onChange,
  disabled = false,
  minSelection = 1,
}: RoleAssignmentPickerProps) {
  const toggleRole = (roleId: number) => {
    if (disabled) return;

    const isSelected = selectedRoleIds.includes(roleId);

    if (isSelected && selectedRoleIds.length <= minSelection) {
      return;
    }

    const next = isSelected
      ? selectedRoleIds.filter((id) => id !== roleId)
      : [...selectedRoleIds, roleId];

    onChange(next);
  };

  if (roles.length === 0) {
    return (
      <p className={cn("text-sm", ui.typography.text.secondary)}>
        No roles available to assign.
      </p>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        disabled && "pointer-events-none opacity-60",
      )}
      role="group"
      aria-label="Role privileges"
    >
      {roles.map((role) => {
        const isSelected = selectedRoleIds.includes(role.roleId);
        const isLocked = isSelected && selectedRoleIds.length <= minSelection;

        return (
          <label
            key={role.roleId}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-lg px-1 py-2",
              ui.interactive.transition,
              "hover:bg-muted/30 dark:hover:bg-white/[0.03]",
              isLocked && "cursor-not-allowed",
            )}
          >
            <Checkbox
              checked={isSelected}
              disabled={disabled || isLocked}
              onCheckedChange={() => toggleRole(role.roleId)}
              className="mt-0.5"
              aria-label={`Assign ${role.name}`}
            />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-foreground">
                {role.name}
              </span>
              {role.description ? (
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {role.description}
                </span>
              ) : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}
