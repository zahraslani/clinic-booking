import type { Appointment, Doctor } from "../../../types";
import Table from "../Table";

type Props = {
  appointments: Appointment[];
  doctors: Doctor[];
  onCancel: (id: number) => Promise<boolean>;
  query: string;
};

export default function AppointmentIndex({
  appointments,
  doctors,
  onCancel,
  query,
}: Props) {
  const q = query.trim().toLowerCase();

  const visibleAppointments = appointments.filter((a) => {
    const doctorName = doctors.find((d) => d.id === a.doctorId)?.name ?? "";
    return (
      a.patientName.toLowerCase().includes(q) ||
      doctorName.toLowerCase().includes(q) ||
      a.day.includes(q) ||
      a.time.includes(q)
    );
  });

  if (q !== "" && visibleAppointments.length === 0) return null;

  return (
    <Table
      items={visibleAppointments.map((a) => {
        const doctor = doctors.find((d) => d.id === a.doctorId);
        return {
          id: a.id,
          avatarSrc: "/images.jpg",
          title: a.patientName,
          subtitle: `دکتر: ${doctor?.name ?? "—"} | روز: ${a.day} | ساعت: ${a.time}`,
        };
      })}
      heading="نوبت ها"
      titleLabel="بیمار"
      subtitleLabel="پزشک و زمان"
      onDelete={onCancel}
    />
  );
}
