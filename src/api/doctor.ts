import api from "./client";
import type { DaySchedule, Doctor } from "../types";

const dayMap: Record<string, number> = {
  "شنبه": 6,
  "یکشنبه": 0,
  "دوشنبه": 1,
  "سه‌شنبه": 2,
  "چهارشنبه": 3,
  "پنجشنبه": 4,
  "جمعه": 5,
};

export const reverseDayMap: Record<number, string> = {
  6: "شنبه",
  0: "یکشنبه",
  1: "دوشنبه",
  2: "سه‌شنبه",
  3: "چهارشنبه",
  4: "پنجشنبه",
  5: "جمعه",
};

function generateTimes(start: string, end: string): string[] {
  const times: string[] = [];
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  let current = sh * 60 + sm;
  const endMinutes = eh * 60 + em;

  while (current < endMinutes) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    times.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    current += 30;
  }
  return times;
}

function extractRange(times: string[]): { start: string; end: string } {
  const sorted = [...times].sort();
  const start = sorted[0];
  const [eh, em] = sorted[sorted.length - 1].split(":").map(Number);
  const endMinutes = eh * 60 + em + 30;
  const endH = Math.floor(endMinutes / 60);
  const endM = endMinutes % 60;
  const end = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;
  return { start, end };
}

export type Slot = {
  id: number;
  slot_date: string;
  start_time: string;
  end_time: string;
  status: string;
};

export type WorkingHour = {
  id: number;
  clinic_id: number;
  clinic_name: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
};

export function mapWorkingHoursToSchedule(
  workingHours: WorkingHour[] = [],
): DaySchedule[] {
  return workingHours.map((w) => ({
    day: reverseDayMap[w.day_of_week] ?? String(w.day_of_week),
    times: generateTimes(w.start_time, w.end_time),
  }));
}

function mapDoctor(d: any, workingHours: WorkingHour[] = []): Doctor {
  return {
    id: d.id,
    clinicId: d.clinic_id,
    code: d.medical_license_number,
    name: d.name,
    specialty: d.specialty,
    mobile: d.mobile,
    schedule: mapWorkingHoursToSchedule(workingHours),
  };
}

export const getMyWorkingHours = async (): Promise<WorkingHour[]> => {
  const res = await api.get("/doctor/working-hours");
  return res.data.data;
};

export const getDoctors = async (): Promise<Doctor[]> => {
  const res = await api.get("/doctors");
  const doctors = res.data.data;
  const role = localStorage.getItem("role");

  if (role === "doctor") {
    let myHours: WorkingHour[] = [];
    try {
      myHours = await getMyWorkingHours();
    } catch {
      myHours = [];
    }

    return doctors.map((d: any) => {
      const mine = myHours.filter((w) => w.clinic_id === d.clinic_id);
      return mapDoctor(d, mine);
    });
  }

  if (role !== "admin") {
    return doctors.map((d: any) => mapDoctor(d));
  }

  return Promise.all(
    doctors.map(async (d: any) => {
      try {
        const whRes = await api.get(`/doctors/${d.id}/working-hours`);
        return mapDoctor(d, whRes.data.data ?? []);
      } catch {
        return mapDoctor(d);
      }
    }),
  );
};

export const getDoctor = async (id: number) => {
  const res = await api.get(`/doctors/${id}`);
  return res.data.data;
};

function localDateStr(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

async function generateSlotsForNextDays(doctorId: number, days = 7) {
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dateStr = localDateStr(d);
    try {
      await api.post(`/doctors/${doctorId}/slots/generate`, { date: dateStr });
    } catch (err) {
      console.error(`خطا در ساخت اسلات برای ${dateStr}:`, err);
    }
  }
}

async function createWorkingHours(
  doctorId: number,
  schedule: DaySchedule[] | undefined,
) {
  if (!schedule?.length) return;

  for (const day of schedule) {
    if (day.times.length === 0) continue;
    const { start, end } = extractRange(day.times);
    await api.post(`/doctors/${doctorId}/working-hours`, {
      day_of_week: dayMap[day.day] ?? Number(day.day),
      start_time: start,
      end_time: end,
      slot_duration_minutes: 30,
    });
  }
}

export const createDoctor = async (data: Doctor) => {
  const mobile = data.mobile?.trim();
  const password = data.password?.trim();
  if (!mobile || !password) {
    throw new Error("نام کاربری و رمز عبور پزشک الزامی است.");
  }

  const res = await api.post("/doctors", {
    name: data.name,
    mobile,
    password,
    clinic_id: data.clinicId,
    specialty: data.specialty,
    medical_license_number: data.code,
    biography: data.specialty,
    work_experience: "ثبت نشده",
  });

  const created = res.data.data;

  await createWorkingHours(created.id, data.schedule);
  await generateSlotsForNextDays(created.id, 7);

  return created;
};

async function syncWorkingHours(
  doctorId: number,
  schedule: DaySchedule[] | undefined,
) {
  const whRes = await api.get(`/doctors/${doctorId}/working-hours`);
  const oldHours = whRes.data.data ?? [];
  for (const wh of oldHours) {
    await api.delete(`/working-hours/${wh.id}`);
  }

  await createWorkingHours(doctorId, schedule);
}

export const updateDoctor = async (id: number, data: Doctor) => {
  const role = localStorage.getItem("role");

  const profilePayload = {
    name: data.name,
    specialty: data.specialty,
    medical_license_number: data.code,
    clinic_id: data.clinicId,
  };

  if (role === "doctor") {
    try {
      const res = await api.put("/doctor/profile", profilePayload);
      return res.data.data ?? profilePayload;
    } catch {
      const res = await api.put(`/doctors/${id}`, profilePayload);
      return res.data.data ?? profilePayload;
    }
  }

  const res = await api.put(`/doctors/${id}`, profilePayload);

  await syncWorkingHours(id, data.schedule);
  await generateSlotsForNextDays(id, 7);

  return res.data.data ?? profilePayload;
};

export const setDoctorActive = async (id: number, isActive: boolean) => {
  const res = await api.patch(`/doctors/${id}/status`, {
    is_active: isActive,
  });
  return res.data.data;
};

export const getAvailableSlots = async (doctorId: number): Promise<Slot[]> => {
  const res = await api.get(`/doctors/${doctorId}/available-slots`);
  return res.data.data.slots;
};