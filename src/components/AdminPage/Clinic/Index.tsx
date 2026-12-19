import type { Clinic } from "../../../types";
import Table from "../Table";

type Props = {
  clinics: Clinic[];
};

export default function ClinicIndex({ clinics }: Props) {
  return (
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
      onCreate={() => console.log("create")}
      onEdit={(id) => console.log("edit", id)}
      onDelete={(id) => console.log("delete", id)}
    />
  );
}
