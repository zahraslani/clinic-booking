import { useState } from "react";
import type { FormEvent } from "react";
import type { Clinic, DaySchedule, Doctor } from "../../../types";
import Button from "../../button";
import DoctorFormFields from "./DoctorFormFields";
import ScheduleSelector from "./ScheduleSelector";

type Props = {
  clinics: Clinic[];
  onSubmit: (doctor: Doctor) => void;
};

export default function DoctorCreate({ clinics, onSubmit }: Props) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [clinicId, setClinicId] = useState(clinics[0]?.id ?? 0);
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);

  const isValid =
    code.trim() !== "" &&
    name.trim() !== "" &&
    specialty.trim() !== "" &&
    schedule.length > 0 &&
    schedule.every((s) => s.times.length > 0);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit({
      id: Date.now(),
      clinicId,
      code: code.trim(),
      name: name.trim(),
      specialty: specialty.trim(),
      schedule: schedule.map((s) => ({ ...s, times: [...s.times] })),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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

      <p className="mt-2 text-gray-800">روزها و ساعت‌ها:</p>
      <ScheduleSelector schedule={schedule} onChange={setSchedule} />

      <Button
        type="submit"
        text="ثبت پزشک"
        disabled={!isValid}
        className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
      />
    </form>
  );
}
