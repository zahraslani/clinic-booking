import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Appointment } from "../../types";
import {
  getMyWorkingHours,
  reverseDayMap,
  type WorkingHour,
} from "../../api/doctor";

const weekdays = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
  "شنبه",
];

function weekdayName(date: string) {
  return weekdays[new Date(date + "T00:00:00").getDay()];
}

type Props = {
  appointments: Appointment[];
};

export default function DoctorPage({ appointments }: Props) {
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

  const byClinic = new Map<number, { name: string; hours: WorkingHour[] }>();
  for (const h of hours) {
    const entry = byClinic.get(h.clinic_id) ?? {
      name: h.clinic_name,
      hours: [],
    };
    entry.hours.push(h);
    byClinic.set(h.clinic_id, entry);
  }
  const clinicsList = [...byClinic.values()];

  const byDay = new Map<string, Appointment[]>();
  for (const a of appointments) {
    byDay.set(a.day, [...(byDay.get(a.day) ?? []), a]);
  }
  const days = [...byDay.keys()].sort();

  return (
    <div className="flex flex-col gap-4 text-gray-800">
      <section className="bg-blue-50 rounded-xl shadow p-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">کلینیک های من</h2>
        {loading ? (
          <p className="px-4 pb-4 text-sm opacity-60">در حال دریافت...</p>
        ) : clinicsList.length === 0 ? (
          <p className="px-4 pb-4 text-sm opacity-60">کلینیکی ثبت نشده.</p>
        ) : (
          <ul className="px-4 pb-4 flex flex-col gap-1">
            {clinicsList.map((c) => (
              <li key={c.name} className="font-bold">
                {c.name}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-blue-50 rounded-xl shadow p-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">
          روزهای حضور در هر کلینیک
        </h2>
        {clinicsList.length === 0 ? (
          <p className="px-4 pb-4 text-sm opacity-60">موردی ثبت نشده.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {clinicsList.map((c) => (
              <div key={c.name} className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">{c.name}</h3>
                <ul className="flex flex-col gap-1 text-sm">
                  {[...c.hours]
                    .sort(
                      (x, y) =>
                        ((x.day_of_week + 1) % 7) - ((y.day_of_week + 1) % 7),
                    )
                    .map((h) => (
                      <li key={h.id}>
                        {reverseDayMap[h.day_of_week]}:{" "}
                        <span dir="ltr">
                          {h.start_time.slice(0, 5)} - {h.end_time.slice(0, 5)}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-blue-50 rounded-xl shadow p-4">
        <h2 className="p-4 text-sm opacity-60 tracking-wide">
          برنامه ی هفتگی نوبت ها
        </h2>
        {days.length === 0 ? (
          <p className="px-4 pb-4 text-sm opacity-60">نوبتی ثبت نشده.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {days.map((day) => (
              <div key={day} className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">
                  {weekdayName(day)} - <span dir="ltr">{day}</span>
                </h3>
                <ul className="flex flex-col gap-1 text-sm">
                  {[...byDay.get(day)!]
                    .sort((x, y) => x.time.localeCompare(y.time))
                    .map((a) => (
                      <li key={a.id}>
                        {a.time} - {a.patientName} ({a.phone})
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
