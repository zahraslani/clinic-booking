import { useState } from "react";
import { toast } from "sonner";
import type { Clinic, Doctor, DaySchedule } from "../../types";
import Button from "../button";
import DoctorFormFields from "./DoctorFormFields";
import ScheduleSelector from "./ScheduleSelector";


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
      <h2 className="mb-3 text-gray-800">افزودن پزشک</h2>

      <DoctorFormFields
        code={code}
        name={name}
        specialty={specialty}
        clinicId={clinicId}
        clinics={clinics}
        onChangeCode={setCode}
        onChangeName={setName}
        onChangeSpecialty={setSpecialty}
        onChangeClinicId={setClinicId}
      />

      <p className="mb-1 mt-2 text-gray-800">روزها و ساعت‌ها:</p>
      <ScheduleSelector schedule={schedule} onChange={setSchedule} />

      <Button
        text="افزودن"
        onClick={handleAddDoctor}
        disabled={
          name === "" ||
          specialty === "" ||
          schedule.length === 0 ||
          schedule.some((s) => s.times.length === 0)
        }
        className="w-full text-black hover:text-white btn-outline btn-info disabled:opacity-40 "
      />

      {pendingDoctor !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 text-gray-800">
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
                className="bg-gray-200 rounded-lg px-4 py-2 text-gray-800"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
