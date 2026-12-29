import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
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
import AdminPanel from "./pages/AdminPanel/AdminPage";
import PatientBookingPage from "./pages/PatientPanel/BookingPage";
import PatientPage from "./pages/PatientPanel/PatientPage";
import DoctorPage from "./pages/DoctorPanel/DoctorPage";
import SearchBar from "./components/Search/SearchBar";
import Button from "./components/button";
import { LogOut } from "lucide-react";

type Page = "booking" | "myAppointments" | "admin";

function tabClass(active: boolean) {
  return active
    ? "text-blue-400 font-bold bg-blue-100 border-0"
    : "hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800";
}

export default function App() {
  const [page, setPage] = useState<Page>(() =>
    localStorage.getItem("role") === "admin" ? "admin" : "booking",
  );

  const [query, setQuery] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!localStorage.getItem("token");
  });

  const [role, setRole] = useState(() => localStorage.getItem("role"));

  const [clinics, setClinics] = useState<Clinic[]>([]);

  useEffect(() => {
    if (!isLoggedIn) return;
    getClinics()
      .then((data) => setClinics(data))
      .catch((err) => console.error("خطا در کلینیک‌ها:", err));
  }, [isLoggedIn]);

  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    if (!isLoggedIn) return;
    getDoctors()
      .then((data) => {
        setDoctors(data);
      })
      .catch((err) => console.error("خطا در دکترها:", err));
  }, [isLoggedIn]);

  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    if (!isLoggedIn) return;
    getAppointments()
      .then((data) => setAppointments(data))
      .catch((err) => console.error("خطا در نوبت‌ها:", err));
  }, [isLoggedIn]);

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

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
    setClinics([]);
    setDoctors([]);
    setAppointments([]);
    setPage("booking");
    setIsLoggedIn(false);
  }

  if (!isLoggedIn || !role) {
    return (
      <LoginPage
        onLogin={() => {
          const newRole = localStorage.getItem("role");
          setRole(newRole);
          setPage(newRole === "admin" ? "admin" : "booking");
          setIsLoggedIn(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-blue-200">
      <header className="bg-blue-200 shadow-sm mb-4 px-4 py-3 w-full text-gray-800">
        <div className="w-full bg-blue-50 mb-3 p-5 rounded-xl max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex-1 flex justify-center sm:justify-start">
            <h1 className="text-base sm:text-xl font-bold whitespace-nowrap">
              سامانه نوبت دهی آنلاین
            </h1>
          </div>

          <nav className="flex-1 flex justify-center">
            {role === "patient" && (
              <ul className="menu menu-horizontal px-1 gap-3">
                <li>
                  <Button
                    onClick={() => setPage("booking")}
                    className={tabClass(page === "booking")}
                  >
                    نوبت دهی
                  </Button>
                </li>
                <li>
                  <Button
                    onClick={() => setPage("myAppointments")}
                    className={tabClass(page === "myAppointments")}
                  >
                    نوبت های من
                  </Button>
                </li>
              </ul>
            )}
          </nav>

          <div className="w-full sm:flex-1">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="جستجو ..."
            />
          </div>
          <div>
            <Button
              onClick={logout}
              className="hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800"
            >
              خروج
              <LogOut className="text-red-600" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-8">
        {role === "patient" && page === "booking" && (
          <PatientBookingPage
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            onAddAppointment={addAppointment}
            query={query}
            onClearQuery={() => setQuery("")}
          />
        )}

        {role === "patient" && page === "myAppointments" && (
          <PatientPage
            doctors={doctors}
            appointments={appointments}
            onCancel={cancelAppointment}
            query={query}
          />
        )}

        {role === "admin" && (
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
            query={query}
          />
        )}

        {role === "doctor" && (
          <DoctorPage
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            query={query}
          />
        )}
      </main>

      <Toaster position="top-center" richColors dir="rtl" />
    </div>
  );
}
