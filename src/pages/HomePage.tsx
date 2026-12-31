import { useState, useEffect, useRef } from "react";
import type { Clinic, Doctor, Appointment } from "../types";
import ClinicCard from "../components/BookingPage/Clinic/Index";
import DoctorCard from "../components/BookingPage/Doctor/Index";
import BookingModal from "../components/BookingPage/Appointment/Create";
import Button from "../components/button";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => Promise<boolean>;
  focusClinicId: number | null;
  draft: Appointment | null;
  onDraftUsed: () => void;
};

export default function HomePage({
  clinics,
  doctors,
  appointments,
  onAddAppointment,
  focusClinicId,
  draft,
  onDraftUsed,
}: Props) {
  const draftOnMount = useRef(draft);

  const draftDoctor = draft
    ? doctors.find((d) => d.id === draft.doctorId)
    : undefined;

  const [clinicId, setClinicId] = useState<number | null>(
    focusClinicId ?? draftDoctor?.clinicId ?? clinics[0]?.id ?? null,
  );

  const [onlySelectedClinic, setOnlySelectedClinic] = useState(
    focusClinicId !== null,
  );

  const [bookingDoctorId, setBookingDoctorId] = useState<number | null>(
    draft?.doctorId ?? null,
  );

  useEffect(() => {
    if (draftOnMount.current) onDraftUsed();
    // فقط یک بار، موقع باز شدن صفحه
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const selectedClinic = clinics.find((c) => c.id === clinicId);

  return (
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
              <Button
                onClick={() => setOnlySelectedClinic(false)}
                className="btn btn-sm btn-ghost self-start text-gray-800"
              >
                نمایش همه کلینیک‌ها
              </Button>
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

      {bookingDoctor && (
        <BookingModal
          doctor={bookingDoctor}
          appointments={appointments}
          onAddAppointment={onAddAppointment}
          onClose={() => setBookingDoctorId(null)}
          initialDraft={draftOnMount.current}
        />
      )}
    </>
  );
}
