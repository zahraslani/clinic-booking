import type { Clinic, Doctor, Appointment } from "../types";
import AdminAppointmentCard from "../components/AdminPage/AdminAppointmentCard";
import AdminAddDoctor from "../components/AdminPage/AdminAddDoctor";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onCancel: (id: number) => void;
  onAddDoctor: (doctor: Doctor) => void;
  query: string;
};

export default function AdminPanel({
  clinics,
  doctors,
  appointments,
  onCancel,
  onAddDoctor,
  query,
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      <AdminAppointmentCard
        doctors={doctors}
        appointments={appointments}
        onCancel={onCancel}
        query={query}
      />
      <AdminAddDoctor 
        clinics={clinics} 
        onAddDoctor={onAddDoctor} 
      />
    </div>
  );
}
