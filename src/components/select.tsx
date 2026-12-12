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
      className={`select select-accent mb-4 w-full ${className}`}
    >
      {children}
    </select>
  );
}
