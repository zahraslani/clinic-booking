import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import Button from "./button";

type Props = {
  role: string | null;
  isLoggedIn: boolean;
  homePath: string;
  onLogout: () => void;
};

function tabClass(active: boolean) {
  return active
    ? "text-blue-600 font-bold bg-blue-100 border-0 whitespace-nowrap"
    : "hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800 whitespace-nowrap";
}

export default function Header({
  role,
  isLoggedIn,
  homePath,
  onLogout,
}: Props) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isDoctor = isLoggedIn && role === "doctor";
  const isAdmin = isLoggedIn && role === "admin";
  const isPatient = isLoggedIn && role === "patient";

  return (
    <header className="bg-blue-50 shadow-sm mb-4 w-full text-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col lg:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate(homePath)}
          className="text-base sm:text-xl font-bold whitespace-nowrap cursor-pointer"
        >
          سامانه نوبت دهی آنلاین
        </button>

        <nav className="flex flex-wrap justify-center gap-2">
          {isAdmin && (
            <Button
              onClick={() => navigate("/admin")}
              className={tabClass(pathname === "/admin")}
            >
              پنل من
            </Button>
          )}

          {!isDoctor && !isAdmin && (
            <Button
              onClick={() => navigate("/")}
              className={tabClass(pathname === "/")}
            >
              نوبت‌دهی
            </Button>
          )}

          {!isLoggedIn && (
            <Button
              onClick={() => navigate("/doctor-auth")}
              className={tabClass(pathname === "/doctor-auth")}
            >
              ورود پزشک
            </Button>
          )}

          {isDoctor && (
            <Button
              onClick={() => navigate("/doctor")}
              className={tabClass(pathname === "/doctor")}
            >
              پنل من
            </Button>
          )}

          {isPatient && (
            <Button
              onClick={() => navigate("/my-appointments")}
              className={tabClass(pathname === "/my-appointments")}
            >
              نوبت‌های من
            </Button>
          )}

          <Button
            onClick={() => navigate("/search")}
            className={tabClass(pathname === "/search")}
          >
            جستجو
          </Button>
        </nav>

        {!isLoggedIn && (
          <Button
            onClick={() => navigate("/login")}
            className={tabClass(pathname === "/login")}
          >
            ورود / ثبت‌نام کاربر
          </Button>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {isDoctor && (
            <Button
              type="button"
              onClick={() => navigate("/doctor/profile")}
              aria-label="اطلاعات پزشک"
              className={tabClass(pathname === "/doctor/profile")}
            >
              <User className="w-5 h-5" />
            </Button>
          )}

          {isPatient && (
            <Button
              type="button"
              onClick={() => navigate("/my-profile")}
              aria-label="اطلاعات من"
              className={tabClass(pathname === "/my-profile")}
            >
              <User className="w-5 h-5" />
            </Button>
          )}

          {isLoggedIn && (
            <Button
              onClick={onLogout}
              className="hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800 whitespace-nowrap"
            >
              خروج
              <LogOut className="text-red-600" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
