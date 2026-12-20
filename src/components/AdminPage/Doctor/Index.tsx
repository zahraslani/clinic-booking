import { useState } from "react";
import { toast } from "sonner";
import type { Appointment, Clinic, Doctor } from "../../../types";
import Table from "../Table";
import DoctorCreate from "./Create";

type Props = {
  doctors: Doctor[];
  clinics: Clinic[];
  appointments: Appointment[];
  onAddDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: number) => void;
};

export default function DoctorIndex({
  doctors,
  clinics,
  appointments,
  onAddDoctor,
  onDeleteDoctor,
}: Props) {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <>
      <Table
        items={doctors.map((d) => ({
          id: d.id,
          avatarSrc: "/doctor.jpg",
          title: d.name,
          subtitle: d.specialty,
        }))}
        heading="پزشک ها"
        titleLabel="نام"
        subtitleLabel="تخصص"
        onCreate={() => setShowCreate(true)}
        onEdit={(id) => console.log("edit", id)}
        onDelete={onDeleteDoctor}
        getDeleteBlockReason={(id) =>
          appointments.some((a) => a.doctorId === id)
            ? "این پزشک نوبت ثبت‌ شده دارد؛ ابتدا نوبت‌ها را حذف کنید."
            : null
        }
      />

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
    </>
  );
}
