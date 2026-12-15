import type { Appointment, Doctor } from "../types";
import Card from "./HomePage/Card";
import type { ReactNode } from "react";

type Props = {
  appointment: Appointment;
  doctor?: Doctor;
  actions?: ReactNode;
};

export default function AppointmentCard({ appointment, doctor, actions }: Props) {
  return (
    <Card
      avatarSrc="/images.jpg"
      avatarAlt={appointment.patientName}
      className="m-2"
      actions={actions}
    >
      <span className="font-medium">{appointment.patientName}</span>
      <span className="text-sm opacity-60">
        دکتر: {doctor?.name ?? "—"} . روز: {appointment.day} . ساعت: {appointment.time}
      </span>
    </Card>
  );
}