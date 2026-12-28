import { useState, useMemo, useEffect } from "react";
import type { Clinic, Doctor, Appointment } from "../../types";
import SearchResults from "../../components/Search/SearchResults";
import ClinicCard from "../../components/BookingPage/Clinic/Index";
import DoctorCard from "../../components/BookingPage/Doctor/Index";
import BookingModal from "../../components/BookingPage/Appointment/Create";
import AppointmentCard from "../../components/BookingPage/Appointment/Index";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => Promise<boolean>;
  query: string;
  onClearQuery: () => void;
};

export default function BookingPage({
  clinics,
  doctors,
  appointments,
  onAddAppointment,
  query,
  onClearQuery,
}: Props) {
  const [clinicId, setClinicId] = useState<number | null>(
    clinics[0]?.id ?? null,
  );

  const [onlySelectedClinic, setOnlySelectedClinic] = useState(false);

  const [bookingDoctorId, setBookingDoctorId] = useState<number | null>(null);

  useEffect(() => {
    if (clinics.length === 0) {
      setClinicId(null);
      return;
    }
    const exists = clinics.some((c) => c.id === clinicId);
    if (!exists) {
      setClinicId(clinics[0].id);
    }
  }, [clinics, clinicId]);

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

  const selectedClinic = clinics.find((c) => c.id === clinicId);

  return (
    <>
      {isSearching ? (
        <SearchResults
          clinics={clinics}
          doctors={doctors}
          appointments={appointments}
          query={query}
          onBook={setBookingDoctorId}
          onSelectClinic={(id) => {
            setClinicId(id);
            setOnlySelectedClinic(true);
            onClearQuery();
          }}
        />
      ) : (
        <>
          <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
            <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
              کلینیک ها
            </h2>

            {onlySelectedClinic ? (
              selectedClinic ? (
                <div className="flex flex-col gap-3">
                  <ClinicCard
                    clinic={selectedClinic}
                    isSelected={true}
                    onSelect={() => {}}
                    className="w-full"
                  />
                  <button
                    onClick={() => setOnlySelectedClinic(false)}
                    className="btn btn-sm btn-ghost self-start text-gray-800"
                  >
                    نمایش همه کلینیک‌ها
                  </button>
                </div>
              ) : (
                <p className="px-4 pb-4 text-sm opacity-60 text-gray-800">
                  کلینیکی پیدا نشد.
                </p>
              )
            ) : clinics.length === 0 ? (
              <p className="px-4 pb-4 text-sm opacity-60 text-gray-800">
                کلینیکی پیدا نشد.
              </p>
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
            <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
              پزشک ها
            </h2>
            {clinicDoctors.length === 0 ? (
              <p className="px-4 pb-4 text-sm opacity-60 text-gray-800">
                پزشکی پیدا نشد.
              </p>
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
            <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
              نوبت های ثبت شده
            </h2>
            {clinicAppointments.length === 0 ? (
              <p className="px-4 pb-4 text-sm opacity-60 text-gray-800">
                نوبتی پیدا نشد.
              </p>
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
