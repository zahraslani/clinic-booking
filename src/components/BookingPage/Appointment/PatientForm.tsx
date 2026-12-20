import Button from "../../button";
import Input from "../../input";

type Props = {
  patientName: string;
  phone: string;
  onChangeName: (value: string) => void;
  onChangePhone: (value: string) => void;
  onSubmit: () => void;
};

export default function PatientForm({
  patientName,
  phone,
  onChangeName,
  onChangePhone,
  onSubmit,
}: Props) {
  const phoneValid = /^09\d{9}$/.test(phone);
  const nameValid = patientName.trim().length >= 3;

  return (
    <div className="bg-blue-50 rounded-xl shadow p-4 mb-4 flex flex-col gap-2 w-full">
      <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
        اطلاعات شما
      </h2>
      <Input
        value={patientName}
        onChange={(e) => onChangeName(e.target.value)}
        placeholder="نام و نام خانوادگی"
        className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />
      {patientName !== "" && !nameValid && (
        <p className="text-red-500 text-sm">نام باید حداقل ۳ حرف باشد.</p>
      )}
      <Input
        value={phone}
        onChange={(e) => onChangePhone(e.target.value)}
        placeholder="شماره تلفن"
        className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />
      {phone !== "" && !phoneValid && (
        <p className="text-red-500 text-sm">
          شماره تماس باید با 09 شروع شود و 11 رقم باشد.
        </p>
      )}
      <Button
        text="ثبت نوبت"
        onClick={onSubmit}
        disabled={!nameValid || !phoneValid}
        className="w-full disabled:opacity-40 bg-blue-300 text-white hover:bg-blue-400"
      />
    </div>
  );
}
