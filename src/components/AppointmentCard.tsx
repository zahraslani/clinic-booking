import type { Appointment, Doctor } from "../types";

type Props = {
  appointment: Appointment;
  doctor?: Doctor;
};

export default function AppointmentCard({ appointment, doctor }: Props) {
  return (
    <div className="bg-white rounded-xl m-2 shadow p-4 flex gap-4 items-center">
      <div className="w-14 h-14 rounded-full bg-blue-200 flex items-center justify-center text-xl overflow-hidden shrink-0">
        <img
          src="/images.jpg"
          alt={appointment.patientName}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col">
        <span className="font-medium">{appointment.patientName}</span>
        <span className="text-sm opacity-60">
          {doctor?.name ?? "—"} · {appointment.day} - {appointment.time}
        </span>
      </div>
    </div>
  );
}
