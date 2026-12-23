import { useState } from "react";
import { login } from "../api/auth";
import Input from "../components/input";
import Button from "../components/button";

type Props = {
  onLogin: () => void;
};

export default function LoginPage({ onLogin }: Props) {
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
      className="min-h-screen flex items-center justify-center bg-blue-200"
      dir="rtl"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-blue-50  p-8 rounded-xl shadow w-full max-w-sm flex flex-col gap-4"
      >
        <h1 className="text-xl font-bold text-center text-gray-800">
          ورود به سامانه
        </h1>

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
          className="btn btn-primary w-full"
        >
          {loading ? "در حال ورود..." : "ورود"}
        </Button>
      </form>
    </div>
  );
}
