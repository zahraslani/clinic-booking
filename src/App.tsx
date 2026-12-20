import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { clinics as initialClinics, doctors as initialDoctors } from "./data";
import type { Appointment, Clinic, Doctor } from "./types";
import Button from "./components/button";
import BookingPage from "./pages/BookingPage";
import AdminPanel from "./pages/AdminPage";
import SearchBar from "./components/Search/SearchBar";

export default function App() {
  const [page, setPage] = useState<"booking" | "admin">("booking");

  const [query, setQuery] = useState("");

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem("doctors-v5");
    return saved ? JSON.parse(saved) : initialDoctors;
  });

  useEffect(() => {
    localStorage.setItem("doctors-v5", JSON.stringify(doctors));
  }, [doctors]);

  const [clinics, setClinics] = useState<Clinic[]>(() => {
    const saved = localStorage.getItem("clinics-v6");
    return saved ? JSON.parse(saved) : initialClinics;
  });

  useEffect(() => {
    localStorage.setItem("clinics-v6", JSON.stringify(clinics));
  }, [clinics]);

  function addClinic(newClinic: Clinic) {
    setClinics((prev) => [...prev, newClinic]);
  }

  function updateClinic(updated: Clinic) {
    setClinics((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  }

  function deleteClinic(id: number) {
    setClinics((prev) => prev.filter((c) => c.id !== id));
  }

  function addDoctor(newDoctor: Doctor) {
    setDoctors((prev) => [...prev, newDoctor]);
  }

  function updateDoctor(updated: Doctor) {
    setDoctors((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
  }

  function deleteDoctor(id: number) {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
  }

  function addAppointment(newAppointment: Appointment) {
    setAppointments((prev) => [...prev, newAppointment]);
  }

  function cancelAppointment(id: number) {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="min-h-screen bg-blue-200">
      <header className="bg-blue-200 shadow-sm mb-4 px-4 py-3 w-full text-gray-800">
        <div className="bg-blue-50 mb-3 p-5 rounded-xl max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex-1 flex justify-center sm:justify-start">
            <h1 className="text-base sm:text-xl font-bold whitespace-nowrap">
              سامانه نوبت دهی آنلاین
            </h1>
          </div>

          <nav className="flex-1 flex justify-center">
            <ul className="menu menu-horizontal px-1 gap-3">
              <li>
                <Button
                  onClick={() => setPage("booking")}
                  className={
                    page === "booking"
                      ? "text-blue-400 font-bold bg-blue-100 border-0"
                      : "hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800"
                  }
                >
                  نوبت دهی
                </Button>
              </li>
              <li>
                <Button
                  onClick={() => setPage("admin")}
                  className={
                    page === "admin"
                      ? "text-blue-400 font-bold bg-blue-100 border-0"
                      : "hover:bg-blue-100 cursor-pointer border-0 bg-blue-50 text-gray-800"
                  }
                >
                  پنل ادمین
                </Button>
              </li>
            </ul>
          </nav>

          <div className="w-full sm:flex-1">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="جستجو ..."
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-8">
        {page === "booking" && (
          <BookingPage
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            onAddAppointment={addAppointment}
            query={query}
            onClearQuery={() => setQuery("")}
          />
        )}
        {page === "admin" && (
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
      </main>

      <Toaster position="top-center" richColors dir="rtl" />
    </div>
  );
}
