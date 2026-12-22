import type { ChangeEvent } from "react";

type Props = {
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  placeholder?: string;
  required?: boolean;
};

export default function Input({
  type,
  value,
  onChange,
  className,
  placeholder,
  required,
}: Props) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      className={`input dark:bg-white ${className ?? ""}`}
      placeholder={placeholder}
      required={required}
    />
  );
}
