import { useState } from "react";
import { login } from "../api/auth";
import Input from "../components/input";
import Button from "../components/button";
import RegisterPage from "./RegisterPage";

type Props = {
  onLogin: () => void;
};

type AuthTab = "login" | "register";

export default function LoginPage({ onLogin }: Props) {
  const [tab, setTab] = useState<AuthTab>("login");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(mobile, password);
      onLogin();
    } catch (err) {
      console.error(err);
      setError("موبایل یا رمز اشتباه است");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-blue-200 px-4"
      dir="rtl"
    >
      <div className="bg-blue-50 p-8 rounded-xl shadow w-full max-w-sm flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2 rounded-lg bg-blue-100 p-1">
          <Button
            type="button"
            onClick={() => {
              setTab("login");
              setError("");
            }}
            className={`rounded-md py-1.5 text-sm font-semibold transition cursor-pointer ${
              tab === "login"
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            ورود
          </Button>
          <Button
            type="button"
            onClick={() => {
              setTab("register");
              setError("");
            }}
            className={`rounded-md py-1.5 text-sm font-semibold transition cursor-pointer ${
              tab === "register"
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            ثبت‌نام
          </Button>
        </div>

        <h1 className="text-xl font-bold text-center text-gray-800">
          {tab === "login" ? "ورود به سامانه" : "ثبت‌نام در سامانه"}
        </h1>

        {tab === "login" ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              type="text"
              placeholder="شماره موبایل"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="input input-bordered w-full text-gray-800 focus:outline-blue-200 focus:ring-0 focus:border-transparent"
              required
            />

            <Input
              type="password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full text-gray-800 focus:outline-blue-200 focus:ring-0 focus:border-transparent"
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full disabled:opacity-40 bg-blue-300 text-white hover:bg-blue-400"
            >
              {loading ? "در حال ورود..." : "ورود"}
            </Button>
          </form>
        ) : (
          <RegisterPage onSuccess={() => setTab("login")} />
        )}
      </div>
    </div>
  );
}
