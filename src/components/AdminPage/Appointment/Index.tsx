import type { Appointment, Doctor } from "../../../types";
import Table from "../Table";

type Props = {
  appointments: Appointment[];
  doctors: Doctor[];
  onCancel?: (id: number) => Promise<boolean>;
  query: string;
  showDoctor?: boolean;
};

export default function AppointmentIndex({
  appointments,
  doctors,
  onCancel,
  query,
  showDoctor = true,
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
        const time = `روز: ${a.day} | ساعت: ${a.time}`;
        return {
          id: a.id,
          avatarSrc: "/images.jpg",
          title: a.patientName,
          subtitle: showDoctor
            ? `دکتر: ${doctor?.name ?? "—"} | ${time}`
            : time,
        };
      })}
      heading="نوبت ها"
      titleLabel="بیمار"
      subtitleLabel={showDoctor ? "پزشک و زمان" : "زمان"}
      onDelete={onCancel}
      deleteLabel="لغو نوبت"
      confirmMessage="آیا از لغو این نوبت مطمئن هستید؟"
      successMessage="نوبت لغو شد."
    />
  );
}
