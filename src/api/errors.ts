import { isAxiosError } from "axios";

export function getErrorMessage(err: unknown, fallback: string): string {
  if (isAxiosError(err)) {
    if (!err.response) {
      return "ارتباط با سرور برقرار نشد. اینترنت یا آدرس سرور را بررسی کنید.";
    }

    const message = err.response.data?.message;
    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return fallback;
}

export function isDuplicateError(err: unknown): boolean {
  if (!isAxiosError(err) || !err.response) return false;
  if (err.response.status === 409) return true;

  const message = String(err.response.data?.message ?? "").toLowerCase();
  return ["already", "exists", "duplicate", "تکراری"].some((word) =>
    message.includes(word),
  );
}