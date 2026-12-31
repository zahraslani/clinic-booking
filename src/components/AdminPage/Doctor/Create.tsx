import type { Clinic, Doctor } from "../../../types";
import DoctorForm from "./DoctorForm";

type Props = {
  clinics: Clinic[];
  onSubmit: (doctor: Doctor) => void | Promise<void>;
  onClose: () => void;
};

export default function DoctorCreate({ clinics, onSubmit, onClose }: Props) {
  return (
    <DoctorForm
      mode="create"
      clinics={clinics}
      onSubmit={onSubmit}
      onClose={onClose}
    />
  );
}
