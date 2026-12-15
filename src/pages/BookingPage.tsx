import { useState, useMemo } from "react";
import type { Clinic, Doctor, Appointment } from "../types";
import ClinicCard from "../components/BookingPage/ClinicCard";
import DoctorCard from "../components/BookingPage/DoctorCard";
import BookingModal from "../components/BookingPage/BookingModal";
import AppointmentCard from "../components/AppointmentCard";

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
  const [clinicId, setClinicId] = useState<number | null>(
    clinics[0]?.id ?? null,
  );
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const clinicDoctors = doctors.filter((d) => d.clinicId === clinicId);
  const doctor = doctors.find((d) => d.id === doctorId);

  const doctorById = useMemo(
    () => new Map(doctors.map((d) => [d.id, d])),
    [doctors],
  );

  const clinicAppointments = useMemo(
    () =>
      appointments.filter((a) => {
        const appDoctor = doctorById.get(a.doctorId);
        return appDoctor?.clinicId === clinicId;
      }),
    [appointments, doctorById, clinicId],
  );

  return (
    <>
      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">کلینیک ها</h2>
        <div className="flex flex-wrap gap-3 justify-center md:justify-between">
          {clinics.map((c) => (
            <ClinicCard
              key={c.id}
              clinic={c}
              isSelected={clinicId === c.id}
              onBook={() => {
                setClinicId(c.id);
                setDoctorId(null);
              }}
            />
          ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">پزشک ها</h2>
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

      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">
          نوبت های ثبت شده
        </h2>
        {clinicAppointments.length === 0 ? (
          <p className="px-4 pb-4 text-sm opacity-60">نوبتی ثبت نشده است.</p>
        ) : (
          <ul className="pb-2">
            {clinicAppointments.map((a) => (
              <li key={a.id}>
                <AppointmentCard
                  appointment={a}
                  doctor={doctorById.get(a.doctorId)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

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
