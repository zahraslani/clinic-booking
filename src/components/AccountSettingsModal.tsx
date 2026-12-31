import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import Modal from "./Modal/Modal";
import Input from "./input";
import Button from "./button";
import { changePassword, updateMyAccount } from "../api/auth";
import { getErrorMessage } from "../api/errors";

type FormProps = {
  name: string;
  mobile: string;
  canEditName?: boolean;
  onUpdated: (user: { name: string; mobile: string }) => void;
};

type Props = FormProps & {
  onClose: () => void;
};

const inputClass =
  "text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent";

export function AccountSettingsForm({
  name,
  mobile,
  canEditName = false,
  onUpdated,
}: FormProps) {
  const [draftName, setDraftName] = useState(name);
  const [draftMobile, setDraftMobile] = useState(mobile);
  const [accountError, setAccountError] = useState("");
  const [savingAccount, setSavingAccount] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const cleanName = draftName.trim();
  const cleanMobile = draftMobile.trim();

  const accountDirty =
    cleanMobile !== mobile || (canEditName && cleanName !== name);
  const accountValid =
    accountDirty &&
    /^09\d{9}$/.test(cleanMobile) &&
    (!canEditName || cleanName !== "") &&
    !savingAccount;

  const passwordMismatch =
    confirmPassword !== "" && newPassword !== confirmPassword;
  const passwordTooShort = newPassword !== "" && newPassword.length < 6;
  const passwordValid =
    currentPassword !== "" &&
    newPassword.length >= 6 &&
    newPassword === confirmPassword &&
    !savingPassword;

  async function handleAccountSubmit(e: FormEvent) {
    e.preventDefault();
    if (!accountValid) return;

    setAccountError("");
    setSavingAccount(true);
    try {
      const nextName = canEditName ? cleanName : name;
      await updateMyAccount({ name: nextName, mobile: cleanMobile });
      onUpdated({ name: nextName, mobile: cleanMobile });
      toast.success("اطلاعات با موفقیت ذخیره شد.");
    } catch (err) {
      console.error("خطا در ذخیره اطلاعات حساب:", err);
      setAccountError(getErrorMessage(err, "ذخیره اطلاعات انجام نشد."));
    } finally {
      setSavingAccount(false);
    }
  }

  async function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault();
    if (!passwordValid) return;

    setPasswordError("");
    setSavingPassword(true);
    try {
      await changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("رمز عبور با موفقیت تغییر کرد.");
    } catch (err) {
      console.error("خطا در تغییر رمز:", err);
      setPasswordError(getErrorMessage(err, "تغییر رمز انجام نشد."));
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <>
      <form onSubmit={handleAccountSubmit} className="flex flex-col gap-3">
        <p className="text-sm opacity-60">
          {canEditName ? "نام و نام کاربری" : "نام کاربری"}
        </p>

        {canEditName && (
          <Input
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            placeholder="نام و نام خانوادگی"
            className={inputClass}
            required
          />
        )}

        <Input
          type="tel"
          dir="ltr"
          value={draftMobile}
          onChange={(e) => setDraftMobile(e.target.value)}
          placeholder="نام کاربری (شماره موبایل)"
          className={`${inputClass} text-right`}
          required
        />

        {accountError && <p className="text-sm text-red-500">{accountError}</p>}

        <Button
          type="submit"
          text={savingAccount ? "در حال ذخیره..." : "ذخیره نام کاربری"}
          disabled={!accountValid}
          className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
        />
      </form>

      <hr className="my-5 border-gray-200" />

      <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-3">
        <p className="text-sm opacity-60">تغییر رمز عبور</p>

        <Input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="رمز عبور فعلی"
          className={inputClass}
        />

        <Input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="رمز عبور جدید (حداقل ۶ کاراکتر)"
          className={inputClass}
        />
        {passwordTooShort && (
          <p className="text-sm text-red-500">
            رمز عبور باید حداقل ۶ کاراکتر باشد.
          </p>
        )}

        <Input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="تکرار رمز عبور جدید"
          className={inputClass}
        />
        {passwordMismatch && (
          <p className="text-sm text-red-500">
            تکرار رمز با رمز جدید یکی نیست.
          </p>
        )}

        {passwordError && (
          <p className="text-sm text-red-500">{passwordError}</p>
        )}

        <Button
          type="submit"
          text={savingPassword ? "در حال ذخیره..." : "تغییر رمز عبور"}
          disabled={!passwordValid}
          className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
        />
      </form>
    </>
  );
}

export default function AccountSettingsModal({ onClose, ...formProps }: Props) {
  return (
    <Modal title="تنظیمات حساب" onClose={onClose}>
      <AccountSettingsForm {...formProps} />
    </Modal>
  );
}
