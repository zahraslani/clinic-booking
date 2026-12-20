import { useState } from "react";
import { toast } from "sonner";
import type { Clinic, Doctor } from "../../../types";
import Table from "../Table";
import ClinicCreate from "./Create";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  onAddClinic: (clinic: Clinic) => void;
  onDeleteClinic: (id: number) => void;
};

export default function ClinicIndex({
  clinics,
  doctors,
  onAddClinic,
  onDeleteClinic,
}: Props) {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <>
      <Table
        items={clinics.map((c) => ({
          id: c.id,
          avatarSrc: "/clinic.jpg",
          title: c.name,
          subtitle: c.address,
        }))}
        heading="کلینیک ها"
        titleLabel="نام"
        subtitleLabel="آدرس"
        onCreate={() => setShowCreate(true)}
        onEdit={(id) => console.log("edit", id)}
        onDelete={onDeleteClinic}
        getDeleteBlockReason={(id) =>
          doctors.some((d) => d.clinicId === id)
            ? "این کلینیک پزشک دارد؛ ابتدا پزشک‌های آن را حذف کنید."
            : null
        }
      />

      {showCreate && (
        <ClinicCreate
          onSubmit={(clinic) => {
            onAddClinic(clinic);
            setShowCreate(false);
            toast.success("کلینیک با موفقیت ثبت شد.");
          }}
          onClose={() => setShowCreate(false)}
        />
      )}
    </>
  );
}
