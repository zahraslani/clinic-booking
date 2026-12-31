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
import type { Appointment, Clinic, Doctor } from "./types";
import { AUTH_EXPIRED_EVENT } from "./api/client";
import { clearStoredSession, readSession, type Session } from "./api/auth";
import { useAppData } from "./hooks/useAppData";
import Header from "./components/Header";
import LoginPage from "./pages/LoginPage";
import DoctorAuthPage from "./pages/DoctorAuthPage";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import PatientPage from "./pages/PatientPanel/PatientPage";
import DoctorPage from "./pages/DoctorPanel/DoctorPage";
import AdminPanel from "./pages/AdminPanel/AdminPage";

type BookingDraft = {
  appointment: Appointment;
  returnTo: string;
};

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
  const homePath = isAdmin ? "/admin" : isDoctor ? "/doctor" : "/";

  const data = useAppData(session);

  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);
  const draftAppointment = bookingDraft?.appointment ?? null;
  const clearDraft = () => setBookingDraft(null);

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
    setBookingDraft(null);
    navigate("/");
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

    return data.bookAppointment(newAppointment);
  }

  return (
    <div className="min-h-screen bg-blue-200" dir="rtl">
      <Header
        role={session.role}
        isLoggedIn={isLoggedIn}
        homePath={homePath}
        onLogout={logout}
      />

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
                  clinics={data.clinics}
                  doctors={data.doctors}
                  appointments={data.appointments}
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
                clinics={data.clinics}
                doctors={data.doctors}
                appointments={data.appointments}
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
                  doctors={data.doctors}
                  appointments={data.appointments}
                  onCancel={data.cancelAppointment}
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
                  clinics={data.clinics}
                  doctors={data.doctors}
                  appointments={data.appointments}
                />
              </RequireRole>
            }
          />

          <Route
            path="/doctor/profile"
            element={
              <RequireRole allowed="doctor" role={session.role}>
                <DoctorProfilePage
                  doctors={data.doctors}
                  clinics={data.clinics}
                  onUpdateDoctor={data.updateDoctor}
                />
              </RequireRole>
            }
          />

          <Route
            path="/admin"
            element={
              <RequireRole allowed="admin" role={session.role}>
                <AdminPanel
                  clinics={data.clinics}
                  doctors={data.doctors}
                  appointments={data.appointments}
                  onAddClinic={data.addClinic}
                  onUpdateClinic={data.updateClinic}
                  onDeleteClinic={data.deleteClinic}
                  onAddDoctor={data.addDoctor}
                  onUpdateDoctor={data.updateDoctor}
                  onDeleteDoctor={data.deleteDoctor}
                  onCancel={data.cancelAppointment}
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
