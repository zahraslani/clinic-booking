import Button from "../../button";
import { toPersianDigits } from "../../../utils/date";

type Props = {
  times: string[];
  selectedTime: string | null;
  isTaken: (time: string) => boolean;
  onSelectTime: (time: string) => void;
};

export default function TimeSelector({
  times,
  selectedTime,
  isTaken,
  onSelectTime,
}: Props) {
  return (
    <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
      <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
        ساعت ها
      </h2>
      <div className="flex flex-wrap gap-2 justify-center">
        {times.map((t) => (
          <Button
            key={t}
            text={toPersianDigits(t)}
            disabled={isTaken(t)}
            onClick={() => onSelectTime(t)}
            className={`disabled:opacity-40 disabled:line-through text-gray-800 ${
              selectedTime === t
                ? "bg-blue-300 text-white"
                : "bg-blue-50 hover:bg-blue-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
