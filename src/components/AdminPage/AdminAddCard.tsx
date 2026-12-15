import { useState } from "react";
import { toast } from "sonner";
import type { Clinic, Doctor, DaySchedule } from "../../types";
import Button from "../button";
import Input from "../input";
import Select from "../select";

const allDays = ["شنبه", "یکشنبه", "دوشنبه", "سه شنبه", "چهارشنبه", "پنجشنبه"];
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
  clinics: Clinic[];
  onAddDoctor: (doctor: Doctor) => void;
};

export default function AdminAddDoctor({ clinics, onAddDoctor }: Props) {
  const [pendingDoctor, setPendingDoctor] = useState<Doctor | null>(null);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [clinicId, setClinicId] = useState(clinics[0]?.id ?? 0);
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);

  function toggleDay(day: string) {
    setSchedule((prev) =>
      prev.some((s) => s.day === day)
        ? prev.filter((s) => s.day !== day)
        : [...prev, { day, times: [] }],
    );
  }

  function toggleTime(day: string, time: string) {
    setSchedule((prev) =>
      prev.map((s) =>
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

  function handleAddDoctor() {
    const newDoctor: Doctor = {
      id: Date.now(),
      clinicId,
      code,
      name,
      specialty,
      schedule: schedule.map((s) => ({ ...s, times: [...s.times] })),
    };
    setPendingDoctor(newDoctor);
  }

  return (
    <div className="bg-blue-50 rounded-xl shadow p-4">
      <h2 className="mb-3">افزودن پزشک</h2>

      <Input
        className="mb-2 w-full"
        placeholder="کد نظام پزشکی"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <Input
        className="mb-2 w-full"
        placeholder="نام"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        className="mb-2 w-full"
        placeholder="تخصص"
        value={specialty}
        onChange={(e) => setSpecialty(e.target.value)}
      />
      <Select
        value={clinicId}
        onChange={(e) => setClinicId(Number(e.target.value))}
      >
        {clinics.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </Select>

      <p className="mb-1 mt-2">روزها و ساعت‌ها:</p>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
        {allDays.map((d) => (
          <label
            key={d}
            className="border border-blue-300 flex items-center gap-2 rounded px-2 py-1 bg-white"
          >
            <input
              type="checkbox"
              checked={schedule.some((s) => s.day === d)}
              onChange={() => toggleDay(d)}
            />
            {d}
          </label>
        ))}
      </div>

      {schedule.map((s) => (
        <div
          key={s.day}
          className="border border-blue-300 rounded p-3 mb-3 bg-blue-50"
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

      <Button
        text="افزودن"
        onClick={handleAddDoctor}
        disabled={
          name === "" ||
          specialty === "" ||
          schedule.length === 0 ||
          schedule.some((s) => s.times.length === 0)
        }
        className="w-full text-black hover:text-white btn-outline btn-info disabled:opacity-40"
      />

      {pendingDoctor !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6">
            <p>آیا از اضافه کردن دکتر مطمئن هستید؟</p>
            <div className="flex gap-2 mt-4">
              <Button
                text="تایید"
                onClick={() => {
                  onAddDoctor(pendingDoctor);
                  setPendingDoctor(null);
                  setCode("");
                  setName("");
                  setSpecialty("");
                  setSchedule([]);
                  toast.success("پزشک با موفقیت ثبت شد.", { duration: 3000 });
                }}
                className="bg-red-500 text-white rounded-lg px-4 py-2"
              />
              <Button
                text="لغو"
                onClick={() => setPendingDoctor(null)}
                className="bg-gray-200 rounded-lg px-4 py-2"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}