import type { Appointment, Doctor } from "../types";
import Card from "../components/Card";

type Props = {
  appointment: Appointment;
  doctor?: Doctor;
};

export default function AppointmentCard({ appointment, doctor }: Props) {
  return (
    <Card
      avatarSrc="/images.jpg"
      avatarAlt={appointment.patientName}
      className="m-2"
    >
      <span className="font-medium">{appointment.patientName}</span>
      <span className="text-sm opacity-60">
        {doctor?.name ?? "—"} · {appointment.day} - {appointment.time}
      </span>
    </Card>
  );
}
