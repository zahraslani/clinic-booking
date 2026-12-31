import type { ReactNode } from "react";
import type { Clinic, Doctor } from "../../../types";
import DoctorForm from "./DoctorForm";
import type { DoctorFormField } from "./DoctorFormFields";

type Props = {
  doctor: Doctor;
  clinics: Clinic[];
  canEditSchedule?: boolean;
  disabledFields?: DoctorFormField[];
  extra?: ReactNode;
  onSubmit: (doctor: Doctor) => void | Promise<void>;
  onClose: () => void;
};

export default function DoctorEdit({
  doctor,
  clinics,
  canEditSchedule = true,
  disabledFields = [],
  extra,
  onSubmit,
  onClose,
}: Props) {
  return (
    <DoctorForm
      mode="edit"
      doctor={doctor}
      clinics={clinics}
      canEditSchedule={canEditSchedule}
      disabledFields={disabledFields}
      extra={extra}
      onSubmit={onSubmit}
      onClose={onClose}
    />
  );
}
