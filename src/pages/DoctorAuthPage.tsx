import { useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { login } from "../api/auth";
import type { Clinic } from "../types";
import Input from "../components/input";
import Button from "../components/button";

type Props = {
  clinics?: Clinic[];
  onAuthSuccess: () => void;
};

function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userName");
  localStorage.removeItem("userMobile");
}

export default function DoctorAuthPage({ onAuthSuccess }: Props) {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const cleanMobile = mobile.trim();
    if (!cleanMobile || !password.trim()) {
      setError("لطفاً نام کاربری و رمز عبور را وارد کنید.");
      return;
    }

    setLoading(true);
    try {
      const data = await login(cleanMobile, password);

      if (data.user.role !== "doctor") {
        clearSession();
        setError("این حساب پزشک نیست. از «ورود / ثبت‌نام کاربر» وارد شوید.");
        return;
      }

      toast.success("ورود پزشک با موفقیت انجام شد.");
      onAuthSuccess();
    } catch (err) {
      console.error("خطا در ورود پزشک:", err);

      if (isAxiosError(err)) {
        if (!err.response) {
          setError(
            "ارتباط با سرور برقرار نشد. اینترنت یا آدرس سرور را بررسی کنید.",
          );
          return;
        }

        const message = err.response.data?.message;
        if (typeof message === "string" && message.trim()) {
          setError(message);
          return;
        }
      }

      setError("نام کاربری یا رمز عبور اشتباه است.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="mx-auto max-w-sm rounded-xl bg-blue-50 p-8 shadow flex flex-col gap-4"
      dir="rtl"
    >
      <h1 className="text-xl font-bold text-center text-gray-800">ورود پزشک</h1>

      <p className="text-sm text-center text-gray-600">
        نام کاربری و رمز عبور را وارد کنید.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input
          type="tel"
          dir="ltr"
          placeholder="نام کاربری (شماره موبایل)"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent text-right"
          required
        />

        <Input
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
          required
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          type="submit"
          disabled={loading}
          className="w-full disabled:opacity-40 bg-blue-300 text-white hover:bg-blue-400"
        >
          {loading ? "در حال پردازش..." : "ورود"}
        </Button>
      </form>
    </div>
  );
}
