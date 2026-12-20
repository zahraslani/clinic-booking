import { useState } from "react";
import type { FormEvent } from "react";
import type { Clinic } from "../../../types";
import Button from "../../button";
import Input from "../../input";

type Props = {
  onSubmit: (clinic: Clinic) => void;
};

export default function ClinicCreate({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const isValid = name.trim() !== "" && address.trim() !== "";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit({
      id: Date.now(),
      name: name.trim(),
      address: address.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="نام کلینیک"
        className="w-full text-gray-800 focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />
      <Input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="آدرس"
        className="w-full text-gray-800 focus:outline-blue-200 focus:ring-0 focus:border-transparent"
      />
      <Button
        type="submit"
        text="ثبت کلینیک"
        disabled={!isValid}
        className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
      />
    </form>
  );
}
