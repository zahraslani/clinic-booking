import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { Clinic, DaySchedule, Doctor } from "../../../types";
import Button from "../../button";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";
import DoctorFormFields, { type DoctorFormField } from "./DoctorFormFields";
import ScheduleSelector from "./ScheduleSelector";

type Props = {
  mode: "create" | "edit";
  doctor?: Doctor;
  clinics: Clinic[];
  canEditSchedule?: boolean;
  disabledFields?: DoctorFormField[];
  extra?: ReactNode;
  onSubmit: (doctor: Doctor) => void | Promise<void>;
  onClose: () => void;
};

function cloneSchedule(schedule: DaySchedule[]): DaySchedule[] {
  return schedule.map((s) => ({ ...s, times: [...s.times] }));
}

export default function DoctorForm({
  mode,
  doctor,
  clinics,
  canEditSchedule = true,
  disabledFields = [],
  extra,
  onSubmit,
  onClose,
}: Props) {
  const isCreate = mode === "create";

  const initialClinicId = doctor?.clinicId ?? clinics[0]?.id ?? 0;
  const initialSchedule = doctor?.schedule ?? [];

  const [code, setCode] = useState(doctor?.code ?? "");
  const [name, setName] = useState(doctor?.name ?? "");
  const [specialty, setSpecialty] = useState(doctor?.specialty ?? "");
  const [clinicId, setClinicId] = useState(initialClinicId);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    cloneSchedule(initialSchedule),
  );
  const [pendingDoctor, setPendingDoctor] = useState<Doctor | null>(null);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const isDisabled = (field: DoctorFormField) => disabledFields.includes(field);

  const scheduleChanged =
    canEditSchedule &&
    JSON.stringify(schedule) !== JSON.stringify(initialSchedule);

  const isDirty =
    (!isDisabled("code") && code.trim() !== (doctor?.code ?? "").trim()) ||
    (!isDisabled("name") && name.trim() !== (doctor?.name ?? "").trim()) ||
    (!isDisabled("specialty") &&
      specialty.trim() !== (doctor?.specialty ?? "").trim()) ||
    (!isDisabled("clinicId") && clinicId !== initialClinicId) ||
    scheduleChanged ||
    (isCreate && Boolean(mobile.trim() || password));

  const credentialsValid =
    !isCreate || (/^09\d{9}$/.test(mobile.trim()) && password.length >= 6);

  const isValid =
    isDirty &&
    code.trim() !== "" &&
    name.trim() !== "" &&
    specialty.trim() !== "" &&
    credentialsValid;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const base: Doctor = doctor ?? {
      id: Date.now(),
      clinicId,
      code: "",
      name: "",
      specialty: "",
      schedule: [],
    };

    setPendingDoctor({
      ...base,
      clinicId: isDisabled("clinicId") ? base.clinicId : clinicId,
      code: isDisabled("code") ? base.code : code.trim(),
      name: isDisabled("name") ? base.name : name.trim(),
      specialty: isDisabled("specialty") ? base.specialty : specialty.trim(),
      schedule: cloneSchedule(canEditSchedule ? schedule : base.schedule),
      ...(isCreate ? { mobile: mobile.trim(), password } : {}),
    });
  }

  function requestClose() {
    if (isDirty) setShowCloseConfirm(true);
    else onClose();
  }

  return (
    <>
      <Modal
        title={isCreate ? "ساخت پزشک" : "ویرایش اطلاعات"}
        onClose={requestClose}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <DoctorFormFields
            code={code}
            name={name}
            specialty={specialty}
            clinicId={clinicId}
            clinics={clinics}
            disabledFields={disabledFields}
            onChangeCode={setCode}
            onChangeName={setName}
            onChangeSpecialty={setSpecialty}
            onChangeClinicId={setClinicId}
            mobile={isCreate ? mobile : undefined}
            password={isCreate ? password : undefined}
            onChangeMobile={isCreate ? setMobile : undefined}
            onChangePassword={isCreate ? setPassword : undefined}
          />

          {canEditSchedule && (
            <>
              <p className="mt-2 text-gray-800">روزها و ساعت‌ها:</p>
              <ScheduleSelector schedule={schedule} onChange={setSchedule} />
            </>
          )}

          <Button
            type="submit"
            text={isCreate ? "ثبت پزشک" : "ذخیره تغییرات"}
            disabled={!isValid}
            className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
          />
        </form>

        {extra && (
          <>
            <hr className="my-5 border-gray-200" />
            {extra}
          </>
        )}
      </Modal>

      {pendingDoctor !== null && (
        <ConfirmModal
          message={
            isCreate
              ? "آیا از ثبت این پزشک مطمئن هستید؟"
              : "آیا از ذخیره تغییرات مطمئن هستید؟"
          }
          onConfirm={async () => {
            await onSubmit(pendingDoctor);
            setPendingDoctor(null);
          }}
          onClose={() => setPendingDoctor(null)}
        />
      )}

      {showCloseConfirm && (
        <ConfirmModal
          message={
            isCreate
              ? "اطلاعات وارد شده ذخیره نشده است. آیا از بستن مطمئن هستید؟"
              : "تغییرات ذخیره نشده است. آیا از بستن مطمئن هستید؟"
          }
          onConfirm={onClose}
          onClose={() => setShowCloseConfirm(false)}
        />
      )}
    </>
  );
}
