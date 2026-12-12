type Props = {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
};

export default function Button({ text, onClick, disabled, className }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn md:btn-md ${className}`}
    >
      {text}
    </button>
  );
}
