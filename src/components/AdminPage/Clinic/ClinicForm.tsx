import { useState } from "react";
import type { FormEvent } from "react";
import type { Clinic } from "../../../types";
import Button from "../../button";
import Input from "../../input";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";

type Props = {
  clinic?: Clinic;
  onSubmit: (clinic: Clinic) => void | Promise<void>;
  onClose: () => void;
};

export default function ClinicForm({ clinic, onSubmit, onClose }: Props) {
  const isEdit = clinic !== undefined;
  const initialName = clinic?.name ?? "";
  const initialAddress = clinic?.address ?? "";

  const [name, setName] = useState(initialName);
  const [address, setAddress] = useState(initialAddress);
  const [pendingClinic, setPendingClinic] = useState<Clinic | null>(null);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const isDirty =
    name.trim() !== initialName.trim() ||
    address.trim() !== initialAddress.trim();
  const isValid = isDirty && name.trim() !== "" && address.trim() !== "";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPendingClinic({
      ...(clinic ?? { id: Date.now() }),
      name: name.trim(),
      address: address.trim(),
    });
  }

  function requestClose() {
    if (isDirty) setShowCloseConfirm(true);
    else onClose();
  }

  return (
    <>
      <Modal
        title={isEdit ? "ویرایش کلینیک" : "ساخت کلینیک"}
        onClose={requestClose}
      >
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
            text={isEdit ? "ذخیره تغییرات" : "ثبت کلینیک"}
            disabled={!isValid}
            className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
          />
        </form>
      </Modal>

      {pendingClinic !== null && (
        <ConfirmModal
          message={
            isEdit
              ? "آیا از ذخیره تغییرات مطمئن هستید؟"
              : "آیا از ثبت این کلینیک مطمئن هستید؟"
          }
          onConfirm={async () => {
            await onSubmit(pendingClinic);
            setPendingClinic(null);
          }}
          onClose={() => setPendingClinic(null)}
        />
      )}

      {showCloseConfirm && (
        <ConfirmModal
          message={
            isEdit
              ? "تغییرات ذخیره نشده است. آیا از بستن مطمئن هستید؟"
              : "اطلاعات وارد شده ذخیره نشده است. آیا از بستن مطمئن هستید؟"
          }
          onConfirm={onClose}
          onClose={() => setShowCloseConfirm(false)}
        />
      )}
    </>
  );
}
