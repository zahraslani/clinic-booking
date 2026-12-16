import { useState, useMemo } from "react";
import type { Clinic, Doctor, Appointment } from "../types";
import SearchResults from "../components/SearchResults";
import ClinicCard from "../components/BookingPage/ClinicCard";
import DoctorCard from "../components/BookingPage/DoctorCard";
import BookingModal from "../components/BookingPage/BookingModal";
import AppointmentCard from "../components/AppointmentCard";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => void;
  query: string;
};

export default function BookingPage({
  clinics,
  doctors,
  appointments,
  onAddAppointment,
  query,
}: Props) {
  const [clinicId, setClinicId] = useState<number | null>(
    clinics[0]?.id ?? null,
  );

  const [bookingDoctorId, setBookingDoctorId] = useState<number | null>(null);

  const clinicDoctors = doctors.filter((d) => d.clinicId === clinicId);

  const bookingDoctor = doctors.find((d) => d.id === bookingDoctorId);

  const doctorById = useMemo(
    () => new Map(doctors.map((d) => [d.id, d])),
    [doctors],
  );

  const clinicAppointments = useMemo(
    () =>
      appointments.filter(
        (a) => doctorById.get(a.doctorId)?.clinicId === clinicId,
      ),
    [appointments, doctorById, clinicId],
  );

  const isSearching = query.trim() !== "";

  return (
    <>
      {isSearching ? (
        <SearchResults
          clinics={clinics}
          doctors={doctors}
          appointments={appointments}
          query={query}
          onBook={setBookingDoctorId}
        />
      ) : (
        <>
          <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
            <h2 className="p-4 text-sm opacity-60 tracking-wide">کلینیک ها</h2>
            {clinics.length === 0 ? (
              <p className="px-4 pb-4 text-sm opacity-60">کلینیکی پیدا نشد.</p>
            ) : (
              <div className="flex flex-wrap gap-3 justify-center md:justify-between">
                {clinics.map((c) => (
                  <ClinicCard
                    key={c.id}
                    clinic={c}
                    isSelected={clinicId === c.id}
                    onSelect={() => setClinicId(c.id)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
            <h2 className="p-4 text-sm opacity-60 tracking-wide">پزشک ها</h2>
            {clinicDoctors.length === 0 ? (
              <p className="px-4 pb-4 text-sm opacity-60">پزشکی پیدا نشد.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {clinicDoctors.map((d) => (
                  <DoctorCard
                    key={d.id}
                    doctor={d}
                    onBook={() => setBookingDoctorId(d.id)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
            <h2 className="p-4 text-sm opacity-60 tracking-wide">
              نوبت های ثبت شده
            </h2>
            {clinicAppointments.length === 0 ? (
              <p className="px-4 pb-4 text-sm opacity-60">نوبتی پیدا نشد.</p>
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
        </>
      )}

      {bookingDoctor && (
        <BookingModal
          doctor={bookingDoctor}
          appointments={appointments}
          onAddAppointment={onAddAppointment}
          onClose={() => setBookingDoctorId(null)}
        />
      )}
    </>
  );
}
