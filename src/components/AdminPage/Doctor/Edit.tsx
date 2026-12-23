import { useState } from "react";
import type { FormEvent } from "react";
import type { Clinic, DaySchedule, Doctor } from "../../../types";
import Button from "../../button";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";
import DoctorFormFields from "./DoctorFormFields";
import ScheduleSelector from "./ScheduleSelector";

type Props = {
  doctor: Doctor;
  clinics: Clinic[];
  onSubmit: (doctor: Doctor) => void | Promise<void>;
  onClose: () => void;
};

export default function DoctorEdit({
  doctor,
  clinics,
  onSubmit,
  onClose,
}: Props) {
  const [code, setCode] = useState(doctor.code);
  const [name, setName] = useState(doctor.name);
  const [specialty, setSpecialty] = useState(doctor.specialty);
  const [clinicId, setClinicId] = useState(doctor.clinicId);
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    doctor.schedule.map((s) => ({ ...s, times: [...s.times] })),
  );
  const [pendingDoctor, setPendingDoctor] = useState<Doctor | null>(null);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const isDirty =
    code !== doctor.code ||
    name !== doctor.name ||
    specialty !== doctor.specialty ||
    clinicId !== doctor.clinicId ||
    JSON.stringify(schedule) !== JSON.stringify(doctor.schedule);

  const isValid =
    isDirty &&
    code.trim() !== "" &&
    name.trim() !== "" &&
    specialty.trim() !== "" &&
    schedule.length > 0 &&
    schedule.every((s) => s.times.length > 0);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPendingDoctor({
      ...doctor,
      clinicId,
      code: code.trim(),
      name: name.trim(),
      specialty: specialty.trim(),
      schedule: schedule.map((s) => ({ ...s, times: [...s.times] })),
    });
  }

  function requestClose() {
    if (isDirty) setShowCloseConfirm(true);
    else onClose();
  }

  return (
    <>
      <Modal title="ویرایش پزشک" onClose={requestClose}>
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
            text="ذخیره تغییرات"
            disabled={!isValid}
            className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
          />
        </form>
      </Modal>

      {pendingDoctor !== null && (
        <ConfirmModal
          message="آیا از ذخیره تغییرات مطمئن هستید؟"
          onConfirm={async () => {
            await onSubmit(pendingDoctor);
            setPendingDoctor(null);
          }}
          onClose={() => setPendingDoctor(null)}
        />
      )}

      {showCloseConfirm && (
        <ConfirmModal
          message="تغییرات ذخیره نشده است. آیا از بستن مطمئن هستید؟"
          onConfirm={onClose}
          onClose={() => setShowCloseConfirm(false)}
        />
      )}
    </>
  );
}
