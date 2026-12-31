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
  mobile?: string;
  password?: string;
  onChangeMobile?: (value: string) => void;
  onChangePassword?: (value: string) => void;
};

const inputClass =
  "input input-bordered w-full bg-white disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed";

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
  mobile,
  password,
  onChangeMobile,
  onChangePassword,
}: Props) {
  const isDisabled = (field: DoctorFormField) => disabledFields.includes(field);

  const showCredentials = Boolean(onChangeMobile && onChangePassword);
  const mobileValue = mobile ?? "";
  const passwordValue = password ?? "";
  const mobileInvalid = mobileValue !== "" && !/^09\d{9}$/.test(mobileValue);
  const passwordInvalid = passwordValue !== "" && passwordValue.length < 6;

  return (
    <>
      <input
        type="text"
        value={code}
        disabled={isDisabled("code")}
        onChange={(e) => onChangeCode(e.target.value)}
        placeholder="کد نظام پزشکی"
        className={inputClass}
        required
      />

      <input
        type="text"
        value={name}
        disabled={isDisabled("name")}
        onChange={(e) => onChangeName(e.target.value)}
        placeholder="نام پزشک"
        className={inputClass}
        required
      />

      <input
        type="text"
        value={specialty}
        disabled={isDisabled("specialty")}
        onChange={(e) => onChangeSpecialty(e.target.value)}
        placeholder="تخصص"
        className={inputClass}
        required
      />

      {showCredentials && (
        <>
          <input
            type="text"
            dir="ltr"
            value={mobileValue}
            onChange={(e) => onChangeMobile?.(e.target.value)}
            placeholder="نام کاربری پزشک (شماره موبایل)"
            className={`${inputClass} text-right`}
            required
          />
          {mobileInvalid && (
            <p className="text-sm text-red-500">
              شماره باید با 09 شروع شود و 11 رقم باشد.
            </p>
          )}

          <input
            type="text"
            dir="ltr"
            value={passwordValue}
            onChange={(e) => onChangePassword?.(e.target.value)}
            placeholder="رمز عبور (حداقل ۶ کاراکتر)"
            className={`${inputClass} text-right`}
            required
          />
          {passwordInvalid && (
            <p className="text-sm text-red-500">
              رمز عبور باید حداقل ۶ کاراکتر باشد.
            </p>
          )}
        </>
      )}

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
