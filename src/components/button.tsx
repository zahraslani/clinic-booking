import type { ReactNode } from "react";

type Props = {
  text?: string;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  text,
  onClick,
  disabled,
  className,
  children,
  type,
}: Props) {
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-md border-none dark:shadow-none ${className}`}
    >
      {children ?? text}
    </button>
  );
}
