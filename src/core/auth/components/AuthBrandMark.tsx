import { cn } from "@/shared/utils/cn";

/** `shell` uses a larger render box so the visible mark matches chrome controls (PNG has internal padding). */
export type AuthBrandMarkSize = "default" | "shell";

interface AuthBrandMarkProps {
  className?: string;
  imgClassName?: string;
  size?: AuthBrandMarkSize;
}

const sizeImgClass: Record<AuthBrandMarkSize, string> = {
  default:
    "h-auto w-[19.5rem] max-h-16 object-contain object-left sm:w-[21rem] sm:max-h-[4.25rem]",
  shell: cn(
    "h-14 w-auto max-h-14 object-contain object-left",
    "sm:h-16 sm:max-h-16",
    /* Grow up + right from the bottom-left anchor so HUD buttons stay put */
    "origin-bottom-left scale-[1.1] sm:scale-[1.12]",
  ),
};

export function AuthBrandMark({
  className,
  imgClassName,
  size = "default",
}: AuthBrandMarkProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center overflow-visible leading-none",
        className,
      )}
    >
      <img
        src="/brand-logos/logo.png"
        alt="Xander Creditors"
        className={cn("block", sizeImgClass[size], imgClassName)}
        width={336}
        height={68}
        decoding="async"
      />
    </div>
  );
}
