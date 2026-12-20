import { useState } from "react";
import { toast } from "sonner";
import type { Clinic } from "../../../types";
import Table from "../Table";
import Modal from "../../Modal/Modal";
import ClinicCreate from "./Create";

type Props = {
  clinics: Clinic[];
  onAddClinic: (clinic: Clinic) => void;
};

export default function ClinicIndex({ clinics, onAddClinic }: Props) {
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
        onDelete={(id) => console.log("delete", id)}
      />

      {showCreate && (
        <Modal title="ساخت کلینیک" onClose={() => setShowCreate(false)}>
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
        </Modal>
      )}
    </>
  );
}
