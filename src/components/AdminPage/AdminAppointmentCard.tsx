import { useState } from "react";
import { toast } from "sonner";
import type { Doctor, Appointment } from "../../types";
import AppointmentCard from "../AppointmentCard";
import Button from "../button";
import Select from "../select";

type Props = {
  doctors: Doctor[];
  appointments: Appointment[];
  onCancel: (id: number) => void;
  query: string;
};

export default function AdminAppointmentCard({
  doctors,
  appointments,
  onCancel,
  query,
}: Props) {
  const [filterDoctorId, setFilterDoctorId] = useState<number | null>(null);

  const [cancelId, setCancelId] = useState<number | null>(null);

  const q = query.trim().toLowerCase();

  const visible = appointments.filter((a) => {
    if (filterDoctorId !== null && a.doctorId !== filterDoctorId) return false;

    const d = doctors.find((x) => x.id === a.doctorId);
    return `${a.patientName} ${d?.name ?? ""} ${a.day} ${a.time}`
      .toLowerCase()
      .includes(q);
  });

  return (
    <div className="bg-blue-50 rounded-xl shadow p-4 text-gray-800">
      <h2 className="mb-3">نوبت‌های ثبت شده</h2>

      <Select
        value={filterDoctorId ?? ""}
        onChange={(e) =>
          setFilterDoctorId(
            e.target.value === "" ? null : Number(e.target.value),
          )
        }
      >
        <option value="">همه‌ی پزشکان</option>
        {doctors.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </Select>

      {visible.length === 0 && (
        <p className="bg-white p-3 rounded text-center border border-blue-300 text-gray-800">
          نوبتی پیدا نشد.
        </p>
      )}

      {visible.map((a) => (
        <AppointmentCard
          key={a.id}
          appointment={a}
          doctor={doctors.find((d) => d.id === a.doctorId)}
          actions={
            <Button
              text="لغو"
              onClick={() => setCancelId(a.id)}
              className="hover:bg-red-500 hover:text-white hover:transition bg-red-200 text-gray-800"
            />
          }
        />
      ))}

      {cancelId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 shadow-xl w-full max-w-sm text-center">
            <p className="mb-4 text-gray-800">آیا از لغو نوبت مطمئن هستید؟</p>
            <div className="flex justify-center gap-2">
              <Button
                text="تایید"
                onClick={() => {
                  onCancel(cancelId);
                  setCancelId(null);
                  toast.success("نوبت با موفقیت لغو شد.", { duration: 3000 });
                }}
                className="bg-red-500 text-white rounded-lg px-4 py-2 "
              />
              <Button
                text="لغو"
                onClick={() => setCancelId(null)}
                className="bg-gray-200 rounded-lg px-4 py-2 text-gray-800"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
