import type { ChangeEvent, ReactNode } from "react";

type Props = {
  value: string | number;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
};

export default function Select({
  value,
  onChange,
  className = "",
  children,
  disabled,
}: Props) {
  return (
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`select outline-0! mb-4 w-full border-blue-200! focus:ring-0 focus:border-transparent dark:bg-white text-gray-800 ${className}`}
    >
      {children}
    </select>
  );
}
