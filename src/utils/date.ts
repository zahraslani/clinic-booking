const weekdays = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
  "شنبه",
];

const jalaliFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function dateToPersianDay(dateStr: string): string {
  return weekdays[new Date(dateStr + "T00:00:00").getDay()];
}

export function toJalali(dateStr: string): string {
  return jalaliFormatter.format(new Date(dateStr + "T00:00:00"));
}

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}