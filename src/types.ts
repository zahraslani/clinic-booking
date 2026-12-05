export type Clinic = {
  id: number;
  name: string;
  address: string;
};

export type Doctor = {
    id: number;
    clinicId: number;
    name: string;
    specialty: string;
    days: string[];
    times: string[];
};

export type Appointment = {
    id: number;
    doctorId: number;
    day: string;
    time: string;
    patientName: string;
    phone: string;
};