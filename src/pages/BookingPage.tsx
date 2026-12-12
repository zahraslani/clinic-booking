import { useState } from "react";
import type { Appointment, Clinic, Doctor } from "../types";
import Button from "../components/button";
import Input from "../components/input";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => void;
};

export default function BookingPage({
  clinics,
  doctors,
  appointments,
  onAddAppointment,
}: Props) {
  const [clinicId, setClinicId] = useState<number | null>(null);
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [AddAppointmentId, setAddAppointmentId] = useState<Appointment | null>(
    null,
  );

  const clinicDoctors = doctors.filter((d) => d.clinicId === clinicId);
  const doctor = doctors.find((d) => d.id === doctorId);

  const phoneValid = /^09\d{9}$/.test(phone);
  const nameValid = patientName.trim().length >= 3;

  function isTaken(t: string) {
    return appointments.some(
      (a) => a.doctorId === doctorId && a.day === day && a.time === t,
    );
  }

  function handleSubmit() {
    if (!doctor || !day || !time) return;
    const newAppointment: Appointment = {
      id: Date.now(),
      doctorId: doctor.id,
      day,
      time,
      patientName,
      phone,
    };
    setAddAppointmentId(newAppointment);
  }

  return (
    <>
      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h1 className="p-1 pb-1 text-2xl opacity-60 tracking-wide">نوبت دهی</h1>
      </div>
      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <h2 className="p-4 pb-4 text-s opacity-60 tracking-wide">مطب ها</h2>
        <div className="flex flex-wrap gap-2 text-aline-center justify-center">
          {clinics.map((c) => (
            <Button
              text={c.name}
              key={c.id}
              onClick={() => {
                setClinicId(c.id);
                setDoctorId(null);
                setDay(null);
                setTime(null);
              }}
              className={`${clinicId === c.id ? "bg-blue-300 text-white" : "bg-blue-50"}`}
            ></Button>
          ))}
        </div>
      </div>
      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4 ">
        <h2 className="p-4 pb-4 text-s opacity-60 tracking-wide">پزشکان</h2>
        <div className="flex flex-wrap gap-2 text-aline-center justify-center ">
          {clinicDoctors.map((d) => (
            <Button
              text={d.name}
              key={d.id}
              onClick={() => {
                setDoctorId(d.id);
                setDay(null);
                setTime(null);
              }}
              className={`${doctorId === d.id ? "bg-blue-300 text-white" : "bg-blue-50"}`}
            ></Button>
          ))}
        </div>
      </div>
      {doctor && (
        <div className="bg-blue-50  rounded-xl shadow p-4 mb-4 ">
          <h2 className="p-4 pb-4 text-s opacity-60 tracking-wide">روزها</h2>
          <div className="flex flex-wrap gap-2 text-aline-center justify-center">
            {doctor.schedule.map((s) => (
              <Button
                text={s.day}
                key={s.day}
                onClick={() => {
                  setDay(s.day);
                  setTime(null);
                }}
                className={`${day === s.day ? "bg-blue-300 text-white" : "bg-blue-50"}`}
              ></Button>
            ))}
          </div>
        </div>
      )}
      {doctor && day && (
        <div className="bg-blue-50  rounded-xl shadow p-4 mb-4">
          <h2 className="p-4 pb-4 text-s opacity-60 tracking-wide">ساعت ها</h2>
          <div className="flex flex-wrap gap-2 text-aline-center justify-center">
            {(doctor.schedule.find((s) => s.day === day)?.times ?? []).map(
              (x) => (
                <Button
                  text={x}
                  key={x}
                  disabled={isTaken(x)}
                  onClick={() => {
                    setTime(x);
                  }}
                  className={` disabled:opacity-300 disabled:border-gray-200 disabled:line-through ${time === x ? "bg-blue-300 text-white" : "bg-blue-50"}`}
                ></Button>
              ),
            )}
          </div>
        </div>
      )}
      {doctor && day && time && (
        <div className="bg-blue-50 rounded-xl shadow p-4 mb-4 flex flex-col gap-2 max-w-sm ">
          <h2 className="p-4 pb-4 text-s opacity-60 tracking-wide">
            اطلاعات شما
          </h2>
          <Input
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="نام ونام خانوادگی"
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
            text=" ثبت نوبت"
            onClick={handleSubmit}
            disabled={!nameValid || !phoneValid}
            className="btn-outline btn-info w-80 disabled:opacity-40"
          ></Button>
        </div>
      )}
      <ul className="list bg-blue-50 rounded-box shadow-md">
        <li className="p-4 pb-2 text-s opacity-60 tracking-wide">
          نوبت های ثبت شده
        </li>
        {appointments.map((a) => (
          <li key={a.id} className="list-row">
            {a.patientName} - {a.day} - {a.time}
          </li>
        ))}
      </ul>
      {AddAppointmentId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white roundedxl p-6">
            <p>آیا از اضافه کردن نوبت مطمئن هستید؟</p>
            <div className="flex gap-2 mt-4">
              <Button
                text="تایید"
                onClick={() => {
                  onAddAppointment(AddAppointmentId);
                  setAddAppointmentId(null);
                  setPatientName("");
                  setPhone("");
                  setDay(null);
                  setTime(null);
                }}
                className="bg-red-500 text-white rounded-lg px-4 py-2"
              ></Button>
              <Button
                text="لغو"
                onClick={() => {
                  setAddAppointmentId(null);
                }}
                className="bg-gray-200 rounded-lg px-4 py-2"
              ></Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
