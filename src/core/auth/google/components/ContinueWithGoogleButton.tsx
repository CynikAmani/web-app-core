"use client";

import { cn } from "@/shared/utils/cn";
import { authSurfaceButtonClass } from "@/core/auth/components/auth-form.styles";
import { buildGoogleOAuthStartUrl } from "@/core/auth/google/config/google-oauth.config";
import { GoogleIcon } from "@/core/auth/google/components/GoogleIcon";

interface ContinueWithGoogleButtonProps {
  className?: string;
  disabled?: boolean;
}

export function ContinueWithGoogleButton({
  className,
  disabled = false,
}: ContinueWithGoogleButtonProps) {
  const handleContinue = () => {
    window.location.href = buildGoogleOAuthStartUrl();
  };

  return (
    <button
      type="button"
      onClick={handleContinue}
      disabled={disabled}
      className={cn(
        authSurfaceButtonClass,
        "h-11 w-full gap-3 border-border/80 bg-background/70 text-[0.9375rem] font-medium tracking-tight shadow-sm transition-all duration-200",
        "hover:border-border hover:bg-background hover:shadow-md",
        "dark:border-border/50 dark:bg-background/80 dark:hover:border-border/70 dark:hover:bg-background",
        className,
      )}
      aria-label="Continue with Google"
    >
      <GoogleIcon className="size-[1.125rem] shrink-0" />
      <span>Continue with Google</span>
    </button>
  );
}
