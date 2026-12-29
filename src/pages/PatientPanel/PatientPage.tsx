import type { Doctor, Appointment } from "../../types";
import AppointmentIndex from "../../components/AdminPage/Appointment/Index";

type Props = {
  doctors: Doctor[];
  appointments: Appointment[];
  onCancel: (id: number) => Promise<boolean>;
  query: string;
};

export default function PatientPage({
  doctors,
  appointments,
  onCancel,
  query,
}: Props) {
  return (
    <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
      <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
        لیست نوبت های من
      </h2>
      <div className="flex flex-col gap-4">
        <AppointmentIndex
          appointments={appointments}
          doctors={doctors}
          onCancel={onCancel}
          query={query}
        />
      </div>
    </div>
  );
}
