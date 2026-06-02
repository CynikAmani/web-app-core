/**
 * Single source of truth for shared UI class composition.
 * Compose primitives via `ui.compose.*` — avoid duplicating variant × size strings.
 */

type ClassValue = string | false | null | undefined;

/** Join class segments (use with `cn` from `@/shared/utils/cn` when merging overrides). */
export function uiClass(...parts: ClassValue[]): string {
  return parts.filter(Boolean).join(" ");
}

/* -------------------------------------------------------------------------- */
/* Shared tokens (DRY)                                                        */
/* -------------------------------------------------------------------------- */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const disabled = "disabled:pointer-events-none disabled:opacity-50";

const transition = "transition-colors duration-200";

const interactive = uiClass(focusRing, disabled, transition);

/* -------------------------------------------------------------------------- */
/* Primitives                                                                 */
/* -------------------------------------------------------------------------- */

const layout = {
  container: {
    page: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
    narrow: "mx-auto w-full max-w-3xl px-4 sm:px-6",
  },
  stack: {
    sm: "flex flex-col gap-2",
    md: "flex flex-col gap-4",
    lg: "flex flex-col gap-6",
    xl: "flex flex-col gap-8",
  },
  flex: {
    center: "flex items-center justify-center",
    between: "flex items-center justify-between",
    colCenter: "flex flex-col items-center justify-center",
  },
  grid: {
    responsive: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
  },
} as const;

const button = {
  base: uiClass(
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center font-medium",
    interactive,
  ),
  sizes: {
    sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
    md: "h-9 gap-2 rounded-lg px-4 text-sm",
    lg: "h-11 gap-2 rounded-xl px-6 text-base",
  },
  variants: {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
    ghost: "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
    destructive: "bg-destructive text-primary-foreground hover:bg-destructive/90",
    brand: "bg-brand-dark text-primary-foreground hover:bg-brand-dark/90",
    brandOutline:
      "border border-brand bg-transparent text-brand hover:bg-brand hover:text-primary-foreground",
    destructiveOutline:
      "border border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-primary-foreground",
  },
} as const;

const card = {
  base: "rounded-lg border border-border bg-card text-card-foreground shadow-sm",
  density: {
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  },
} as const;

const input = {
  base: uiClass(
    "w-full rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground",
    "placeholder:text-muted-foreground",
    focusRing,
  ),
  states: {
    default: "focus-visible:border-primary",
    error:
      "border-destructive focus-visible:border-destructive focus-visible:ring-destructive",
  },
} as const;

const badge = {
  base: "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
  variants: {
    default: "bg-accent text-accent-foreground",
    brand: "bg-brand/10 text-brand",
    destructive: "bg-destructive/10 text-destructive",
  },
} as const;

const typography = {
  font: {
    sans: "font-sans",
  },
  heading: {
    hero: "text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl",
    lg: "text-2xl font-semibold tracking-tight",
    md: "text-xl font-medium tracking-tight",
    sm: "text-lg font-medium",
  },
  text: {
    primary: "text-foreground",
    secondary: "text-muted-foreground",
    muted: "text-muted-foreground/80",
    brand: "text-brand",
    destructive: "text-destructive",
  },
} as const;

const surface = {
  elevated: "rounded-lg border border-border bg-card shadow-sm",
  muted: "rounded-lg bg-muted/50",
  inset: "rounded-lg border border-border bg-muted/30",
  divider: "border-t border-border",
  dividerBrand: "border-t border-brand",
} as const;

const interactiveTokens = {
  focus: focusRing,
  disabled,
  transition,
  hover: "hover:bg-accent hover:text-accent-foreground",
} as const;

/* -------------------------------------------------------------------------- */
/* Composition helpers                                                        */
/* -------------------------------------------------------------------------- */

function composeButton(
  variant: keyof typeof button.variants,
  size: keyof typeof button.sizes,
  className?: string,
) {
  return uiClass(button.base, button.sizes[size], button.variants[variant], className);
}

function composeCard(density: keyof typeof card.density = "md", className?: string) {
  return uiClass(card.base, card.density[density], className);
}

function composeInput(state: keyof typeof input.states = "default", className?: string) {
  return uiClass(input.base, input.states[state], className);
}

function composeBadge(variant: keyof typeof badge.variants = "default", className?: string) {
  return uiClass(badge.base, badge.variants[variant], className);
}

/* -------------------------------------------------------------------------- */
/* Public API                                                                 */
/* -------------------------------------------------------------------------- */

export const ui = {
  layout,
  button,
  card,
  input,
  badge,
  typography,
  surface,
  interactive: interactiveTokens,
  compose: {
    button: composeButton,
    card: composeCard,
    input: composeInput,
    badge: composeBadge,
  },
} as const;

export type ButtonVariant = keyof typeof button.variants;
export type ButtonSize = keyof typeof button.sizes;
export type CardDensity = keyof typeof card.density;
export type InputState = keyof typeof input.states;
export type BadgeVariant = keyof typeof badge.variants;
