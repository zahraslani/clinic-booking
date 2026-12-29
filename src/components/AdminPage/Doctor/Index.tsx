import { useState } from "react";
import { toast } from "sonner";
import type { Appointment, Clinic, Doctor } from "../../../types";
import Table from "../Table";
import DoctorCreate from "./Create";
import DoctorEdit from "./Edit";

type Props = {
  doctors: Doctor[];
  clinics: Clinic[];
  appointments: Appointment[];
  onAddDoctor: (doctor: Doctor) => Promise<boolean>;
  onUpdateDoctor: (doctor: Doctor) => Promise<boolean>;
  onDeleteDoctor: (id: number) => Promise<boolean>;
  query: string;
};

export default function DoctorIndex({
  doctors,
  clinics,
  appointments,
  onAddDoctor,
  onUpdateDoctor,
  onDeleteDoctor,
  query,
}: Props) {
  const [showCreate, setShowCreate] = useState(false);

  const [editId, setEditId] = useState<number | null>(null);

  const editingDoctor = doctors.find((d) => d.id === editId);

  const q = query.trim().toLowerCase();

  const visibleDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q),
  );

  const hideTable = q !== "" && visibleDoctors.length === 0;

  return (
    <>
      {!hideTable && (
        <Table
          items={visibleDoctors.map((d) => ({
            id: d.id,
            avatarSrc: "/doctor.jpg",
            title: d.name,
            subtitle: d.specialty,
          }))}
          heading="پزشک ها"
          titleLabel="نام"
          subtitleLabel="تخصص"
          onCreate={() => setShowCreate(true)}
          onEdit={(id) => setEditId(id)}
          onDelete={onDeleteDoctor}
          getDeleteBlockReason={(id) =>
            appointments.some((a) => a.doctorId === id)
              ? "این پزشک نوبت ثبت‌شده دارد؛ ابتدا نوبت‌ها را حذف کنید."
              : null
          }
        />
      )}
      {showCreate && (
        <DoctorCreate
          clinics={clinics}
          onSubmit={async (doctor) => {
            const ok = await onAddDoctor(doctor);
            if (ok) {
              setShowCreate(false);
              toast.success("پزشک با موفقیت ثبت شد.");
            } else {
              toast.error("ثبت پزشک انجام نشد. اطلاعات را بررسی کنید.");
            }
          }}
          onClose={() => setShowCreate(false)}
        />
      )}

      {editingDoctor && (
        <DoctorEdit
          doctor={editingDoctor}
          clinics={clinics}
          onSubmit={async (doctor) => {
            const ok = await onUpdateDoctor(doctor);
            if (ok) {
              setEditId(null);
              toast.success("پزشک با موفقیت ویرایش شد.");
            } else {
              toast.error("ویرایش پزشک انجام نشد. اطلاعات را بررسی کنید.");
            }
          }}
          onClose={() => setEditId(null)}
        />
      )}
    </>
  );
}
