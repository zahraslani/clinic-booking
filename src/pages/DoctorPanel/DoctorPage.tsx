import { useEffect, useState } from "react";
import { toast } from "sonner";
import { toPersianDigits } from "../../utils/date";
import type { Appointment, Clinic, Doctor } from "../../types";
import {
  getMyWorkingHours,
  reverseDayMap,
  type WorkingHour,
} from "../../api/doctor";
import ClinicCard from "../../components/BookingPage/Clinic/Index";
import AppointmentIndex from "../../components/AdminPage/Appointment/Index";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  query: string;
};

export default function DoctorPage({
  clinics,
  doctors,
  appointments,
  query,
}: Props) {
  const [hours, setHours] = useState<WorkingHour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyWorkingHours()
      .then(setHours)
      .catch((err) => {
        console.error(err);
        toast.error("خطا در دریافت ساعت‌های کاری");
      })
      .finally(() => setLoading(false));
  }, []);

  const clinicIds = new Set(hours.map((h) => h.clinic_id));
  const myClinics = clinics.filter((c) => clinicIds.has(c.id));

  const hoursByClinic = new Map<number, WorkingHour[]>();
  for (const h of hours) {
    hoursByClinic.set(h.clinic_id, [
      ...(hoursByClinic.get(h.clinic_id) ?? []),
      h,
    ]);
  }

  return (
    <div className="flex flex-col gap-4 text-gray-800">
      <section className="bg-blue-50 rounded-xl shadow p-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">کلینیک های من</h2>
        {loading ? (
          <p className="px-4 pb-4 text-sm opacity-60">در حال دریافت...</p>
        ) : myClinics.length === 0 ? (
          <p className="px-4 pb-4 text-sm opacity-60">کلینیکی ثبت نشده.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {myClinics.map((c) => (
              <ClinicCard
                key={c.id}
                clinic={c}
                isSelected={false}
                onSelect={() => {}}
                className="w-full"
              />
            ))}
          </div>
        )}
      </section>

      <section className="bg-blue-50 rounded-xl shadow p-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">
          روزهای حضور در هر کلینیک
        </h2>
        {myClinics.length === 0 ? (
          <p className="px-4 pb-4 text-sm opacity-60">موردی ثبت نشده.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {myClinics.map((c) => (
              <div key={c.id} className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">{c.name}</h3>
                <ul className="flex flex-col gap-1 text-sm">
                  {[...(hoursByClinic.get(c.id) ?? [])]
                    .sort(
                      (x, y) =>
                        ((x.day_of_week + 1) % 7) - ((y.day_of_week + 1) % 7),
                    )
                    .map((h) => (
                      <li key={h.id}>
                        {reverseDayMap[h.day_of_week]}: از{" "}
                        {toPersianDigits(h.start_time.slice(0, 5))} تا{" "}
                        {toPersianDigits(h.end_time.slice(0, 5))}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <AppointmentIndex
        appointments={appointments}
        doctors={doctors}
        query={query}
        showDoctor={false}
        headingClassName="p-4 text-sm opacity-60 tracking-wide"
      />
    </div>
  );
}
