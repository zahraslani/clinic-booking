import Input from "./input";
type SearchBarProps = {
  value: string;
  placeholder?: string;
  className?: string;
  onChange: (value: string) => void;
};

export default function SearchBar({
  value,
  placeholder = "جستجو...",
  className = "",
  onChange,
}: SearchBarProps) {
  return (
    <div className={`join w-full ${className}`} dir="rtl">
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />
    </div>
  );
}
