import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { clinics, doctors as initialDoctors } from "./data";
import type { Appointment, Doctor } from "./types";
import AdminPanel from "./pages/AdminPage";
import BookingPage from "./pages/BookingPage";

export default function App() {
  const [page, setPage] = useState<"booking" | "admin">("booking");

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem("doctors-v3");
    return saved ? JSON.parse(saved) : initialDoctors;
  });

  useEffect(() => {
    localStorage.setItem("doctors-v3", JSON.stringify(doctors));
  }, [doctors]);

  function addDoctor(newDoctor: Doctor) {
    setDoctors([...doctors, newDoctor]);
  }

  function addAppointment(newAppointment: Appointment) {
    setAppointments([...appointments, newAppointment]);
  }

  function cancelAppointment(id: number) {
    setAppointments(appointments.filter((a) => a.id !== id));
  }

  return (
    <header className="bg-blue-200 shadow-sm mb-4 px-4 py-3 w-full">
      <div className=" bg-blue-50 mb-3 p-5 rounded-xl max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex-1 flex justify-center sm:justify-start">
          <a className="text-base sm:text-xl font-bold whitespace-nowrap">
            سامانه نوبت دهی آنلاین
          </a>
        </div>

        <div className="flex-1 flex justify-center">
          <ul className="menu menu-horizontal px-1 gap-3">
            <li>
              <a
                onClick={() => setPage("booking")}
                className={`${page === "booking" ? " text-blue-400 font-bold bg-blue-100" : "hover:bg-blue-100 cursor-pointer"}`}
              >
                نوبت دهی
              </a>
            </li>
            <li>
              <a
                onClick={() => setPage("admin")}
                className={`${page === "admin" ? " text-blue-400 font-bold bg-blue-100" : "hover:bg-blue-100 cursor-pointer"}`}
              >
                پنل ادمین
              </a>
            </li>
          </ul>
        </div>

        {/* سمت چپ: خالی برای توازن */}
        <div className="hidden sm:block flex-1"></div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-8">
        <main className="flex-1 min-w-0">
          {page === "booking" && (
            <BookingPage
              clinics={clinics}
              doctors={doctors}
              appointments={appointments}
              onAddAppointment={addAppointment}
            />
          )}
          {page === "admin" && (
            <AdminPanel
              clinics={clinics}
              doctors={doctors}
              appointments={appointments}
              onCancel={cancelAppointment}
              onAddDoctor={addDoctor}
            />
          )}
        </main>
      </div>
      <Toaster position="top-center" richColors dir="rtl" />
    </header>
  );
}
