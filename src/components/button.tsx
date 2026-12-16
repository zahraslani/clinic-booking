import type { ReactNode } from "react";

type Props = {
  text?: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  children?:ReactNode;
};

export default function Button({ text, onClick, disabled, className, children}: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-sm md:btn-md ${className}`}
    >
      {children ?? text}
    </button>
  );
}
