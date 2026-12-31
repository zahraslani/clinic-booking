import type { Clinic, Doctor } from "../../../types";
import DoctorForm from "./DoctorForm";
import type { DoctorFormField } from "./DoctorFormFields";

export type EditableField = DoctorFormField;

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
  return (
    <DoctorForm
      mode="edit"
      doctor={doctor}
      clinics={clinics}
      canEditSchedule={canEditSchedule}
      disabledFields={disabledFields}
      onSubmit={onSubmit}
      onClose={onClose}
    />
  );
}
