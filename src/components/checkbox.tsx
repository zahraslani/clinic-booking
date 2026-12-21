import type { ChangeEvent } from "react";

type Props = {
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

export default function CheckBox({ checked, onChange, className = "" }: Props) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className={`checkbox checkbox-info dark:bg-white ${className ?? ""}`}
    />
  );
}
