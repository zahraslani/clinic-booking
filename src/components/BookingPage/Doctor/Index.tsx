import type { Doctor } from "../../../types";
import Button from "../../button";
import Card from "../Card";

type Props = {
  doctor: Doctor;
  onBook: () => void;
};

export default function DoctorCard({ doctor, onBook }: Props) {
  return (
    <Card
      avatarSrc="/doctor.jpg"
      avatarAlt={doctor.name}
      actions={
        <Button
          text="رزرو نوبت"
          className="ring-2 ring-blue-300 bg-white text-gray-800"
          onClick={onBook}
        />
      }
    >
      <h3 className="font-medium text-gray-800">دکتر {doctor.name}</h3>
      <p className="text-sm opacity-60 text-gray-800">
        تخصص: {doctor.specialty}
      </p>
    </Card>
  );
}
