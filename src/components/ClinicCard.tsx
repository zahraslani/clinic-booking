import type { Clinic } from "../types";

type Props = {
  clinic: Clinic;
  onBook: () => void;
  isSelected?: boolean;
};

export default function ClinicCard({ clinic, onBook, isSelected }: Props) {
  return (
    <div
      onClick={onBook}
      className={`bg-white rounded-xl shadow p-4 flex gap-4 items-center cursor-pointer transition-all hover:shadow-md ${
        isSelected ? "ring-2 ring-blue-300 bg-blue-50" : ""
      }`}
    >
      <div className="w-14 h-14 rounded-full bg-blue-200 flex items-center justify-center text-xl overflow-hidden shrink-0">
        <img
          src="/clinic.jpg"
          alt={clinic.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-gray-800">{clinic.name}</h3>
        <p className="text-sm opacity-60">آدرس: {clinic.address}</p>
      </div>
    </div>
  );
}
