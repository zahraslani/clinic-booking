import { useState } from "react";
import type { Appointment, Clinic, Doctor } from "../types";

type Props = {
    clinics: Clinic[];
    doctors: Doctor[];
    appointments: Appointment[];
    onAddAppointment: (appointment: Appointment) => void;
};

export default function BookingPage({clinics, doctors, appointments, onAddAppointment}: Props){
    const [clinicId, setClinicId] = useState<number | null>(null);
    const [doctorId, setDoctorId] = useState<number | null>(null);
    const [day, setDay] = useState<string | null>(null);
    const [time, setTime] = useState<string | null>(null);
    const [patientName, setPatientName] = useState("");
    const [phone, setPhone] = useState("");

    const clinicDoctors = doctors.filter(d => d.clinicId === clinicId);
    const doctor = doctors.find(d => d.id === doctorId);

    const phoneValid = /^09\d{9}$/.test(phone);
    const nameValid = patientName.trim().length >= 3;

    function isTaken(t: string){
        return appointments.some(a => a.doctorId === doctorId && a.day === day && a.time === t);
    }

    function handleSubmit(){
        if(!doctor || !day || !time) return;
        onAddAppointment({
            id: Date.now(),
            doctorId: doctor.id,
            day,
            time,
            patientName,
            phone,
        });
        setPatientName("");
        setPhone("");
        setDay(null);
        setTime(null);
    }
    
    return(
        <>
            <h1 className="text-2xl mb-4">نوبت دهی</h1>
            <div className="bg-blue-50  rounded-xl shadow p-4 mb-4">
                <h2 className="mb-2">مطب ها</h2>
                <div className="flex flex-wrap gap-2">
                    {clinics.map(c => (
                        <button 
                        key={c.id} 
                        onClick={() => {
                            setClinicId(c.id);
                            setDoctorId(null);
                            setDay(null);
                            setTime(null);
                        }}
                        className={`border rounded px-3 py-2 ${clinicId === c.id ? "bg-blue-500 text-white" : ""}`}>
                            {c.name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="bg-blue-50  rounded-xl shadow p-4 mb-4 ">
                <h2 className="mb-2">پزشکان</h2>
                <div className="flex flex-wrap gap-2 ">
                    {clinicDoctors.map(d => (
                        <button 
                        key={d.id} 
                        onClick={() => {
                            setDoctorId(d.id); 
                            setDay(null); 
                            setTime(null);
                        }} 
                        className={`border rounded px-3 py-2 ${doctorId === d.id ? "bg-blue-500 text-white" : ""}`}>
                            {d.name}
                        </button>
                    ))}
                </div>
            </div>
            {doctor && (
                <div className="bg-blue-50  rounded-xl shadow p-4 mb-4 ">
                    <h2 className="mb-2">روزها</h2>
                    <div className="flex flex-wrap gap-2">
                        {doctor.schedule.map(s => (
                            <button 
                            key={s.day} 
                            onClick={() => {
                                setDay(s.day); 
                                setTime(null);
                            }} 
                            className={`border rounded px-3 py-1 ${day === s.day ? "bg-blue-500 text-white":""}`}>
                                {s.day}
                            </button>
                        ))}
                    </div>
                </div>  
            )}
            {doctor && day && (
                <div className="bg-blue-50  rounded-xl shadow p-4 mb-4">
                    <h2 className="mb-2">ساعت ها</h2>
                    <div className="flex flex-wrap gap-2">
                        {(doctor.schedule.find(s => s.day === day)?.times ?? []).map(x => (
                            <button 
                            key={x} 
                            disabled={isTaken(x)} 
                            onClick={() => {setTime(x);}} 
                            className={`border rounded px-3 py-1 disabled:opacity-30 disabled:line-through ${time === x ? "bg-blue-500 text-white":""}`}>
                                {x}
                            </button>
                        ))}
                    </div>
                </div>  
            )}
            {doctor && day && time && (
                <div className="bg-blue-50  rounded-xl shadow p-4 mb-4 flex flex-col gap-2 max-w-sm">
                    <h2>اطلاعات شما</h2>
                    <input 
                    value={patientName} 
                    onChange={e => setPatientName(e.target.value)} 
                    placeholder="نام ونام خانوادگی" 
                    className="border rounded p-2"
                    />
                    <input 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    placeholder="شماره تلفن" 
                    className="border rounded p-2" 
                    />
                    {phone !== "" && !phoneValid && (
                        <p className="text-red-600 text-sm">
                            شماره تماس باید با 09 شروع شود و 11 رقم باشد.
                        </p>
                    )}
                    <button 
                    onClick={handleSubmit} 
                    disabled={!nameValid || !phoneValid} 
                    className="bg-blue-500 text-white rounded px-3 py-2 disabled:opacity-40">
                         ثبت نوبت
                    </button>
                </div>  
            )}
            <div className="bg-white rounded-xl shadow p-4 mb-4">
                <h2 className="mb-2"> نوبت های ثبت شده</h2>
                <ul>
                    {appointments.map(a => (
                        <li key={a.id} className="border rounded p-2 mb-2">
                            {a.patientName} - {a.day} - {a.time}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
};
