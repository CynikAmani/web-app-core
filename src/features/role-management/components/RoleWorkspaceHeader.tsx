"use client";

import { useState } from "react";
import { Check, Loader2, PencilLine, X } from "lucide-react";
import { toast } from "sonner";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ActionButton } from "@/shared/components/ui/action-button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import type {
  RoleSummary,
  UpdateRoleDto,
} from "@/features/role-management/types";

interface RoleWorkspaceHeaderProps {
  role: RoleSummary;
  grantedCount: number;
  totalCount: number;
  /** Returns the raw PATCH promise for `toast.promise` piping. */
  onUpdateRole: (dto: UpdateRoleDto) => Promise<RoleSummary>;
}

/** Identity panel for the selected role with inline PATCH editing. */
export function RoleWorkspaceHeader({
  role,
  grantedCount,
  totalCount,
  onUpdateRole,
}: RoleWorkspaceHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [draftName, setDraftName] = useState(role.name);
  const [draftDescription, setDraftDescription] = useState(
    role.description ?? "",
  );

  const coverage =
    totalCount > 0 ? Math.round((grantedCount / totalCount) * 100) : 0;

  const startEditing = () => {
    setDraftName(role.name);
    setDraftDescription(role.description ?? "");
    setIsEditing(true);
  };

  const handleSave = async () => {
    const name = draftName.trim();
    if (!name || isSaving) return;

    setIsSaving(true);
    const update = onUpdateRole({
      name,
      description: draftDescription.trim() || undefined,
    });

    toast.promise(update, {
      loading: "Refining role identity...",
      success: "Role details updated.",
      error: (error: unknown) =>
        error instanceof Error
          ? error.message
          : "Unable to update role details.",
    });

    try {
      await update;
      setIsEditing(false);
    } catch {
      // Error already surfaced via toast.promise — stay in edit mode.
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className={ui.compose.card("lg", "flex flex-col gap-4")}>
      <div className="flex items-start justify-between gap-4">
        {isEditing ? (
          <div className="flex w-full max-w-md flex-col gap-3">
            <Input
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              maxLength={64}
              disabled={isSaving}
              aria-label="Role name"
              className="text-base font-semibold"
            />
            <Textarea
              value={draftDescription}
              onChange={(event) => setDraftDescription(event.target.value)}
              placeholder="Describe this role's mandate…"
              rows={2}
              maxLength={240}
              disabled={isSaving}
              aria-label="Role description"
              className="resize-none text-sm"
            />
          </div>
        ) : (
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="truncate text-xl font-semibold tracking-tight text-foreground">
                {role.name}
              </h2>
              <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-muted-foreground">
                {role.key}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {role.description || "No description provided yet."}
            </p>
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
                className={ui.compose.button("ghost", "sm")}
              >
                <X className="size-3.5" aria-hidden />
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={isSaving || !draftName.trim()}
                className={ui.compose.button("brand", "sm")}
              >
                {isSaving ? (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden />
                ) : (
                  <Check className="size-3.5" aria-hidden />
                )}
                Save
              </button>
            </>
          ) : (
            <ActionButton
              permission={PERMISSIONS.ROLES.UPDATE}
              variant="outline"
              size="sm"
              onClick={startEditing}
            >
              <PencilLine className="size-3.5" aria-hidden />
              Edit
            </ActionButton>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-muted-foreground">
            Access coverage
          </span>
          <span className="font-mono tabular-nums text-muted-foreground">
            {grantedCount}/{totalCount} · {coverage}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={coverage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Permission coverage"
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn(
              "h-full rounded-full bg-brand transition-all duration-500 ease-out",
              coverage === 0 && "opacity-0",
            )}
            style={{ width: `${coverage}%` }}
          />
        </div>
      </div>
    </section>
  );
}
