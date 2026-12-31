export type Clinic = {
  id: number;
  name: string;
  address: string;
};

export type Doctor = {
  id: number;
  clinicId: number;
  code: string;
  name: string;
  specialty: string;
  schedule: DaySchedule[];
  mobile?: string;
  password?: string;
};

export type DaySchedule = {
  day: string;
  times: string[];
};

export type Appointment = {
  id: number;
  doctorId: number;
  day: string;
  time: string;
  patientName: string;
  phone: string;
  slotId?: number;
};

export type PatientProfile = {
  id: number;
  name: string;
  mobile: string;
  username?: string;
  nationalCode?: string;
  email?: string;
};