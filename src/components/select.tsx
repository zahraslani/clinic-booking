import type { ChangeEvent, ReactNode } from "react";

type Props = {
  value: string | number;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
  children: ReactNode;
};

export default function Select({
  value,
  onChange,
  className = "",
  children,
}: Props) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`select outline-0! mb-4 w-full border-blue-200! focus:ring-0 focus:border-transparent dark:bg-white text-gray-800 ${className}`}
    >
      {children}
    </select>
  );
}
