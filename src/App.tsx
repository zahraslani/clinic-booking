import { useEffect, useState } from "react";
import { clinics, doctors as initialDoctors } from "./data";
import type { Appointment, Doctor } from "./types";
import Button from "./components/button";
import AdminPanel from "./pages/AdminPanel";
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

  function AddAppointment(newAppointment: Appointment) {
    setAppointments([...appointments, newAppointment]);
  }

  function cancelAppointment(id: number) {
    setAppointments(appointments.filter((a) => a.id !== id));
  }

  return (
    <div className="min-h-screen bg-blue-200 p-5">
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row gap-4">
        <nav className="md:w-44 shrink-0 bg-blue-50  rounded-xl shadow p-3 flex md:flex-col gap-2 md:self-start">
          <Button
            text=" نوبت گیری"
            onClick={() => setPage("booking")}
            className={`${page === "booking" ? "bg-blue-200" : "bg-blue-50 "}`}
          ></Button>
          <Button
            text=" پنل ادمین"
            onClick={() => setPage("admin")}
            className={`${page === "admin" ? "bg-blue-200" : "bg-blue-50 "}`}
          ></Button>
        </nav>
        <main className="flex-1 min-w-0">
          {page === "booking" && (
            <BookingPage
              clinics={clinics}
              doctors={doctors}
              appointments={appointments}
              onAddAppointment={AddAppointment}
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
    </div>
  );
}
