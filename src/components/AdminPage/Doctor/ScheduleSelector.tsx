import type { DaySchedule } from "../../../types";
import { toPersianDigits } from "../../../utils/date";
import CheckBox from "../../checkbox";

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
        : [...schedule, { day, times: [] }].sort(
            (a, b) => allDays.indexOf(a.day) - allDays.indexOf(b.day),
          ),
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
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {allDays.map((d) => (
          <label
            key={d}
            className="flex items-center gap-2 rounded border border-blue-300 bg-white px-2 py-1 text-gray-800"
          >
            <CheckBox
              checked={schedule.some((s) => s.day === d)}
              onChange={() => toggleDay(d)}
              className="accent-blue-600 scheme-light"
            />
            {d}
          </label>
        ))}
      </div>

      {schedule.map((s) => (
        <div
          key={s.day}
          className="mb-3 rounded border border-blue-300 p-3 text-gray-800"
        >
          <p className="mb-2 font-medium">{s.day} — ساعت‌ها:</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" dir="ltr">
            {allTimes.map((t) => (
              <label
                key={t}
                className="flex items-center justify-end gap-2 rounded border border-blue-300 bg-white px-2 py-1"
              >
                <span className="tabular-nums">{toPersianDigits(t)}</span>
                <CheckBox
                  checked={s.times.includes(t)}
                  onChange={() => toggleTime(s.day, t)}
                  className="accent-blue-600 scheme-light"
                />
              </label>
            ))}
          </div>
          {s.times.length === 0 && (
            <p className="mt-2 text-sm text-red-600">
              حداقل یک ساعت انتخاب کن.
            </p>
          )}
        </div>
      ))}
    </>
  );
}
