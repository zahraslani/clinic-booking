import type { Clinic } from "../../../types";

export type DoctorFormField = "code" | "name" | "specialty" | "clinicId";

type Props = {
  code: string;
  name: string;
  specialty: string;
  clinicId: number;
  clinics: Clinic[];
  disabledFields?: DoctorFormField[];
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
  disabledFields = [],
  onChangeCode,
  onChangeName,
  onChangeSpecialty,
  onChangeClinicId,
}: Props) {
  const isDisabled = (field: DoctorFormField) => disabledFields.includes(field);

  return (
    <>
      <input
        type="text"
        value={code}
        disabled={isDisabled("code")}
        onChange={(e) => onChangeCode(e.target.value)}
        placeholder="کد نظام پزشکی"
        className="input input-bordered w-full bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
        required
      />

      <input
        type="text"
        value={name}
        disabled={isDisabled("name")}
        onChange={(e) => onChangeName(e.target.value)}
        placeholder="نام پزشک"
        className="input input-bordered w-full bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
        required
      />

      <input
        type="text"
        value={specialty}
        disabled={isDisabled("specialty")}
        onChange={(e) => onChangeSpecialty(e.target.value)}
        placeholder="تخصص"
        className="input input-bordered w-full bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
        required
      />

      <select
        value={clinicId}
        disabled={isDisabled("clinicId")}
        onChange={(e) => onChangeClinicId(Number(e.target.value))}
        className="select select-bordered w-full bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
      >
        {clinics.map((clinic) => (
          <option key={clinic.id} value={clinic.id}>
            {clinic.name}
          </option>
        ))}
      </select>
    </>
  );
}
