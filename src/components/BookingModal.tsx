import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import type { Appointment, Doctor } from "../types";
import Button from "../components/button";
import DaySelector from "../components/DaySelector";
import TimeSelector from "../components/TimeSelector";
import PatientForm from "../components/PatientForm";

type Props = {
  doctor: Doctor;
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => void;
  onClose: () => void;
};

export default function BookingModal({
  doctor,
  appointments,
  onAddAppointment,
  onClose,
}: Props) {
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [pendingAppointment, setPendingAppointment] =
    useState<Appointment | null>(null);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const isDirty = Boolean(day || time || patientName.trim() || phone.trim());

  function isTaken(t: string) {
    return appointments.some(
      (a) => a.doctorId === doctor.id && a.day === day && a.time === t,
    );
  }

  const availableTimes =
    doctor.schedule.find((s) => s.day === day)?.times ?? [];

  function handleSubmit() {
    if (!day || !time) return;
    setPendingAppointment({
      id: Date.now(),
      doctorId: doctor.id,
      day,
      time,
      patientName,
      phone,
    });
  }

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;

    if (isDirty) {
      setShowCloseConfirm(true);
    } else {
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div
        className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex justify-end mb-4">
          <Button
            onClick={() => {
              if (isDirty) setShowCloseConfirm(true);
              else onClose();
            }}
            className="w-8 h-8 rounded-full bg-red-200 flex items-center justify-center p-0 hover:bg-red-300 transition"
          >
            <X color="darkred" />
          </Button>
        </div>

        <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
          <h1 className="p-1 text-2xl opacity-60 tracking-wide">
            نوبت دهی {doctor.name}
          </h1>
        </div>

        <DaySelector
          days={doctor.schedule.map((s) => s.day)}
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

        {pendingAppointment !== null && (
          <div className="z-50 fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white rounded-xl p-6">
              <p>آیا از ثبت این نوبت مطمئن هستید؟</p>
              <div className="flex gap-2 mt-4">
                <Button
                  text="تایید"
                  onClick={() => {
                    onAddAppointment(pendingAppointment);
                    setPendingAppointment(null);
                    setPatientName("");
                    setPhone("");
                    setDay(null);
                    setTime(null);
                    onClose();
                    toast.success(".نوبت با موفقیت ثبت شد", {
                      duration: 3000,
                    });
                  }}
                  className="bg-red-500 text-white rounded-lg px-4 py-2"
                />
                <Button
                  text="لغو"
                  onClick={() => setPendingAppointment(null)}
                  className="bg-gray-200 rounded-lg px-4 py-2"
                />
              </div>
            </div>
          </div>
        )}

        {showCloseConfirm && (
          <div
            className="z-50 fixed inset-0 bg-black/40 flex items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowCloseConfirm(false);
            }}
          >
            <div
              className="bg-white rounded-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <p>
                اطلاعات وارد شده ذخیره نشده است.<br></br> آیا از بستن مطمئن
                هستید؟
              </p>
              <div className="flex gap-2 mt-4 justify-end">
                <Button
                  text="بستن بدون ذخیره"
                  onClick={() => {
                    setShowCloseConfirm(false);
                    onClose();
                  }}
                  className="bg-red-500 text-white rounded-lg px-4 py-2"
                />
                <Button
                  text="انصراف"
                  onClick={() => setShowCloseConfirm(false)}
                  className="bg-gray-200 rounded-lg px-4 py-2"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
