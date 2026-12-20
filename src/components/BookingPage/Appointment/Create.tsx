import { useState } from "react";
import { toast } from "sonner";
import type { Appointment, Doctor } from "../../../types";
import Modal from "../../Modal/Modal";
import ConfirmModal from "../../Modal/ConfirmModal";
import DaySelector from "./DaySelector";
import TimeSelector from "./TimeSelector";
import PatientForm from "./PatientForm";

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

  function requestClose() {
    if (isDirty) setShowCloseConfirm(true);
    else onClose();
  }

  return (
    <>
      <Modal title={`نوبت دهی دکتر ${doctor.name}`} onClose={requestClose}>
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
      </Modal>

      {pendingAppointment !== null && (
        <ConfirmModal
          message="آیا از ثبت این نوبت مطمئن هستید؟"
          onConfirm={() => {
            onAddAppointment(pendingAppointment);
            setPendingAppointment(null);
            onClose();
            toast.success("نوبت با موفقیت ثبت شد.", { duration: 3000 });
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
