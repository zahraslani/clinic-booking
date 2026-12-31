import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Appointment, Clinic, Doctor } from "../types";
import type { Session } from "../api/auth";
import { getErrorMessage } from "../api/errors";
import {
  getClinics,
  createClinic,
  updateClinic as updateClinicApi,
  setClinicActive,
} from "../api/clinic";
import {
  getDoctors,
  createDoctor,
  updateDoctor as updateDoctorApi,
  setDoctorActive,
} from "../api/doctor";
import {
  createAppointment,
  getAppointments,
  cancelAppointment as cancelAppointmentApi,
} from "../api/appointment";

export function useAppData(session: Session) {
  const isLoggedIn = Boolean(session.token && session.role);

  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    getClinics()
      .then(setClinics)
      .catch((err) => console.error("خطا در کلینیک‌ها:", err));
  }, []);

  useEffect(() => {
    getDoctors()
      .then(setDoctors)
      .catch((err) => console.error("خطا در دکترها:", err));
  }, [session.role]);

  useEffect(() => {
    if (!isLoggedIn) {
      setAppointments([]);
      return;
    }

    getAppointments()
      .then(setAppointments)
      .catch((err) => console.error("خطا در نوبت‌ها:", err));
  }, [isLoggedIn]);

  async function addClinic(newClinic: Clinic): Promise<boolean> {
    try {
      const created = await createClinic(newClinic);
      setClinics((prev) => [...prev, created]);
      return true;
    } catch (err) {
      console.error("خطا در ساخت کلینیک:", err);
      return false;
    }
  }

  async function updateClinic(updated: Clinic): Promise<boolean> {
    try {
      await updateClinicApi(updated.id, {
        name: updated.name,
        address: updated.address,
      });
      setClinics((prev) =>
        prev.map((c) => (c.id === updated.id ? { ...c, ...updated } : c)),
      );
      return true;
    } catch (err) {
      console.error("خطا در ویرایش کلینیک:", err);
      return false;
    }
  }

  async function deleteClinic(id: number): Promise<boolean> {
    try {
      await setClinicActive(id, false);
      setClinics((prev) => prev.filter((c) => c.id !== id));
      return true;
    } catch (err) {
      console.error("خطا در غیرفعال کردن کلینیک:", err);
      toast.error(getErrorMessage(err, "خطا در غیرفعال کردن کلینیک"));
      return false;
    }
  }

  async function addDoctor(newDoctor: Doctor): Promise<boolean> {
    try {
      await createDoctor(newDoctor);
      setDoctors(await getDoctors());
      return true;
    } catch (err) {
      console.error("خطا در ساخت پزشک:", err);
      return false;
    }
  }

  async function updateDoctor(updated: Doctor): Promise<boolean> {
    try {
      await updateDoctorApi(updated.id, updated);
      setDoctors(await getDoctors());
      return true;
    } catch (err) {
      console.error("خطا در ویرایش پزشک:", err);
      return false;
    }
  }

  async function deleteDoctor(id: number): Promise<boolean> {
    try {
      await setDoctorActive(id, false);
      setDoctors((prev) => prev.filter((d) => d.id !== id));
      return true;
    } catch (err) {
      console.error("خطا در غیرفعال کردن پزشک:", err);
      toast.error(getErrorMessage(err, "خطا در غیرفعال کردن پزشک"));
      return false;
    }
  }

  async function bookAppointment(newAppointment: Appointment): Promise<boolean> {
    try {
      await createAppointment(newAppointment);
      setAppointments(await getAppointments());
      return true;
    } catch (err) {
      console.error("خطا در ایجاد نوبت:", err);
      toast.error(getErrorMessage(err, "خطا در ایجاد نوبت"));
      return false;
    }
  }

  async function cancelAppointment(id: number): Promise<boolean> {
    try {
      await cancelAppointmentApi(id);
      setAppointments(await getAppointments());
      return true;
    } catch (err) {
      console.error("خطا در لغو نوبت:", err);
      toast.error(getErrorMessage(err, "خطا در لغو نوبت"));
      return false;
    }
  }

  return {
    clinics,
    doctors,
    appointments,
    addClinic,
    updateClinic,
    deleteClinic,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    bookAppointment,
    cancelAppointment,
  };
}