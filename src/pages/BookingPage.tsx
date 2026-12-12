import { useState } from "react";
import type { Appointment, Clinic, Doctor } from "../types";
import Button from "../components/button";
import DoctorCard from "../components/DoctorCard";
import BookingModal from "../components/BookingModal";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => void;
};

export default function BookingPage({
  clinics,
  doctors,
  appointments,
  onAddAppointment,
}: Props) {
  const [clinicId, setClinicId] = useState<number | null>(null);
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const clinicDoctors = doctors.filter((d) => d.clinicId === clinicId);
  const doctor = doctors.find((d) => d.id === doctorId);

  return (
    <>
      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h1 className="p-1 text-2xl opacity-60 tracking-wide">نوبت دهی</h1>
      </div>

      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">مطب ها</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {clinics.map((c) => (
            <Button
              key={c.id}
              text={c.name}
              onClick={() => {
                setClinicId(c.id);
                setDoctorId(null);
              }}
              className={
                clinicId === c.id ? "bg-blue-300 text-white" : "bg-blue-50"
              }
            />
          ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">پزشکان</h2>
        <div className="flex flex-col gap-3">
          {clinicDoctors.map((d) => (
            <DoctorCard
              key={d.id}
              doctor={d}
              onBook={() => {
                setDoctorId(d.id);
                setShowModal(true);
              }}
            />
          ))}
        </div>
      </div>
      <ul className="bg-blue-50 rounded-xl shadow-md">
        <li className="p-4 pb-2 text-sm opacity-60 tracking-wide">
          نوبت های ثبت شده
        </li>
        {appointments.map((a) => (
          <li key={a.id} className="p-4">
            {a.patientName} - {doctors.find((d) => d.id === a.doctorId)?.name} -{" "}
            {a.day} - {a.time}
          </li>
        ))}
      </ul>
      {showModal && doctor && (
        <BookingModal
          doctor={doctor}
          appointments={appointments}
          onAddAppointment={onAddAppointment}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
