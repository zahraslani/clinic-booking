import { useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { register, type RegisterPayload } from "../api/auth";
import Button from "../components/button";
import Input from "../components/input";

type Props = {
  onSuccess: (mobile?: string) => void;
};

export default function RegisterPage({ onSuccess }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !password.trim()) {
      toast.error("لطفاً نام، شماره موبایل و رمز عبور را وارد کنید.");
      return;
    }

    const mobile = phone.trim();
    setSubmitting(true);

    try {
      const payload: RegisterPayload = {
        role: "patient",
        name: name.trim(),
        mobile,
        password,
      };

      await register(payload);
      toast.success("ثبت‌نام با موفقیت انجام شد. اکنون وارد شوید.");
      onSuccess(mobile);
    } catch (err) {
      console.error("خطا در ثبت‌نام:", err);

      if (isAxiosError(err)) {
        const status = err.response?.status;
        const rawMessage = String(
          err.response?.data?.message ?? "",
        ).toLowerCase();

        const isAlreadyRegistered =
          status === 409 ||
          rawMessage.includes("already") ||
          rawMessage.includes("exists") ||
          rawMessage.includes("duplicate") ||
          rawMessage.includes("تکراری") ||
          rawMessage.includes("ثبت");

        if (isAlreadyRegistered) {
          toast.error("این شماره موبایل قبلاً ثبت‌نام شده است.");
          return;
        }

        if (
          typeof err.response?.data?.message === "string" &&
          err.response.data.message.trim()
        ) {
          toast.error(err.response.data.message);
          return;
        }
      }

      toast.error("ثبت‌نام انجام نشد. اطلاعات را بررسی کنید.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="نام و نام خانوادگی"
        className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />

      <Input
        type="tel"
        dir="ltr"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="شماره موبایل"
        className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent text-right"
      />

      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="رمز عبور"
        className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />

      <Button
        type="submit"
        disabled={submitting}
        className="w-full disabled:opacity-40 bg-blue-300 text-white hover:bg-blue-400"
      >
        {submitting ? "در حال ثبت..." : "ثبت‌نام"}
      </Button>
    </form>
  );
}
