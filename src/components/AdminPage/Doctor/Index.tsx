import { useState } from "react";
import { toast } from "sonner";
import type { Clinic, Doctor } from "../../../types";
import Table from "../Table";
import Modal from "../../Modal/Modal";
import DoctorCreate from "./Create";

type Props = {
  doctors: Doctor[];
  clinics: Clinic[];
  onAddDoctor: (doctor: Doctor) => void;
};

export default function DoctorIndex({ doctors, clinics, onAddDoctor }: Props) {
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
        onDelete={(id) => console.log("delete", id)}
      />

      {showCreate && (
        <Modal title="ساخت پزشک" onClose={() => setShowCreate(false)}>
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
        </Modal>
      )}
    </>
  );
}
