"use client";

import { useCallback, useId, useState } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Loader2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { PhonePrefixInput } from "@/core/auth/components/PhonePrefixInput";
import { formatPhoneWithPrefix } from "@/core/auth/utils/phone.util";
import { useLookups } from "@/features/lookups/hooks/useLookups";
import { GenderSelector } from "@/features/users/components/gender-selector";
import {
  profileFieldClass,
  profileLabelClass,
  profileSelectClass,
} from "@/features/users/components/profile-form.styles";
import { RoleAssignmentPicker } from "@/features/users/managed-user/components/RoleAssignmentPicker";
import type { RoleSummary } from "@/features/role-management/types";
import type {
  CreateManagedUserDto,
  ManagedUserListItem,
} from "@/features/users/managed-user/types/managed-user.types";

interface CreateManagedUserDrawerProps {
  open: boolean;
  roles: RoleSummary[];
  isCreating: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (dto: CreateManagedUserDto) => Promise<ManagedUserListItem>;
  onCreated: (user: ManagedUserListItem) => void;
}

export function CreateManagedUserDrawer({
  open,
  roles,
  isCreating,
  onOpenChange,
  onCreate,
  onCreated,
}: CreateManagedUserDrawerProps) {
  const userIdFieldId = useId();
  const fullnameId = useId();
  const emailId = useId();
  const nationalIdFieldId = useId();
  const phoneId = useId();
  const districtId = useId();

  const { genders, districts, isLoading: lookupsLoading } = useLookups();

  const [userId, setUserId] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [phone, setPhone] = useState("");
  const [genderId, setGenderId] = useState("");
  const [district, setDistrict] = useState("");
  const [roleIds, setRoleIds] = useState<number[]>([]);

  const resetForm = useCallback(() => {
    setUserId("");
    setFullname("");
    setEmail("");
    setNationalId("");
    setPhone("");
    setGenderId("");
    setDistrict("");
    setRoleIds([]);
  }, []);

  const handleOpenChange = (next: boolean) => {
    if (isCreating) return;
    if (!next) resetForm();
    onOpenChange(next);
  };

  const isPhoneValid = phone.length === 0 || phone.length === 9;

  const canSubmit =
    userId.trim().length > 0 &&
    fullname.trim().length > 0 &&
    nationalId.trim().length > 0 &&
    isPhoneValid &&
    roleIds.length >= 1 &&
    !isCreating &&
    !lookupsLoading;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;

    const dto: CreateManagedUserDto = {
      userId: userId.trim(),
      fullname: fullname.trim(),
      email: email.trim() || undefined,
      nationalId: nationalId.trim(),
      phone: phone.length === 9 ? formatPhoneWithPrefix(phone) : undefined,
      genderId: genderId ? Number(genderId) : undefined,
      districtId: district ? Number(district) : undefined,
      roleIds,
    };

    const creation = onCreate(dto);

    toast.promise(creation, {
      loading: "Creating user…",
      success: (user) => ({
        message: "User created.",
        description: `${user.fullname} has been added to the workspace.`,
      }),
      error: (error: unknown) =>
        error instanceof Error
          ? error.message
          : "Failed to create user. Please retry.",
    });

    try {
      const user = await creation;
      resetForm();
      onOpenChange(false);
      onCreated(user);
    } catch {
      /* surfaced via toast */
    }
  };

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px]",
            "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 duration-300",
          )}
        />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col outline-none",
            "border-l border-white/20 bg-background/85 backdrop-blur-2xl",
            "shadow-[-24px_0_80px_-20px_rgba(0,0,0,0.25)]",
            "dark:border-white/10 dark:bg-zinc-950/90",
            "data-open:animate-in data-open:slide-in-from-right data-closed:animate-out data-closed:slide-out-to-right duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          )}
        >
          <header className="relative flex shrink-0 items-start justify-between gap-4 border-b border-border/60 px-6 pt-6 pb-4">
            <div className="flex items-start gap-3.5">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-[14px]",
                  ui.glass.fill,
                  ui.glass.innerFrame,
                  "text-brand shadow-sm",
                )}
              >
                <UserPlus className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div className="flex flex-col gap-0.5 pt-0.5">
                <DialogPrimitive.Title className="text-[22px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Create user
                </DialogPrimitive.Title>
                <p className="text-[13px] leading-snug text-muted-foreground">
                  Add a new account and assign roles.
                </p>
              </div>
            </div>

            <DialogPrimitive.Close
              className={cn(
                ui.compose.glassButton("sm", "size-9 rounded-full px-0"),
                "shrink-0",
              )}
              aria-label="Close"
            >
              <X className="size-4" aria-hidden />
            </DialogPrimitive.Close>
          </header>

          <form
            onSubmit={handleSubmit}
            className="relative flex min-h-0 flex-1 flex-col"
          >
            <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
              <div className={ui.layout.stack.sm}>
                <Label htmlFor={userIdFieldId} className={profileLabelClass}>Username</Label>
                <Input
                  id={userIdFieldId}
                  value={userId}
                  onChange={(event) => setUserId(event.target.value)}
                  placeholder="jane.doe"
                  required
                  maxLength={100}
                  disabled={isCreating}
                  className={profileFieldClass}
                  autoComplete="off"
                />
                <p className="text-[11px] text-muted-foreground">
                  Used to sign in. Any string — not necessarily an email.
                </p>
              </div>

              <div className={ui.layout.stack.sm}>
                <Label htmlFor={fullnameId} className={profileLabelClass}>Full name</Label>
                <Input
                  id={fullnameId}
                  value={fullname}
                  onChange={(event) => setFullname(event.target.value)}
                  placeholder="Jane Doe"
                  required
                  disabled={isCreating}
                  className={profileFieldClass}
                />
              </div>

              <div className={ui.layout.stack.sm}>
                <Label htmlFor={emailId} className={profileLabelClass}>Email</Label>
                <Input
                  id={emailId}
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="jane@example.com"
                  maxLength={100}
                  disabled={isCreating}
                  className={profileFieldClass}
                />
                <p className="text-[11px] text-muted-foreground">
                  Optional. Used for notifications and account recovery.
                </p>
              </div>

              <div className={ui.layout.stack.sm}>
                <Label htmlFor={nationalIdFieldId} className={profileLabelClass}>National ID</Label>
                <Input
                  id={nationalIdFieldId}
                  value={nationalId}
                  onChange={(event) =>
                    setNationalId(event.target.value.toUpperCase())
                  }
                  placeholder="AB1234567"
                  required
                  maxLength={255}
                  disabled={isCreating}
                  className={profileFieldClass}
                  autoComplete="off"
                />
              </div>

              <div className={ui.layout.stack.sm}>
                <Label htmlFor={phoneId} className={profileLabelClass}>Phone number</Label>
                <PhonePrefixInput
                  id={phoneId}
                  value={phone}
                  onChange={setPhone}
                  disabled={isCreating}
                />
                {phone.length > 0 && phone.length < 9 ? (
                  <p className="text-[11px] text-destructive">
                    Enter a valid 9-digit phone number.
                  </p>
                ) : (
                  <p className="text-[11px] text-muted-foreground">
                    Optional. Malawi numbers only (+265).
                  </p>
                )}
              </div>

              <div className={ui.layout.stack.sm}>
                <Label className={profileLabelClass}>Gender</Label>
                <GenderSelector
                  genders={genders}
                  value={genderId}
                  onChange={setGenderId}
                  disabled={isCreating}
                  isLoading={lookupsLoading}
                  idPrefix="create-user-gender"
                  name="createUserGenderId"
                />
              </div>

              <div className={ui.layout.stack.sm}>
                <Label htmlFor={districtId} className={profileLabelClass}>District</Label>
                <select
                  id={districtId}
                  value={district}
                  onChange={(event) => setDistrict(event.target.value)}
                  disabled={isCreating || lookupsLoading}
                  className={profileSelectClass}
                >
                  <option value="">
                    {lookupsLoading ? "Loading…" : "Select district (optional)"}
                  </option>
                  {districts.map((item) => (
                    <option key={item.id} value={String(item.id)}>
                      {item.districtName}
                    </option>
                  ))}
                </select>
              </div>

              <div className={ui.layout.stack.sm}>
                <Label>Roles</Label>
                <p className="text-[11px] text-muted-foreground">
                  At least one role is required.
                </p>
                <RoleAssignmentPicker
                  roles={roles}
                  selectedRoleIds={roleIds}
                  onChange={setRoleIds}
                  disabled={isCreating}
                  minSelection={1}
                />
              </div>
            </div>

            <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-border bg-muted/40 px-6 py-4 dark:bg-zinc-950/80">
              <DialogPrimitive.Close
                className={ui.compose.button("ghost", "md")}
                disabled={isCreating}
              >
                Cancel
              </DialogPrimitive.Close>
              <button
                type="submit"
                disabled={!canSubmit}
                className={ui.compose.button("brand", "md", "min-w-32")}
              >
                {isCreating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Creating…
                  </>
                ) : (
                  "Create user"
                )}
              </button>
            </footer>
          </form>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
