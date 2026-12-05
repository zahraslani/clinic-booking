import { useEffect, useState } from "react";
import { clinics, doctors as initialDoctors } from "./data";
import type { Appointment, Doctor } from "./types";
import AdminPanel from "./components/AdminPanel";
import BookingPage from "./components/BookingPage";

export default function App() {
  const [page, setPage] = useState<"booking" | "admin">("booking");

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved): [];
  });
  
  useEffect(() =>{
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem("doctors-v2");
    return saved ? JSON.parse(saved) : initialDoctors;
  });

  useEffect(() => {
    localStorage.setItem("doctors-v2", JSON.stringify(doctors));
  }, [doctors]);

  function addDoctor(newDoctor: Doctor){
    setDoctors([...doctors, newDoctor]);
  }

  function AddAppointment(newAppointment: Appointment){
    setAppointments([...appointments, newAppointment]);
  }

  function cancelAppointment(id: number){
    setAppointments(appointments.filter(a => a.id !== id));
  }
  
  return(
    <div className="min-h-screen bg-blue-200 p-5">
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row gap-4">
        <nav className="md:w-44 shrink-0 bg-blue-50  rounded-xl shadow p-3 flex md:flex-col gap-2 md:self-start">
          <button onClick={() =>setPage("booking")} 
          className={'rounded px-3 py-2 text-right ${page === "booking" ? "bg-bluue-500 text-white" : "border"}'}
          >
            نوبت گیری
          </button>
          <button onClick={() =>setPage("admin")} 
          className={'rounded px-3 py-2 text-right ${page === "admin" ? "bg-bluue-500 text-white" : "border"}'}
          >
            پنل ادمین
          </button>
        </nav>
        <main className="flex-1 min-w-0">
          {page === "booking" &&(
            <BookingPage
            clinics={clinics}
            doctors={doctors}
            appointments={appointments}
            onAddAppointment={AddAppointment}
            />
          )}
          {page === "admin" &&(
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