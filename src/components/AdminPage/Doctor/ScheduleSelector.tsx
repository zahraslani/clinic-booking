import type { DaySchedule } from "../../../types";

const allDays = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه"];
const allTimes = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
];

type Props = {
  schedule: DaySchedule[];
  onChange: (schedule: DaySchedule[]) => void;
};

export default function ScheduleSelector({ schedule, onChange }: Props) {
  function toggleDay(day: string) {
    onChange(
      schedule.some((s) => s.day === day)
        ? schedule.filter((s) => s.day !== day)
        : [...schedule, { day, times: [] }],
    );
  }

  function toggleTime(day: string, time: string) {
    onChange(
      schedule.map((s) =>
        s.day === day
          ? {
              ...s,
              times: s.times.includes(time)
                ? s.times.filter((t) => t !== time)
                : [...s.times, time].sort(),
            }
          : s,
      ),
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
        {allDays.map((d) => (
          <div
            key={d}
            className="border border-blue-300 flex items-center gap-2 rounded px-2 py-1 bg-white text-gray-800 "
          >
            <input
              type="checkbox"
              checked={schedule.some((s) => s.day === d)}
              onChange={() => toggleDay(d)}
              className="accent-blue-600 dark:accent-blue-400 `[color-scheme:dark]`"
            />
            {d}
          </div>
        ))}
      </div>

      {schedule.map((s) => (
        <div
          key={s.day}
          className="border border-blue-300 rounded p-3 mb-3 bg-blue-50 text-gray-800 "
        >
          <p className="mb-2 font-medium">{s.day} — ساعت‌ها:</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {allTimes.map((t) => (
              <label
                key={t}
                className="flex items-center gap-2 border border-blue-300 rounded px-2 py-1 bg-white"
              >
                <input
                  type="checkbox"
                  checked={s.times.includes(t)}
                  onChange={() => toggleTime(s.day, t)}
                />
                {t}
              </label>
            ))}
          </div>
          {s.times.length === 0 && (
            <p className="text-red-600 text-sm mt-2">
              حداقل یک ساعت انتخاب کن.
            </p>
          )}
        </div>
      ))}
    </>
  );
}
