import type { Appointment, Doctor } from "../../../types";
import Table from "../Table";

type Props = {
  appointments: Appointment[];
  doctors: Doctor[];
  onCancel: (id: number) => void;
};

export default function AppointmentIndex({
  appointments,
  doctors,
  onCancel,
}: Props) {
  return (
    <Table
      items={appointments.map((a) => {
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
