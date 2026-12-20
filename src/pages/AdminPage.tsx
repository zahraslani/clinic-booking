import type { Clinic, Doctor, Appointment } from "../types";
import ClinicIndex from "../components/AdminPage/Clinic/Index";
import DoctorIndex from "../components/AdminPage/Doctor/Index";
import AppointmentIndex from "../components/AdminPage/Appointment/Index";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddClinic: (clinic: Clinic) => void;
  onDeleteClinic: (id: number) => void;
  onAddDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: number) => void;
  onCancel: (id: number) => void;
  query: string;
};

export default function AdminPanel({
  clinics,
  doctors,
  appointments,
  onAddClinic,
  onDeleteClinic,
  onAddDoctor,
  onDeleteDoctor,
  onCancel,
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      <ClinicIndex
        clinics={clinics}
        doctors={doctors}
        onAddClinic={onAddClinic}
        onDeleteClinic={onDeleteClinic}
      />
      <DoctorIndex
        doctors={doctors}
        clinics={clinics}
        appointments={appointments}
        onAddDoctor={onAddDoctor}
        onDeleteDoctor={onDeleteDoctor}
      />
      <AppointmentIndex
        appointments={appointments}
        doctors={doctors}
        onCancel={onCancel}
      />
    </div>
  );
}
