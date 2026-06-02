import {
  DEFAULT_CURRENCY,
  DEFAULT_LOCALE,
} from "../config/locale.config.util";

export type CurrencyFormatOptions = {
  locale?: string;
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  notation?: "standard" | "compact";
};

export function formatCurrency(
  amount: number,
  options?: CurrencyFormatOptions,
): string {
  return new Intl.NumberFormat(options?.locale ?? DEFAULT_LOCALE, {
    style: "currency",
    currency: options?.currency ?? DEFAULT_CURRENCY,
    minimumFractionDigits: options?.minimumFractionDigits,
    maximumFractionDigits: options?.maximumFractionDigits,
    notation: options?.notation ?? "standard",
  }).format(amount);
}
