import type { ReactNode } from "react";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/utils/cn";
import { signUpFieldFocusClass } from "./sign-up.styles";

interface SignUpFieldProps {
  label: string;
  htmlFor?: string;
  hint?: ReactNode;
  leading?: ReactNode;
  footer?: ReactNode;
  className?: string;
  bare?: boolean;
  children: ReactNode;
}

export function SignUpField({
  label,
  htmlFor,
  hint,
  leading,
  footer,
  className,
  bare = false,
  children,
}: SignUpFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor} className="text-[13px] font-medium text-foreground">
        {label}
      </Label>
      {leading ? <div className="mb-3">{leading}</div> : null}
      {bare ? children : <div className={signUpFieldFocusClass}>{children}</div>}
      {hint}
      {footer ? <div className="mt-3">{footer}</div> : null}
    </div>
  );
}
