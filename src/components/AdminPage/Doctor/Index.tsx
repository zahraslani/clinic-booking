import type { Doctor } from "../../../types";
import Table from "../Table";

type Props = {
  doctors: Doctor[];
};

export default function DoctorIndex({ doctors }: Props) {
  return (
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
      onCreate={() => console.log("create")}
      onEdit={(id) => console.log("edit", id)}
      onDelete={(id) => console.log("delete", id)}
    />
  );
}
