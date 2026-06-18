import { authInputSurfaceClass } from "@/core/auth/components/auth-form.styles";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

export const profileLabelClass = "text-[0.8125rem] font-medium";

export const profileFieldClass = cn(
  ui.compose.input(),
  "h-11",
  authInputSurfaceClass,
);

export const profileSelectClass = cn(profileFieldClass, "appearance-none");

export const profileFieldLockedClass = cn(
  profileFieldClass,
  "cursor-not-allowed opacity-60",
);
