import type { ChangeEvent } from "react";

type Props = {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  placeholder?: string;
};

export default function Input({
  value,
  onChange,
  className,
  placeholder,
}: Props) {
  return (
    <input
      value={value}
      onChange={onChange}
      className={`input dark:bg-white ${className ?? ""}`}
      placeholder={placeholder}
    />
  );
}
