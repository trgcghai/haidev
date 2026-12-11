import { clsx, type ClassValue } from "clsx";
import { DateArg, format } from "date-fns";
import { enUS } from "date-fns/locale";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL}${path}`;
}

export function formatDate(date: DateArg<Date> & {}) {
  return format(date, "PPP", {
    locale: enUS,
  });
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}
