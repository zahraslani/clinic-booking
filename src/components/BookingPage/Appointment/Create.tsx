import { useState, useEffect } from "react";
import { toast } from "sonner";
import type { Appointment, Doctor } from "../../../types";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";
import DaySelector from "./DaySelector";
import TimeSelector from "./TimeSelector";
import PatientForm from "./PatientForm";
import { getAvailableSlots, type Slot } from "../../../api/doctor";
import { dateToPersianDay, toJalali } from "../../../utils/date";

type Props = {
  doctor: Doctor;
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => Promise<boolean>;
  onClose: () => void;
  initialDraft?: Appointment | null;
};

export default function BookingModal({
  doctor,
  appointments,
  onAddAppointment,
  onClose,
  initialDraft,
}: Props) {
  const [day, setDay] = useState<string | null>(initialDraft?.day ?? null);
  const [time, setTime] = useState<string | null>(initialDraft?.time ?? null);
  const [patientName, setPatientName] = useState(
    initialDraft?.patientName ?? "",
  );
  const [phone, setPhone] = useState(initialDraft?.phone ?? "");
  const [pendingAppointment, setPendingAppointment] =
    useState<Appointment | null>(null);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);

  useEffect(() => {
    getAvailableSlots(doctor.id)
      .then(setSlots)
      .catch((err) => {
        console.error(err);
        toast.error("خطا در دریافت زمان‌ها");
      })
      .finally(() => setLoadingSlots(false));
  }, [doctor.id]);

  const days = [...new Set(slots.map((s) => s.slot_date))]
    .sort()
    .map((date) => ({
      value: date,
      label: `${dateToPersianDay(date)} ${toJalali(date)}`,
    }));

  const isDirty = Boolean(day || time || patientName.trim() || phone.trim());

  function isTaken(t: string) {
    return appointments.some(
      (a) => a.doctorId === doctor.id && a.day === day && a.time === t,
    );
  }

  const availableTimes = slots
    .filter((s) => s.slot_date === day)
    .map((s) => s.start_time.slice(0, 5));

  function handleSubmit() {
    if (!day || !time) return;
    const slot = slots.find(
      (s) => s.slot_date === day && s.start_time.slice(0, 5) === time,
    );
    if (!slot) return;
    setPendingAppointment({
      id: Date.now(),
      doctorId: doctor.id,
      slotId: slot.id,
      day,
      time,
      patientName,
      phone,
    });
  }

  function requestClose() {
    if (isDirty) setShowCloseConfirm(true);
    else onClose();
  }

  return (
    <>
      <Modal title={`نوبت دهی دکتر ${doctor.name}`} onClose={requestClose}>
        {loadingSlots && (
          <p className="text-sm text-gray-600">در حال دریافت زمان‌ها...</p>
        )}
        {!loadingSlots && days.length === 0 && (
          <p className="text-sm text-gray-600">زمان خالی وجود ندارد.</p>
        )}
        <DaySelector
          days={days}
          selectedDay={day}
          onSelectDay={(d) => {
            setDay(d);
            setTime(null);
          }}
        />

        {day && (
          <TimeSelector
            times={availableTimes}
            selectedTime={time}
            isTaken={isTaken}
            onSelectTime={setTime}
          />
        )}

        {day && time && (
          <PatientForm
            patientName={patientName}
            phone={phone}
            onChangeName={setPatientName}
            onChangePhone={setPhone}
            onSubmit={handleSubmit}
          />
        )}
      </Modal>

      {pendingAppointment !== null && (
        <ConfirmModal
          message="آیا از ثبت این نوبت مطمئن هستید؟"
          onConfirm={async () => {
            const ok = await onAddAppointment(pendingAppointment);
            setPendingAppointment(null);
            if (ok) {
              onClose();
              toast.success("نوبت با موفقیت ثبت شد.", { duration: 3000 });
            }
          }}
          onClose={() => setPendingAppointment(null)}
        />
      )}

      {showCloseConfirm && (
        <ConfirmModal
          message="اطلاعات وارد شده ذخیره نشده است. آیا از بستن مطمئن هستید؟"
          onConfirm={() => {
            setShowCloseConfirm(false);
            onClose();
          }}
          onClose={() => setShowCloseConfirm(false)}
        />
      )}
    </>
  );
}
