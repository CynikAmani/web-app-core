"use client";

import { Loader2, Save } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { useLookups } from "@/features/lookups/hooks/useLookups";
import type { PersonalDetailsDraft } from "@/features/users/me/store/me.store";
import type { MeProfile } from "@/features/users/me/types/me.types";

interface ProfileChange {
  label: string;
  from: string;
  to: string;
}

function buildChanges(
  profile: MeProfile,
  draft: PersonalDetailsDraft,
  genders: { genderId: number; gender: string }[],
  districts: { id: number; districtName: string }[],
): ProfileChange[] {
  const changes: ProfileChange[] = [];

  const push = (label: string, from: string, to: string) => {
    if (from.trim() !== to.trim()) {
      changes.push({ label, from: from.trim() || "—", to: to.trim() || "—" });
    }
  };

  push("Full name", profile.fullname, draft.fullname);
  push("Email", profile.email ?? "", draft.email);
  push("Phone", profile.phone ?? "", draft.phone);
  push("National ID", profile.nationalId ?? "", draft.nationalId);

  const fromGender =
    genders.find((g) => g.genderId === profile.genderId)?.gender ??
    profile.genders?.gender ??
    "";
  const toGender =
    genders.find((g) => String(g.genderId) === draft.genderId)?.gender ?? "";

  if (String(profile.genderId ?? "") !== draft.genderId) {
    changes.push({
      label: "Gender",
      from: fromGender || "—",
      to: toGender || "—",
    });
  }

  const fromDistrict =
    districts.find((d) => d.id === profile.districtId)?.districtName ??
    profile.districts?.districtName ??
    "";
  const toDistrict =
    districts.find((d) => String(d.id) === draft.districtId)?.districtName ?? "";

  if (String(profile.districtId ?? "") !== draft.districtId) {
    changes.push({
      label: "District",
      from: fromDistrict || "—",
      to: toDistrict || "—",
    });
  }

  return changes;
}

interface ProfileSaveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile: MeProfile;
  draft: PersonalDetailsDraft;
  isSaving: boolean;
  onConfirm: () => Promise<void> | void;
}

export function ProfileSaveDialog({
  open,
  onOpenChange,
  profile,
  draft,
  isSaving,
  onConfirm,
}: ProfileSaveDialogProps) {
  const { genders, districts } = useLookups();
  const changes = buildChanges(profile, draft, genders, districts);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(ui.surface.elevated, "gap-4 sm:max-w-md")}
        showCloseButton
      >
        <DialogHeader>
          <DialogTitle>Save profile changes?</DialogTitle>
          <DialogDescription>
            Review what will be updated before confirming.
          </DialogDescription>
        </DialogHeader>

        {changes.length === 0 ? (
          <p className={cn("text-sm", ui.typography.text.secondary)}>
            No changes detected.
          </p>
        ) : (
          <ul className={cn(ui.layout.stack.sm, "max-h-64 overflow-y-auto pr-1")}>
            {changes.map((change) => (
              <li
                key={change.label}
                className={cn(ui.layout.stack.sm, "rounded-lg bg-muted/40 px-3 py-2.5")}
              >
                <span className="text-xs font-medium text-muted-foreground">
                  {change.label}
                </span>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-muted-foreground line-through">
                    {change.from}
                  </span>
                  <span className="text-muted-foreground" aria-hidden>
                    →
                  </span>
                  <span className="font-medium text-foreground">{change.to}</span>
                </div>
              </li>
            ))}
          </ul>
        )}

        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            Keep editing
          </Button>
          <Button
            type="button"
            className={ui.compose.button("brand", "md")}
            disabled={isSaving || changes.length === 0}
            onClick={() => void onConfirm()}
          >
            {isSaving ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Saving…
              </>
            ) : (
              <>
                <Save className="size-4" aria-hidden />
                Confirm
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
