import DoctorProfilePage from "./pages/DoctorPanel/DoctorProfilePage";
import PatientProfilePage from "./pages/PatientPanel/PatientProfilePage";
import { useEffect, useState, type ReactNode } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { Toaster, toast } from "sonner";
import { LogOut, User } from "lucide-react";
import type { Appointment, Clinic, Doctor } from "./types";
import { AUTH_EXPIRED_EVENT } from "./api/client";
import { getErrorMessage } from "./api/errors";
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

type Session = {
  token: string | null;
  role: string | null;
};

type BookingDraft = {
  appointment: Appointment;
  returnTo: string;
};

function readSession(): Session {
  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
  };
}

function clearStoredSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userName");
  localStorage.removeItem("userMobile");
}

function tabClass(active: boolean) {
  return active
    ? "text-blue-600 font-bold bg-blue-100 border-0 whitespace-nowrap"
    : "hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800 whitespace-nowrap";
}

function RequireRole({
  allowed,
  role,
  children,
}: {
  allowed: string;
  role: string | null;
  children: ReactNode;
}) {
  return role === allowed ? <>{children}</> : <Navigate to="/" replace />;
}

type HomeRouteProps = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => Promise<boolean>;
  draft: Appointment | null;
  onDraftUsed: () => void;
};

function HomeRoute(props: HomeRouteProps) {
  const [params] = useSearchParams();
  const clinicParam = params.get("clinic");
  const focusClinicId = clinicParam ? Number(clinicParam) : null;

  return (
    <HomePage
      key={focusClinicId ?? "all"}
      {...props}
      focusClinicId={focusClinicId}
    />
  );
}

export default function App() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const [session, setSession] = useState<Session>(readSession);
  const isLoggedIn = Boolean(session.token && session.role);
  const isDoctor = isLoggedIn && session.role === "doctor";
  const isAdmin = isLoggedIn && session.role === "admin";
  const isPatient = isLoggedIn && session.role === "patient";

  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);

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

  useEffect(() => {
    if (!bookingDraft) return;
    if (pathname === "/login") return;
    if (pathname + search === bookingDraft.returnTo) return;
    setBookingDraft(null);
  }, [pathname, search, bookingDraft]);

  useEffect(() => {
    function handleExpired() {
      clearStoredSession();
      setSession({ token: null, role: null });
      setAppointments([]);
      setBookingDraft(null);
      toast.error("نشست شما تمام شده است. دوباره وارد شوید.", {
        id: "session-expired",
      });
      navigate("/login");
    }

    window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
  }, [navigate]);

  function handleAuthSuccess() {
    const nextSession = readSession();
    setSession(nextSession);

    if (nextSession.role === "patient" && bookingDraft) {
      navigate(bookingDraft.returnTo);
      return;
    }

    setBookingDraft(null);

    if (nextSession.role === "admin") {
      navigate("/admin");
    } else if (nextSession.role === "doctor") {
      navigate("/doctor");
    } else {
      navigate("/");
    }
  }

  function logout() {
    clearStoredSession();
    setSession({ token: null, role: null });
    setAppointments([]);
    setBookingDraft(null);
    navigate("/");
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
      toast.error(getErrorMessage(err, "خطا در غیرفعال کردن کلینیک"));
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
      toast.error(getErrorMessage(err, "خطا در غیرفعال کردن پزشک"));
      return false;
    }
  }

  async function addAppointment(newAppointment: Appointment): Promise<boolean> {
    if (!isLoggedIn) {
      setBookingDraft({
        appointment: newAppointment,
        returnTo: pathname + search,
      });
      toast.error("لطفاً اول وارد حساب کاربری شوید.");
      navigate("/login");
      return false;
    }

    try {
      await createAppointment(newAppointment);
      const fresh = await getAppointments();
      setAppointments(fresh);
      return true;
    } catch (err) {
      console.error("خطا در ایجاد نوبت:", err);
      toast.error(getErrorMessage(err, "خطا در ایجاد نوبت"));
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
      toast.error(getErrorMessage(err, "خطا در لغو نوبت"));
      return false;
    }
  }

  const draftAppointment = bookingDraft?.appointment ?? null;
  const clearDraft = () => setBookingDraft(null);
  const homePath = isAdmin ? "/admin" : isDoctor ? "/doctor" : "/";

  return (
    <div className="min-h-screen bg-blue-200" dir="rtl">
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
                onClick={logout}
                className="hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800 whitespace-nowrap"
              >
                خروج
                <LogOut className="text-red-600" />
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-8">
        <Routes>
          <Route
            path="/"
            element={
              isAdmin ? (
                <Navigate to="/admin" replace />
              ) : isDoctor ? (
                <Navigate to="/doctor" replace />
              ) : (
                <HomeRoute
                  clinics={clinics}
                  doctors={doctors}
                  appointments={appointments}
                  onAddAppointment={addAppointment}
                  draft={draftAppointment}
                  onDraftUsed={clearDraft}
                />
              )
            }
          />

          <Route
            path="/search"
            element={
              <SearchPage
                clinics={clinics}
                doctors={doctors}
                appointments={appointments}
                onAddAppointment={addAppointment}
                onSelectClinic={(id) => navigate(`/?clinic=${id}`)}
                draft={draftAppointment}
                onDraftUsed={clearDraft}
              />
            }
          />

          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to={homePath} replace />
              ) : (
                <LoginPage onLogin={handleAuthSuccess} />
              )
            }
          />

          <Route
            path="/doctor-auth"
            element={
              isLoggedIn ? (
                <Navigate to={homePath} replace />
              ) : (
                <DoctorAuthPage onAuthSuccess={handleAuthSuccess} />
              )
            }
          />

          <Route
            path="/my-appointments"
            element={
              <RequireRole allowed="patient" role={session.role}>
                <PatientPage
                  doctors={doctors}
                  appointments={appointments}
                  onCancel={cancelAppointment}
                />
              </RequireRole>
            }
          />

          <Route
            path="/my-profile"
            element={
              <RequireRole allowed="patient" role={session.role}>
                <PatientProfilePage />
              </RequireRole>
            }
          />

          <Route
            path="/doctor"
            element={
              <RequireRole allowed="doctor" role={session.role}>
                <DoctorPage
                  clinics={clinics}
                  doctors={doctors}
                  appointments={appointments}
                />
              </RequireRole>
            }
          />

          <Route
            path="/doctor/profile"
            element={
              <RequireRole allowed="doctor" role={session.role}>
                <DoctorProfilePage
                  doctors={doctors}
                  clinics={clinics}
                  onUpdateDoctor={updateDoctor}
                />
              </RequireRole>
            }
          />

          <Route
            path="/admin"
            element={
              <RequireRole allowed="admin" role={session.role}>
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
                />
              </RequireRole>
            }
          />

          <Route path="*" element={<Navigate to={homePath} replace />} />
        </Routes>
      </main>

      <Toaster position="top-center" richColors dir="rtl" />
    </div>
  );
}
