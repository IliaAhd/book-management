import { format } from "date-fns-jalali";

export function date(fullDate?: Date) {
  return format(fullDate ?? new Date(), "yyyy-MM-dd").replaceAll("-", "/");
}

export function weak() {
  return format(new Date(), "eee");
}
