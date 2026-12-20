import { useState } from "react";
import { toast } from "sonner";
import type { Clinic, Doctor } from "../../../types";
import Table from "../Table";
import ClinicCreate from "./Create";
import ClinicEdit from "./Edit";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  onAddClinic: (clinic: Clinic) => void;
  onUpdateClinic: (clinic: Clinic) => void;
  onDeleteClinic: (id: number) => void;
};

export default function ClinicIndex({
  clinics,
  doctors,
  onAddClinic,
  onUpdateClinic,
  onDeleteClinic,
}: Props) {
  const [showCreate, setShowCreate] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const editingClinic = clinics.find((c) => c.id === editId);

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
        onEdit={(id) => setEditId(id)}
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

      {editingClinic && (
        <ClinicEdit
          clinic={editingClinic}
          onSubmit={(clinic) => {
            onUpdateClinic(clinic);
            setEditId(null);
            toast.success("کلینیک با موفقیت ویرایش شد.");
          }}
          onClose={() => setEditId(null)}
        />
      )}
    </>
  );
}
