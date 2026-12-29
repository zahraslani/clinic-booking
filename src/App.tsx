import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { LogOut } from "lucide-react";
import type { Appointment, Clinic, Doctor } from "./types";
import {
  getClinics,
  createClinic,
  updateClinic as updateClinicApi,
  setClinicActive,
} from "./api/clinic";
import {
  getDoctors,
  createDoctor,
  updateDoctor as updateDoctorApi,
  setDoctorActive,
} from "./api/doctor";
import {
  createAppointment,
  getAppointments,
  cancelAppointment as cancelAppointmentApi,
} from "./api/appointment";
import LoginPage from "./pages/LoginPage";
import DoctorAuthPage from "./pages/DoctorAuthPage";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import PatientPage from "./pages/PatientPanel/PatientPage";
import DoctorPage from "./pages/DoctorPanel/DoctorPage";
import AdminPanel from "./pages/AdminPanel/AdminPage";
import Button from "./components/button";

type Page =
  | "booking"
  | "search"
  | "doctorAuth"
  | "userAuth"
  | "myAppointments"
  | "doctorPanel"
  | "admin";

type Session = {
  token: string | null;
  role: string | null;
};

function readSession(): Session {
  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
  };
}

function tabClass(active: boolean) {
  return active
    ? "text-blue-600 font-bold bg-blue-100 border-0 whitespace-nowrap"
    : "hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800 whitespace-nowrap";
}

export default function App() {
  const [session, setSession] = useState<Session>(readSession);
  const isLoggedIn = Boolean(session.token && session.role);

  const [page, setPage] = useState<Page>(() => {
    const current = readSession();
    if (current.role === "admin") return "admin";
    if (current.role === "doctor") return "doctorPanel";
    return "booking";
  });

  const [focusClinicId, setFocusClinicId] = useState<number | null>(null);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  function navigateTo(nextPage: Page) {
    setFocusClinicId(null);
    setPage(nextPage);
  }

  function openClinicFromSearch(clinicId: number) {
    setFocusClinicId(clinicId);
    setPage("booking");
  }

  useEffect(() => {
    getClinics()
      .then(setClinics)
      .catch((err) => console.error("خطا در کلینیک‌ها:", err));
  }, []);

  useEffect(() => {
    getDoctors()
      .then(setDoctors)
      .catch((err) => console.error("خطا در دکترها:", err));
  }, [session.role]);

  useEffect(() => {
    if (!isLoggedIn) {
      setAppointments([]);
      return;
    }

    getAppointments()
      .then(setAppointments)
      .catch((err) => console.error("خطا در نوبت‌ها:", err));
  }, [isLoggedIn]);

  function handleAuthSuccess() {
    const nextSession = readSession();
    setSession(nextSession);
    setFocusClinicId(null);

    if (nextSession.role === "admin") {
      setPage("admin");
    } else if (nextSession.role === "doctor") {
      setPage("doctorPanel");
    } else {
      setPage("booking");
    }
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setSession({ token: null, role: null });
    setAppointments([]);
    navigateTo("booking");
  }

  async function addClinic(newClinic: Clinic): Promise<boolean> {
    try {
      const created = await createClinic(newClinic);
      setClinics((prev) => [...prev, created]);
      return true;
    } catch (err) {
      console.error("خطا در ساخت کلینیک:", err);
      return false;
    }
  }

  async function updateClinic(updated: Clinic): Promise<boolean> {
    try {
      await updateClinicApi(updated.id, {
        name: updated.name,
        address: updated.address,
      });
      setClinics((prev) =>
        prev.map((c) => (c.id === updated.id ? { ...c, ...updated } : c)),
      );
      return true;
    } catch (err) {
      console.error("خطا در ویرایش کلینیک:", err);
      return false;
    }
  }

  async function deleteClinic(id: number): Promise<boolean> {
    try {
      await setClinicActive(id, false);
      setClinics((prev) => prev.filter((c) => c.id !== id));
      return true;
    } catch (err) {
      console.error("خطا در غیرفعال کردن کلینیک:", err);
      toast.error("خطا در غیرفعال کردن کلینیک");
      return false;
    }
  }

  async function addDoctor(newDoctor: Doctor): Promise<boolean> {
    try {
      await createDoctor(newDoctor);
      const fresh = await getDoctors();
      setDoctors(fresh);
      return true;
    } catch (err) {
      console.error("خطا در ساخت پزشک:", err);
      return false;
    }
  }

  async function updateDoctor(updated: Doctor): Promise<boolean> {
    try {
      await updateDoctorApi(updated.id, updated);
      const fresh = await getDoctors();
      setDoctors(fresh);
      return true;
    } catch (err) {
      console.error("خطا در ویرایش پزشک:", err);
      return false;
    }
  }

  async function deleteDoctor(id: number): Promise<boolean> {
    try {
      await setDoctorActive(id, false);
      setDoctors((prev) => prev.filter((d) => d.id !== id));
      return true;
    } catch (err) {
      console.error("خطا در غیرفعال کردن پزشک:", err);
      toast.error("خطا در غیرفعال کردن پزشک");
      return false;
    }
  }

  async function addAppointment(newAppointment: Appointment): Promise<boolean> {
    if (!isLoggedIn) {
      toast.error("لطفاً اول وارد حساب کاربری شوید.");
      navigateTo("userAuth");
      return false;
    }

    try {
      await createAppointment(newAppointment);
      const fresh = await getAppointments();
      setAppointments(fresh);
      return true;
    } catch (err) {
      console.error("خطا در ایجاد نوبت:", err);
      toast.error("خطا در ایجاد نوبت");
      return false;
    }
  }

  async function cancelAppointment(id: number): Promise<boolean> {
    try {
      await cancelAppointmentApi(id);
      const fresh = await getAppointments();
      setAppointments(fresh);
      return true;
    } catch (err) {
      console.error("خطا در لغو نوبت:", err);
      toast.error("خطا در لغو نوبت");
      return false;
    }
  }

  return (
    <div className="min-h-screen bg-blue-200" dir="rtl">
      <header className="bg-blue-50 shadow-sm mb-4 w-full text-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col lg:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateTo("booking")}
            className="text-base sm:text-xl font-bold whitespace-nowrap cursor-pointer"
          >
            سامانه نوبت دهی آنلاین
          </button>

          <nav className="flex flex-wrap justify-center gap-2">
            {!isLoggedIn && (
              <Button
                onClick={() => navigateTo("doctorAuth")}
                className={tabClass(page === "doctorAuth")}
              >
                ورود / ثبت‌نام پزشک
              </Button>
            )}

            <Button
              onClick={() => navigateTo("booking")}
              className={tabClass(page === "booking")}
            >
              نوبت‌دهی
            </Button>

            <Button
              onClick={() => navigateTo("search")}
              className={tabClass(page === "search")}
            >
              جستجو
            </Button>

            {isLoggedIn && session.role === "patient" && (
              <Button
                onClick={() => navigateTo("myAppointments")}
                className={tabClass(page === "myAppointments")}
              >
                نوبت‌های من
              </Button>
            )}

            {isLoggedIn && session.role === "doctor" && (
              <Button
                onClick={() => navigateTo("doctorPanel")}
                className={tabClass(page === "doctorPanel")}
              >
                پنل پزشک
              </Button>
            )}

            {isLoggedIn && session.role === "admin" && (
              <Button
                onClick={() => navigateTo("admin")}
                className={tabClass(page === "admin")}
              >
                پنل ادمین
              </Button>
            )}
          </nav>

          {!isLoggedIn && (
            <Button
              onClick={() => navigateTo("userAuth")}
              className={tabClass(page === "userAuth")}
            >
              ورود / ثبت‌نام کاربر
            </Button>
          )}

          {isLoggedIn && (
            <Button
              onClick={logout}
              className="hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800 whitespace-nowrap"
            >
              خروج
              <LogOut className="text-red-600" />
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-8">
        {page === "booking" && (
          <HomePage
            key={focusClinicId ?? "all"}
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            onAddAppointment={addAppointment}
            focusClinicId={focusClinicId}
          />
        )}

        {page === "search" && (
          <SearchPage
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            onAddAppointment={addAppointment}
            onSelectClinic={openClinicFromSearch}
          />
        )}

        {page === "doctorAuth" && (
          <DoctorAuthPage clinics={clinics} onAuthSuccess={handleAuthSuccess} />
        )}

        {page === "userAuth" && <LoginPage onLogin={handleAuthSuccess} />}

        {page === "myAppointments" &&
          isLoggedIn &&
          session.role === "patient" && (
            <PatientPage
              doctors={doctors}
              appointments={appointments}
              onCancel={cancelAppointment}
              query=""
            />
          )}

        {page === "doctorPanel" && isLoggedIn && session.role === "doctor" && (
          <DoctorPage
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            query=""
          />
        )}

        {page === "admin" && isLoggedIn && session.role === "admin" && (
          <AdminPanel
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            onAddClinic={addClinic}
            onUpdateClinic={updateClinic}
            onDeleteClinic={deleteClinic}
            onAddDoctor={addDoctor}
            onUpdateDoctor={updateDoctor}
            onDeleteDoctor={deleteDoctor}
            onCancel={cancelAppointment}
            query=""
          />
        )}
      </main>

      <Toaster position="top-center" richColors dir="rtl" />
    </div>
  );
}
