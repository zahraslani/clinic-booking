import { useState } from "react";
import type { FormEvent } from "react";
import type { Clinic, DaySchedule, Doctor } from "../../../types";
import Button from "../../button";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";
import DoctorFormFields from "./DoctorFormFields";
import ScheduleSelector from "./ScheduleSelector";

export type EditableField = "code" | "name" | "specialty" | "clinicId";

type Props = {
  doctor: Doctor;
  clinics: Clinic[];
  canEditSchedule?: boolean;
  disabledFields?: EditableField[];
  onSubmit: (doctor: Doctor) => void | Promise<void>;
  onClose: () => void;
};

export default function DoctorEdit({
  doctor,
  clinics,
  canEditSchedule = true,
  disabledFields = [],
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

  const isDisabled = (field: EditableField) => disabledFields.includes(field);

  const scheduleChanged =
    canEditSchedule &&
    JSON.stringify(schedule) !== JSON.stringify(doctor.schedule);

  const isDirty =
    (!isDisabled("code") && code !== doctor.code) ||
    (!isDisabled("name") && name !== doctor.name) ||
    (!isDisabled("specialty") && specialty !== doctor.specialty) ||
    (!isDisabled("clinicId") && clinicId !== doctor.clinicId) ||
    scheduleChanged;

  const isValid =
    isDirty &&
    code.trim() !== "" &&
    name.trim() !== "" &&
    specialty.trim() !== "";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPendingDoctor({
      ...doctor,
      clinicId: isDisabled("clinicId") ? doctor.clinicId : clinicId,
      code: isDisabled("code") ? doctor.code : code.trim(),
      name: isDisabled("name") ? doctor.name : name.trim(),
      specialty: isDisabled("specialty") ? doctor.specialty : specialty.trim(),
      schedule: canEditSchedule
        ? schedule.map((s) => ({ ...s, times: [...s.times] }))
        : doctor.schedule.map((s) => ({ ...s, times: [...s.times] })),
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
            disabledFields={disabledFields}
            onChangeCode={(val) => !isDisabled("code") && setCode(val)}
            onChangeName={(val) => !isDisabled("name") && setName(val)}
            onChangeSpecialty={(val) =>
              !isDisabled("specialty") && setSpecialty(val)
            }
            onChangeClinicId={(val) =>
              !isDisabled("clinicId") && setClinicId(val)
            }
          />

          {canEditSchedule && (
            <>
              <p className="mt-2 text-gray-800">روزها و ساعت‌ها:</p>
              <ScheduleSelector schedule={schedule} onChange={setSchedule} />
            </>
          )}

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
