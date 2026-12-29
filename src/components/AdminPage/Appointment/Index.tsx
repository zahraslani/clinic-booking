import type { Appointment, Doctor } from "../../../types";
import {
  dateToPersianDay,
  toJalali,
  toPersianDigits,
} from "../../../utils/date";
import Table from "../Table";

type Props = {
  appointments: Appointment[];
  doctors: Doctor[];
  onCancel?: (id: number) => Promise<boolean>;
  query: string;
  showDoctor?: boolean;
  headingClassName?: string;
};

export default function AppointmentIndex({
  appointments,
  doctors,
  onCancel,
  query,
  showDoctor = true,
  headingClassName,
}: Props) {
  const q = query.trim().toLowerCase();

  const visibleAppointments = appointments.filter((a) => {
    const doctorName = doctors.find((d) => d.id === a.doctorId)?.name ?? "";
    return (
      a.patientName.toLowerCase().includes(q) ||
      doctorName.toLowerCase().includes(q) ||
      toJalali(a.day).includes(q) ||
      dateToPersianDay(a.day).includes(q) ||
      a.time.includes(q) ||
      toPersianDigits(a.time).includes(q)
    );
  });

  if (q !== "" && visibleAppointments.length === 0) return null;

  return (
    <Table
      items={visibleAppointments.map((a) => {
        const doctor = doctors.find((d) => d.id === a.doctorId);
        const when = `روز: ${dateToPersianDay(a.day)} (\u2066${toJalali(a.day)}\u2069) | ساعت: ${toPersianDigits(a.time)}`;
        return {
          id: a.id,
          avatarSrc: "/images.jpg",
          title: a.patientName,
          subtitle: showDoctor
            ? `دکتر: ${doctor?.name ?? "—"} | ${when}`
            : when,
        };
      })}
      heading="نوبت ها"
      titleLabel="بیمار"
      subtitleLabel={showDoctor ? "پزشک و زمان" : "زمان"}
      onDelete={onCancel}
      deleteLabel="لغو نوبت"
      confirmMessage="آیا از لغو این نوبت مطمئن هستید؟"
      successMessage="نوبت لغو شد."
      headingClassName={headingClassName}
    />
  );
}
