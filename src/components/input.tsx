import type { ChangeEvent } from "react";

type Props = {
  type?: string;
  dir?: "ltr" | "rtl" | "auto";
  value: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
};

export default function Input({
  type,
  dir,
  value,
  onChange,
  className,
  placeholder,
  required,
  disabled,
}: Props) {
  return (
    <input
      type={type}
      dir={dir}
      value={value}
      onChange={onChange}
      className={`input dark:bg-white ${className ?? ""}`}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
    />
  );
}
