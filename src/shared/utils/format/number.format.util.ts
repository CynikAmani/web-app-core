import { DEFAULT_LOCALE } from "../config/locale.config.util";

export type NumberFormatOptions = {
  locale?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
};

export function formatNumber(
  value: number,
  options?: NumberFormatOptions,
): string {
  return new Intl.NumberFormat(options?.locale ?? DEFAULT_LOCALE, {
    minimumFractionDigits: options?.minimumFractionDigits,
    maximumFractionDigits: options?.maximumFractionDigits,
  }).format(value);
}

export function formatPercent(
  value: number,
  options?: NumberFormatOptions,
): string {
  return new Intl.NumberFormat(options?.locale ?? DEFAULT_LOCALE, {
    style: "percent",
    minimumFractionDigits: options?.minimumFractionDigits,
    maximumFractionDigits: options?.maximumFractionDigits,
  }).format(value);
}
