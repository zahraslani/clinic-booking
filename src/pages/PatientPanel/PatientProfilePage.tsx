import { useState } from "react";
import { Pencil, UserRound } from "lucide-react";
import AccountSettingsModal from "../../components/AccountSettingsModal";
import { toPersianDigits } from "../../utils/date";

export default function PatientProfilePage() {
  const [name, setName] = useState(
    () => localStorage.getItem("userName") || "",
  );
  const [mobile, setMobile] = useState(
    () => localStorage.getItem("userMobile") || "",
  );
  const [isEditing, setIsEditing] = useState(false);

  return (
    <>
      <section className="relative rounded-2xl bg-blue-50 p-6 sm:p-8 shadow-sm text-gray-800 space-y-6">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          aria-label="ویرایش اطلاعات"
          title="ویرایش اطلاعات"
          className="absolute top-5 left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow hover:bg-indigo-50 cursor-pointer"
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
        <AccountSettingsModal
          name={name}
          mobile={mobile}
          canEditName
          onUpdated={(user) => {
            setName(user.name);
            setMobile(user.mobile);
          }}
          onClose={() => setIsEditing(false)}
        />
      )}
    </>
  );
}
