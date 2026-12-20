import Input from "../../input";
import Select from "../../select";
import type { Clinic } from "../../../types";

type Props = {
  code: string;
  name: string;
  specialty: string;
  clinicId: number;
  clinics: Clinic[];
  onChangeCode: (value: string) => void;
  onChangeName: (value: string) => void;
  onChangeSpecialty: (value: string) => void;
  onChangeClinicId: (value: number) => void;
};

export default function DoctorFormFields({
  code,
  name,
  specialty,
  clinicId,
  clinics,
  onChangeCode,
  onChangeName,
  onChangeSpecialty,
  onChangeClinicId,
}: Props) {
  return (
    <>
      <Input
        className="mb-2 w-full input focus:outline-blue-200 focus:ring-0 focus:border-transparent text-gray-800"
        placeholder="کد نظام پزشکی"
        value={code}
        onChange={(e) => onChangeCode(e.target.value)}
      />
      <Input
        className="mb-2 w-full input focus:outline-blue-200 focus:ring-0 focus:border-transparent text-gray-800"
        placeholder="نام"
        value={name}
        onChange={(e) => onChangeName(e.target.value)}
      />
      <Input
        className="mb-2 w-full input focus:outline-blue-200 focus:ring-0 focus:border-transparent text-gray-800"
        placeholder="تخصص"
        value={specialty}
        onChange={(e) => onChangeSpecialty(e.target.value)}
      />
      <Select
        value={clinicId}
        onChange={(e) => onChangeClinicId(Number(e.target.value))}
        className=" focus:outline-0! focus:ring-0! focus:border-none! text-gray-800"
      >
        {clinics.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </Select>
    </>
  );
}
