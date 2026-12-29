import { useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { login, register, type RegisterPayload } from "../api/auth";
import type { Clinic } from "../types";
import Input from "../components/input";
import Button from "../components/button";
import Select from "../components/select";

type Props = {
  clinics?: Clinic[];
  onAuthSuccess: () => void;
};

type Mode = "login" | "register";

export default function DoctorAuthPage({ clinics = [], onAuthSuccess }: Props) {
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [clinicId, setClinicId] = useState<string>(
    clinics[0] ? String(clinics[0].id) : "",
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const cleanMobile = mobile.trim();
    if (!cleanMobile || !password.trim()) {
      setError("لطفاً شماره موبایل و رمز عبور را وارد کنید.");
      return;
    }

    if (mode === "register" && (!name.trim() || !specialty.trim())) {
      setError("لطفاً نام و تخصص پزشک را وارد کنید.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        await login(cleanMobile, password);
        toast.success("ورود پزشک با موفقیت انجام شد.");
        onAuthSuccess();
      } else {
        const payload: RegisterPayload = {
          role: "doctor",
          name: name.trim(),
          mobile: cleanMobile,
          password,
          specialty: specialty.trim(),
          clinicId: clinicId ? Number(clinicId) : undefined,
        };
        await register(payload);
        toast.success("ثبت‌نام پزشک انجام شد. اکنون وارد شوید.");
        setMode("login");
        setPassword("");
      }
    } catch (err) {
      console.error("خطا در احراز هویت پزشک:", err);

      if (isAxiosError(err)) {
        const status = err.response?.status;
        const rawMsg = String(err.response?.data?.message ?? "").toLowerCase();

        if (mode === "register" && status === 409) {
          setError("این شماره موبایل قبلاً ثبت‌نام شده است.");
          return;
        }

        if (
          mode === "register" &&
          (rawMsg.includes("already") ||
            rawMsg.includes("exists") ||
            rawMsg.includes("duplicate") ||
            rawMsg.includes("تکراری"))
        ) {
          setError("این شماره موبایل قبلاً ثبت‌نام شده است.");
          return;
        }

        if (
          typeof err.response?.data?.message === "string" &&
          err.response.data.message.trim()
        ) {
          setError(err.response.data.message);
          return;
        }
      }

      setError(
        mode === "login"
          ? "شماره موبایل یا رمز عبور اشتباه است."
          : "ثبت‌نام پزشک انجام نشد. اطلاعات را بررسی کنید.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="mx-auto max-w-sm rounded-xl bg-blue-50 p-8 shadow flex flex-col gap-4"
      dir="rtl"
    >
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-blue-100 p-1">
        <Button
          type="button"
          onClick={() => {
            setMode("login");
            setError("");
          }}
          className={`rounded-md py-1.5 text-sm font-semibold transition cursor-pointer ${
            mode === "login"
              ? "bg-white text-gray-800 shadow-sm"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          ورود پزشک
        </Button>
        <Button
          type="button"
          onClick={() => {
            setMode("register");
            setError("");
          }}
          className={`rounded-md py-1.5 text-sm font-semibold transition cursor-pointer ${
            mode === "register"
              ? "bg-white text-gray-800 shadow-sm"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          ثبت‌نام پزشک
        </Button>
      </div>

      <h1 className="text-xl font-bold text-center text-gray-800">
        {mode === "login" ? "ورود پزشک" : "ثبت‌نام پزشک"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {mode === "register" && (
          <Input
            type="text"
            placeholder="نام و نام خانوادگی"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
            required
          />
        )}

        <Input
          type="tel"
          dir="ltr"
          placeholder="شماره موبایل"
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

        {mode === "register" && (
          <>
            <Input
              type="text"
              placeholder="تخصص (مثلاً قلب و عروق)"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
              required
            />

            {clinics.length > 0 && (
              <Select
                value={clinicId}
                onChange={(e) => setClinicId(e.target.value)}
                className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
              >
                {clinics.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            )}
          </>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          type="submit"
          disabled={loading}
          className="w-full disabled:opacity-40 bg-blue-300 text-white hover:bg-blue-400"
        >
          {loading ? "در حال پردازش..." : mode === "login" ? "ورود" : "ثبت‌نام"}
        </Button>
      </form>
    </div>
  );
}
