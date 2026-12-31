import { useState, type FormEvent } from "react";
import { Pencil, UserRound } from "lucide-react";
import { toast } from "sonner";
import Modal from "../../components/Modal/Modal";
import ConfirmModal from "../../components/Modal/ConfirmModal";
import Button from "../../components/button";
import { updateMyAccount } from "../../api/patient";
import { toPersianDigits } from "../../utils/date";
import Input from "../../components/input";

export default function PatientProfilePage() {
  const [name, setName] = useState(
    () => localStorage.getItem("userName") || "",
  );
  const [mobile, setMobile] = useState(
    () => localStorage.getItem("userMobile") || "",
  );

  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [draftMobile, setDraftMobile] = useState(mobile);
  const [saving, setSaving] = useState(false);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const isDirty = draftName.trim() !== name || draftMobile.trim() !== mobile;
  const isValid =
    isDirty && draftName.trim() !== "" && draftMobile.trim() !== "" && !saving;

  function openEdit() {
    setDraftName(name);
    setDraftMobile(mobile);
    setIsEditing(true);
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setShowSaveConfirm(true);
  }

  async function confirmSave() {
    const nextName = draftName.trim();
    const nextMobile = draftMobile.trim();

    setSaving(true);
    try {
      await updateMyAccount({ name: nextName, mobile: nextMobile });

      localStorage.setItem("userName", nextName);
      localStorage.setItem("userMobile", nextMobile);

      setName(nextName);
      setMobile(nextMobile);
      setShowSaveConfirm(false);
      setIsEditing(false);
      toast.success("اطلاعات با موفقیت ذخیره شد.");
    } catch {
      toast.error("خطا در ذخیره اطلاعات.");
    } finally {
      setSaving(false);
    }
  }

  function requestClose() {
    if (saving) return;
    if (isDirty) setShowCloseConfirm(true);
    else setIsEditing(false);
  }

  return (
    <>
      <section className="relative rounded-2xl bg-blue-50 p-6 sm:p-8 shadow-sm text-gray-800 space-y-6">
        <button
          type="button"
          onClick={openEdit}
          aria-label="ویرایش اطلاعات"
          title="ویرایش اطلاعات"
          className="absolute top-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow hover:bg-indigo-50 cursor-pointer"
        >
          <Pencil className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          <UserRound className="h-5 w-5 text-indigo-600" />
          <h1 className="text-xl font-bold">اطلاعات من</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white p-4">
            <span className="text-xs text-gray-500 block mb-1">نام</span>
            <span className="font-semibold">{name || "—"}</span>
          </div>

          <div className="rounded-xl bg-white p-4">
            <span className="text-xs text-gray-500 block mb-1">
              نام کاربری (شماره موبایل)
            </span>
            <span dir="ltr" className="font-semibold block text-right">
              {mobile ? toPersianDigits(mobile) : "—"}
            </span>
          </div>
        </div>
      </section>

      {isEditing && (
        <Modal title="ویرایش اطلاعات من" onClose={requestClose}>
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-3">
            <Input
              type="text"
              value={mobile || "—"}
              disabled
              aria-label="نام کاربری"
              className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
            />

            <Input
              type="password"
              value="••••••••"
              disabled
              aria-label="رمز عبور"
              className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
            />

            <Input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="نام و نام خانوادگی"
              className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent"
              required
            />

            <Input
              type="tel"
              value={draftMobile}
              onChange={(e) => setDraftMobile(e.target.value)}
              placeholder="شماره موبایل"
              className="text-gray-800 w-full focus:outline-blue-200 focus:ring-0 focus:border-transparent text-right"
              required
            />

            <Button
              type="submit"
              text={saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
              disabled={!isValid}
              className="w-full bg-blue-300 text-white hover:bg-blue-400 disabled:opacity-40"
            />
          </form>
        </Modal>
      )}

      {showSaveConfirm && (
        <ConfirmModal
          message="آیا از ذخیره تغییرات مطمئن هستید؟"
          onConfirm={confirmSave}
          onClose={() => setShowSaveConfirm(false)}
        />
      )}

      {showCloseConfirm && (
        <ConfirmModal
          message="تغییرات ذخیره نشده است. آیا از بستن مطمئن هستید؟"
          onConfirm={() => {
            setShowCloseConfirm(false);
            setIsEditing(false);
          }}
          onClose={() => setShowCloseConfirm(false)}
        />
      )}
    </>
  );
}
