import type { ReactNode } from "react";

type Props = {
  avatarSrc?: string;
  avatarAlt?: string;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function Card({
  avatarSrc,
  avatarAlt = "",
  children,
  actions,
  className = "",
  onClick,
}: Props) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl shadow p-4 flex gap-4 items-center ${className}`}
    >
      {avatarSrc && (
        <div className="w-14 h-14 rounded-full bg-blue-200 overflow-hidden shrink-0">
          <img
            src={avatarSrc}
            alt={avatarAlt}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="flex-1 flex flex-col">{children}</div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
