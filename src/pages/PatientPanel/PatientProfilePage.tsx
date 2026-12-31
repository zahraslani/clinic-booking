import { UserRound } from "lucide-react";

export default function PatientProfilePage() {
  const name = localStorage.getItem("userName") || "—";
  const mobile = localStorage.getItem("userMobile") || "—";

  return (
    <section className="rounded-2xl bg-blue-50 p-6 sm:p-8 shadow-sm text-gray-800 space-y-6">
      <div className="flex items-center gap-2">
        <UserRound className="h-5 w-5 text-indigo-600" />
        <h1 className="text-xl font-bold">اطلاعات من</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-white p-4">
          <span className="text-xs text-gray-500 block mb-1">نام</span>
          <span className="font-semibold">{name}</span>
        </div>

        <div className="rounded-xl bg-white p-4">
          <span className="text-xs text-gray-500 block mb-1">
            نام کاربری (شماره موبایل)
          </span>
          <span dir="ltr" className="font-semibold block text-right">
            {mobile}
          </span>
        </div>
      </div>
    </section>
  );
}
