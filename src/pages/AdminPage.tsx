import type { Clinic, Doctor, Appointment } from "../types";
import ClinicIndex from "../components/AdminPage/Clinic/Index";
import DoctorIndex from "../components/AdminPage/Doctor/Index";
import AppointmentIndex from "../components/AdminPage/Appointment/Index";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddClinic: (clinic: Clinic) => void;
  onAddDoctor: (doctor: Doctor) => void;
  onCancel: (id: number) => void;
  query: string;
};

export default function AdminPanel({
  clinics,
  doctors,
  appointments,
  onAddClinic,
  onAddDoctor,
  onCancel,
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      <ClinicIndex clinics={clinics} onAddClinic={onAddClinic} />
      <DoctorIndex
        doctors={doctors}
        clinics={clinics}
        onAddDoctor={onAddDoctor}
      />
      <AppointmentIndex
        appointments={appointments}
        doctors={doctors}
        onCancel={onCancel}
      />
    </div>
  );
}
