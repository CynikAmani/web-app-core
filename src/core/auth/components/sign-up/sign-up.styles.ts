import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { authInputSurfaceClass } from "@/core/auth/components/auth-form.styles";

export const signUpInputClass = cn(ui.compose.input(), "h-11", authInputSurfaceClass);

export const signUpSelectClass = cn(signUpInputClass, "appearance-none");

export const signUpFieldFocusClass =
  "rounded-lg transition-all duration-200 focus-within:ring-2 focus-within:ring-brand/20";
