import { useEffect, useState } from "react";
import { Calendar, Clock, Info, Pencil } from "lucide-react";
import { toast } from "sonner";
import type { Clinic, Doctor } from "../../types";
import { getMyProfile } from "../../api/doctor";
import { toPersianDigits } from "../../utils/date";
import DoctorEdit from "../../components/AdminPage/Doctor/Edit";
import { AccountSettingsForm } from "../../components/AccountSettingsModal";

type Props = {
  clinics: Clinic[];
  onUpdateDoctor: (updated: Doctor) => Promise<boolean>;
};

export default function DoctorProfilePage({ clinics, onUpdateDoctor }: Props) {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    getMyProfile()
      .then(setDoctor)
      .catch((err) => {
        console.error(err);
        toast.error("خطا در دریافت اطلاعات.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl bg-blue-50 p-8 text-center text-gray-700 shadow-sm">
        در حال دریافت...
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="rounded-2xl bg-blue-50 p-8 text-center text-gray-700 shadow-sm">
        اطلاعات پزشک پیدا نشد.
      </div>
    );
  }

  const clinicName = clinics.find((c) => c.id === doctor.clinicId)?.name ?? "—";
  const activeDays = doctor.schedule.filter((item) => item.times.length > 0);
  const mobile = doctor.mobile ?? localStorage.getItem("userMobile") ?? "";

  async function reloadProfile() {
    try {
      setDoctor(await getMyProfile());
    } catch (err) {
      console.error(err);
    }
  }

  async function handleSave(updated: Doctor) {
    const ok = await onUpdateDoctor(updated);
    if (!ok) {
      toast.error("خطا در ذخیره اطلاعات.");
      return;
    }

    await reloadProfile();
    toast.success("اطلاعات با موفقیت ذخیره شد.");
    setIsEditing(false);
  }

  return (
    <>
      <section className="relative rounded-2xl bg-blue-50 p-6 sm:p-8 shadow-sm text-gray-800 space-y-6">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          title="ویرایش اطلاعات"
          aria-label="ویرایش اطلاعات"
          className="absolute top-5 left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow hover:bg-indigo-50 cursor-pointer"
        >
          <Pencil className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 font-bold text-gray-800 p-4 text-sm opacity-60 tracking-wide">
          <Info className="h-4 w-4 text-indigo-600" />
          <span>اطلاعات من</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white p-4">
            <span className="text-xs text-gray-500 block mb-1">
              کد نظام / شناسه
            </span>
            <span className="font-semibold">
              {doctor.code ? toPersianDigits(doctor.code) : "—"}
            </span>
          </div>

          <div className="rounded-xl bg-white p-4">
            <span className="text-xs text-gray-500 block mb-1">نام</span>
            <span className="font-semibold">{doctor.name}</span>
          </div>

          <div className="rounded-xl bg-white p-4">
            <span className="text-xs text-gray-500 block mb-1">تخصص</span>
            <span className="font-semibold">{doctor.specialty || "—"}</span>
          </div>

          <div className="rounded-xl bg-white p-4">
            <span className="text-xs text-gray-500 block mb-1">کلینیک</span>
            <span className="font-semibold">{clinicName}</span>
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

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2 font-bold text-gray-800 p-4 text-sm opacity-60 tracking-wide">
            <Calendar className="h-4 w-4 text-indigo-600" />
            <span>روزها و ساعت‌های حضور</span>
          </div>

          {activeDays.length === 0 ? (
            <div className="rounded-xl bg-white p-4 text-sm text-gray-500">
              برنامه زمانی ثبت نشده است.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeDays.map((item) => {
                const sorted = [...item.times].sort();
                return (
                  <div
                    key={item.day}
                    className="rounded-xl bg-white p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-800">
                        {item.day}
                      </span>
                      <span
                        dir="rtl"
                        className="inline-flex items-center gap-1 text-xs text-gray-500"
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {toPersianDigits(sorted[0])} تا{" "}
                        {toPersianDigits(sorted[sorted.length - 1])}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {sorted.map((time) => (
                        <span
                          key={time}
                          className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-800"
                        >
                          {toPersianDigits(time)}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {isEditing && (
        <DoctorEdit
          doctor={doctor}
          clinics={clinics}
          canEditSchedule={false}
          disabledFields={["code", "specialty", "clinicId"]}
          extra={
            <AccountSettingsForm
              name={doctor.name}
              mobile={mobile}
              onUpdated={reloadProfile}
            />
          }
          onSubmit={handleSave}
          onClose={() => setIsEditing(false)}
        />
      )}
    </>
  );
}
