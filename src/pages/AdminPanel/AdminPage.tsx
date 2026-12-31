import type { Clinic, Doctor, Appointment } from "../../types";
import ClinicIndex from "../../components/AdminPage/Clinic/Index";
import DoctorIndex from "../../components/AdminPage/Doctor/Index";
import AppointmentIndex from "../../components/AdminPage/Appointment/Index";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddClinic: (clinic: Clinic) => Promise<boolean>;
  onUpdateClinic: (clinic: Clinic) => Promise<boolean>;
  onDeleteClinic: (id: number) => Promise<boolean>;
  onAddDoctor: (doctor: Doctor) => Promise<boolean>;
  onUpdateDoctor: (doctor: Doctor) => Promise<boolean>;
  onDeleteDoctor: (id: number) => Promise<boolean>;
  onCancel?: (id: number) => Promise<boolean>;
};

export default function AdminPanel({
  clinics,
  doctors,
  appointments,
  onAddClinic,
  onUpdateClinic,
  onDeleteClinic,
  onAddDoctor,
  onUpdateDoctor,
  onDeleteDoctor,
  onCancel,
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      <ClinicIndex
        clinics={clinics}
        doctors={doctors}
        onAddClinic={onAddClinic}
        onUpdateClinic={onUpdateClinic}
        onDeleteClinic={onDeleteClinic}
      />
      <DoctorIndex
        doctors={doctors}
        clinics={clinics}
        appointments={appointments}
        onAddDoctor={onAddDoctor}
        onUpdateDoctor={onUpdateDoctor}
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
