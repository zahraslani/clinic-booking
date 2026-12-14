import type { Doctor } from "../types";
import Button from "../components/button";

type Props = {
  doctor: Doctor;
  onBook: () => void;
};

export default function DoctorCard({ doctor, onBook }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex gap-4 items-center">
      <div className="w-14 h-14 rounded-full bg-blue-200 flex items-center justify-center text-xl overflow-hidden shrink-0">
        <img
          src="/doctor.jpg"
          alt={doctor.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1">
        <h3>دکتر:{doctor.name}</h3>
        <p className="text-sm opacity-60">تخصص: {doctor.specialty}</p>
      </div>
      <Button
        text="رزرو نوبت"
        className="ring-2 ring-blue-300 bg-white"
        onClick={onBook}
      />
    </div>
  );
}
