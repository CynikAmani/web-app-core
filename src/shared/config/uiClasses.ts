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

/* Tailwind v4 native ring utility with proper offset configurations */
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const disabled = "disabled:pointer-events-none disabled:opacity-50";

const transition = "transition-all duration-200 ease-out";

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
  /** Shared app shell row — keeps sidebar brand + top bar on one baseline. */
  chrome: {
    headerRow: "h-14 lg:h-[3.25rem]",
    headerRowFlex: "flex h-14 items-center lg:h-[3.25rem]",
  },
} as const;

/**
 * Apple-style frosted glass surfaces — shared by sidebar active states,
 * top chrome, glass buttons, and page panels.
 */
const glass = {
  fill: uiClass(
    "border border-white/50 bg-white/55 backdrop-blur-md",
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),inset_0_-1px_0_0_rgba(0,0,0,0.03),0_1px_2px_rgba(0,0,0,0.04)]",
    "dark:border-white/10 dark:bg-white/[0.07]",
    "dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_0_0_rgba(0,0,0,0.25),0_4px_16px_-8px_rgba(0,0,0,0.45)]",
  ),
  specular:
    "bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,255,255,0.72),transparent_58%)] dark:bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,255,255,0.14),transparent_62%)]",
  innerFrame: "ring-1 ring-black/[0.04] dark:ring-white/[0.06]",
  hoverWash: "bg-foreground/[0.035] dark:bg-white/[0.05]",
} as const;

const button = {
  base: uiClass(
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center font-medium tracking-wide active:scale-[0.98]",
    interactive,
  ),
  sizes: {
    sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
    md: "h-9 gap-2 rounded-lg px-4 text-sm",
    lg: "h-11 gap-2 rounded-xl px-6 text-base",
  },
  variants: {
    /* Uses opacity safely across raw HSL tokens */
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
    ghost:
      "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    brand: "bg-brand text-primary-foreground hover:bg-brand-dark",
    brandOutline:
      "border border-brand bg-transparent text-brand hover:bg-brand hover:text-primary-foreground",
    destructiveOutline:
      "border border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-destructive-foreground",
    glass: uiClass(
      glass.fill,
      "relative overflow-hidden text-foreground",
      "hover:brightness-[1.03] active:brightness-[0.98]",
    ),
  },
} as const;

const card = {
  /* Connected seamlessly with the new 0.75rem rounded corner system */
  base: "rounded-lg border border-border bg-card text-card-foreground shadow-sm",
  density: {
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  },
} as const;

const input = {
  /* Updated to bg-secondary to handle form element depth levels across dark mode */
  base: uiClass(
    "w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground",
    "placeholder:text-muted-foreground/60 transition-colors duration-150",
    focusRing,
  ),
  states: {
    default: "focus-visible:border-primary/60",
    error:
      "border-destructive focus-visible:border-destructive focus-visible:ring-destructive",
  },
} as const;

const badge = {
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-tight",
  variants: {
    default: "bg-muted text-muted-foreground",
    brand: "bg-accent text-accent-foreground",
    destructive: "bg-destructive/10 text-destructive dark:bg-destructive/20",
  },
} as const;

const typography = {
  font: {
    sans: "font-sans",
  },
  heading: {
    hero: "text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl text-foreground",
    lg: "text-2xl font-semibold tracking-tight text-foreground",
    md: "text-xl font-medium tracking-tight text-foreground",
    sm: "text-lg font-medium text-foreground",
  },
  text: {
    primary: "text-foreground",
    secondary: "text-muted-foreground",
    muted: "text-muted-foreground/75",
    brand: "text-brand",
    destructive: "text-destructive",
  },
} as const;

const surface = {
  elevated: "rounded-lg border border-border bg-card shadow-sm",
  muted: "rounded-lg bg-muted",
  inset: "rounded-lg border border-border bg-muted/40",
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

function composeGlassSurface(className?: string) {
  return uiClass(
    "relative overflow-hidden rounded-xl",
    glass.fill,
    className,
  );
}

function composeGlassButton(
  size: keyof typeof button.sizes = "sm",
  className?: string,
) {
  return uiClass(button.base, button.sizes[size], button.variants.glass, className);
}

function composeGlassBar(className?: string) {
  return uiClass(
    "relative overflow-hidden rounded-2xl",
    glass.fill,
    className,
  );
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
  glass,
  interactive: interactiveTokens,
  compose: {
    button: composeButton,
    card: composeCard,
    input: composeInput,
    badge: composeBadge,
    glassSurface: composeGlassSurface,
    glassButton: composeGlassButton,
    glassBar: composeGlassBar,
  },
} as const;

export type ButtonVariant = keyof typeof button.variants;
export type ButtonSize = keyof typeof button.sizes;
export type CardDensity = keyof typeof card.density;
export type InputState = keyof typeof input.states;
export type BadgeVariant = keyof typeof badge.variants;
export type GlassTokens = typeof glass;