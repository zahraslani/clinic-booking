import { useState } from "react";
import type { FormEvent } from "react";
import type { Clinic, DaySchedule, Doctor } from "../../../types";
import Button from "../../button";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";
import DoctorFormFields from "./DoctorFormFields";
import ScheduleSelector from "./ScheduleSelector";

type Props = {
  clinics: Clinic[];
  onSubmit: (doctor: Doctor) => void | Promise<void>;
  onClose: () => void;
};

export default function DoctorCreate({ clinics, onSubmit, onClose }: Props) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [clinicId, setClinicId] = useState(clinics[0]?.id ?? 0);
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [pendingDoctor, setPendingDoctor] = useState<Doctor | null>(null);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const isDirty = Boolean(
    code.trim() ||
    name.trim() ||
    specialty.trim() ||
    mobile.trim() ||
    password ||
    schedule.length > 0,
  );

  const isValid =
    code.trim() !== "" &&
    name.trim() !== "" &&
    specialty.trim() !== "" &&
    /^09\d{9}$/.test(mobile.trim()) &&
    password.length >= 6;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPendingDoctor({
      id: Date.now(),
      clinicId,
      code: code.trim(),
      name: name.trim(),
      specialty: specialty.trim(),
      mobile: mobile.trim(),
      password,
      schedule: schedule.map((s) => ({ ...s, times: [...s.times] })),
    });
  }

  function requestClose() {
    if (isDirty) setShowCloseConfirm(true);
    else onClose();
  }

  return (
    <>
      <Modal title="ساخت پزشک" onClose={requestClose}>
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
            mobile={mobile}
            password={password}
            onChangeMobile={setMobile}
            onChangePassword={setPassword}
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
      </Modal>

      {pendingDoctor !== null && (
        <ConfirmModal
          message="آیا از ثبت این پزشک مطمئن هستید؟"
          onConfirm={async () => {
            await onSubmit(pendingDoctor);
            setPendingDoctor(null);
          }}
          onClose={() => setPendingDoctor(null)}
        />
      )}

      {showCloseConfirm && (
        <ConfirmModal
          message="اطلاعات وارد شده ذخیره نشده است. آیا از بستن مطمئن هستید؟"
          onConfirm={onClose}
          onClose={() => setShowCloseConfirm(false)}
        />
      )}
    </>
  );
}
