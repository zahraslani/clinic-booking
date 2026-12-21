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
  onAddDoctor: (doctor: Doctor) => void;
  onUpdateDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: number) => void;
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
          onSubmit={(doctor) => {
            onAddDoctor(doctor);
            setShowCreate(false);
            toast.success("پزشک با موفقیت ثبت شد.");
          }}
          onClose={() => setShowCreate(false)}
        />
      )}

      {editingDoctor && (
        <DoctorEdit
          doctor={editingDoctor}
          clinics={clinics}
          onSubmit={(doctor) => {
            onUpdateDoctor(doctor);
            setEditId(null);
            toast.success("پزشک با موفقیت ویرایش شد.");
          }}
          onClose={() => setEditId(null)}
        />
      )}
    </>
  );
}
