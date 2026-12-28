import Button from "../../button";

type DayOption = {
  value: string;
  label: string;
};

type Props = {
  days: DayOption[];
  selectedDay: string | null;
  onSelectDay: (day: string) => void;
};

export default function DaySelector({ days, selectedDay, onSelectDay }: Props) {
  return (
    <div className="bg-blue-50 rounded-xl shadow p-4 mb-4 ">
      <h2 className="p-4 text-sm opacity-60 tracking-wide text-gray-800">
        روزها
      </h2>
      <div className="flex flex-wrap gap-2 justify-center">
        {days.map((d) => (
          <Button
            key={d.value}
            text={d.label}
            onClick={() => onSelectDay(d.value)}
            className={
              selectedDay === d.value
                ? "bg-blue-300 text-white"
                : "bg-blue-50 hover:bg-blue-200 text-gray-800"
            }
          />
        ))}
      </div>
    </div>
  );
}
