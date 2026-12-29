import { useEffect, useState, type FormEvent } from "react";
import Input from "../input";
import { Search } from "lucide-react";
import Button from "../button";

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
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onChange(localValue.trim());
  }

  return (
    <form onSubmit={handleSubmit} className={`w-full ${className}`} dir="rtl">
      <div className="relative w-full">
        <Input
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder={placeholder}
          className="w-full pr-4 pl-10 focus:outline-blue-200 focus:ring-0 focus:border-transparent"
        />
        <Button
          type="submit"
          aria-label="جستجو"
          className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center bg-transparent border-0 p-1 text-gray-400 hover:text-blue-400 cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
