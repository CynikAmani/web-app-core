import {
  DEFAULT_LOCALE,
  DEFAULT_TIMEZONE,
} from "../config/locale.config.util";

export type DateFormatOptions = {
  locale?: string;
  timeZone?: string;
};

function resolveOptions(options?: DateFormatOptions) {
  return {
    locale: options?.locale ?? DEFAULT_LOCALE,
    timeZone: options?.timeZone ?? DEFAULT_TIMEZONE,
  };
}

export function parseToDate(input: Date | string | number): Date | null {
  if (input instanceof Date) {
    return Number.isNaN(input.getTime()) ? null : input;
  }

  const date = new Date(input);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateLong(
  input: Date | string | number,
  options?: DateFormatOptions,
): string {
  const date = parseToDate(input);
  if (!date) return "";

  const { locale, timeZone } = resolveOptions(options);
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatDateTime(
  input: Date | string | number,
  options?: DateFormatOptions,
): string {
  const date = parseToDate(input);
  if (!date) return "";

  return `${formatDateLong(date, options)} at ${formatTime(date, options)}`;
}

export function formatDateShort(
  input: Date | string | number,
  options?: DateFormatOptions,
): string {
  const date = parseToDate(input);
  if (!date) return "";

  const { locale, timeZone } = resolveOptions(options);
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    dateStyle: "short",
  }).format(date);
}

export function formatTime(
  input: Date | string | number,
  options?: DateFormatOptions,
): string {
  const date = parseToDate(input);
  if (!date) return "";

  const { locale, timeZone } = resolveOptions(options);
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

export function formatISODate(
  input: Date | string | number,
  options?: DateFormatOptions,
): string {
  const date = parseToDate(input);
  if (!date) return "";

  const { timeZone } = resolveOptions(options);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
