import type { Clinic } from "../../../types";
import Card from "../Card";

type Props = {
  clinic: Clinic;
  isSelected?: boolean;
  onSelect: () => void;
  className?: string;
};

export default function ClinicCard({
  clinic,
  isSelected,
  onSelect,
  className = "w-full sm:w-[48%] lg:w-[23%]",
}: Props) {
  return (
    <Card
      avatarSrc="/clinic.jpg"
      avatarAlt={clinic.name}
      onClick={onSelect}
      className={`cursor-pointer transition-all hover:shadow-md ${className} ${
        isSelected ? "ring-2 ring-blue-300 bg-blue-50" : ""
      }`}
    >
      <h3 className="font-bold text-gray-800">{clinic.name}</h3>
      <p className="text-sm opacity-60 text-gray-800">آدرس: {clinic.address}</p>
    </Card>
  );
}
