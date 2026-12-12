import { useState } from "react";
import type { Appointment, Doctor } from "../types";
import Button from "../components/button";
import Input from "../components/input";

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

  const phoneValid = /^09\d{9}$/.test(phone);
  const nameValid = patientName.trim().length >= 3;

  function isTaken(t: string) {
    return appointments.some(
      (a) => a.doctorId === doctor.id && a.day === day && a.time === t,
    );
  }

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

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
          <h1 className="p-1 text-2xl opacity-60 tracking-wide">
            نوبت دهی {doctor.name}
          </h1>
        </div>
        <Button
          text="❌"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-red-200 rounded-50 px-4 py-2"
        />
        <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
          <h2 className="p-4 text-sm opacity-60 tracking-wide">روزها</h2>
          <div className="flex flex-wrap gap-2 justify-center">
            {doctor.schedule.map((s) => (
              <Button
                key={s.day}
                text={s.day}
                onClick={() => {
                  setDay(s.day);
                  setTime(null);
                }}
                className={
                  day === s.day ? "bg-blue-300 text-white" : "bg-blue-50"
                }
              />
            ))}
          </div>
        </div>

        {day && (
          <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
            <h2 className="p-4 text-sm opacity-60 tracking-wide">ساعت ها</h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {(doctor.schedule.find((s) => s.day === day)?.times ?? []).map(
                (x) => (
                  <Button
                    key={x}
                    text={x}
                    disabled={isTaken(x)}
                    onClick={() => setTime(x)}
                    className={`disabled:opacity-40 disabled:line-through ${
                      time === x ? "bg-blue-300 text-white" : "bg-blue-50"
                    }`}
                  />
                ),
              )}
            </div>
          </div>
        )}

        {day && time && (
          <div className="bg-blue-50 rounded-xl shadow p-4 mb-4 flex flex-col gap-2 max-w-sm">
            <h2 className="p-4 text-sm opacity-60 tracking-wide">
              اطلاعات شما
            </h2>
            <Input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="نام و نام خانوادگی"
            />
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="شماره تلفن"
            />
            {phone !== "" && !phoneValid && (
              <p className="text-red-500 text-sm">
                شماره تماس باید با 09 شروع شود و 11 رقم باشد.
              </p>
            )}
            <Button
              text="ثبت نوبت"
              onClick={handleSubmit}
              disabled={!nameValid || !phoneValid}
              className="w-80 disabled:opacity-40"
            />
          </div>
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
      </div>
    </div>
  );
}
