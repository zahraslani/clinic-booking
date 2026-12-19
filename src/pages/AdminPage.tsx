import type { Clinic, Doctor, Appointment } from "../types";
import Clinicindex from "../components/AdminPage/Clinic/Index";
import DoctorIndex from "../components/AdminPage/Doctor/Index";
import AppointmentIndex from "../components/AdminPage/Appointment/Index";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
};

export default function AdminPanel({ clinics, doctors, appointments }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <Clinicindex clinics={clinics} />
      <DoctorIndex doctors={doctors} />
      <AppointmentIndex appointments={appointments} doctors={doctors} />
    </div>
  );
}
