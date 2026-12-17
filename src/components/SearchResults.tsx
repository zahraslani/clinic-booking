import type { Clinic, Doctor, Appointment } from "../types";
import ClinicCard from "../components/BookingPage/ClinicCard";
import DoctorCard from "../components/BookingPage/DoctorCard";
import AppointmentCard from "../components/AppointmentCard";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  query: string;
  onBook: (doctorId: number) => void;
  onSelectClinic: (clinicId: number) => void;
};

export default function SearchResults({
  clinics,
  doctors,
  appointments,
  query,
  onBook,
  onSelectClinic,
}: Props) {
  const q = query.trim().toLowerCase();

  const matchedDoctors = doctors.filter((d) =>
    `${d.name} ${d.specialty}`.toLowerCase().includes(q),
  );

  const matchedClinics = clinics.filter((c) =>
    `${c.name} ${c.address}`.toLowerCase().includes(q),
  );

  const matchedAppointments = appointments.filter((a) => {
    const d = doctors.find((x) => x.id === a.doctorId);
    return `${a.patientName} ${d?.name ?? ""} ${a.day} ${a.time}`
      .toLowerCase()
      .includes(q);
  });

  const nothingFound =
    matchedClinics.length === 0 &&
    matchedDoctors.length === 0 &&
    matchedAppointments.length === 0;

  return (
    <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
      <h2 className="p-4 text-sm opacity-60 tracking-wide">نتایج جستجو</h2>

      {nothingFound && (
        <p className="px-4 pb-4 text-sm opacity-60">چیزی پیدا نشد.</p>
      )}

      {matchedClinics.length > 0 && (
        <section className="mb-4">
          <h3 className="px-4 pb-2 text-sm opacity-60">کلینیک ها</h3>
          <div className="flex flex-col w-full gap-3">
            {matchedClinics.map((c) => (
              <ClinicCard
                key={c.id}
                clinic={c}
                onSelect={() => onSelectClinic(c.id)}
                className="w-full"
              />
            ))}
          </div>
        </section>
      )}

      {matchedDoctors.length > 0 && (
        <section className="mb-4">
          <h3 className="px-4 pb-2 text-sm opacity-60">پزشک ها</h3>
          <div className="flex flex-col gap-3">
            {matchedDoctors.map((d) => (
              <DoctorCard key={d.id} doctor={d} onBook={() => onBook(d.id)} />
            ))}
          </div>
        </section>
      )}

      {matchedAppointments.length > 0 && (
        <section>
          <h3 className="px-4 pb-2 text-sm opacity-60">نوبت ها</h3>
          <ul>
            {matchedAppointments.map((a) => (
              <li key={a.id}>
                <AppointmentCard
                  appointment={a}
                  doctor={doctors.find((x) => x.id === a.doctorId)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
