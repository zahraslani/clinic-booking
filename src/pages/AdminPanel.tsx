import { useState } from "react";
import type { Clinic, Doctor, DaySchedule, Appointment } from "../types";
import Button from "../components/button"

const allDays = ["شنبه", "یکشنبه", "دوشنبه", "سه شنبه", "چهارشنبه", "پنجشنبه"]
const allTimes = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00","16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"]

type Props = {
    clinics: Clinic[];
    doctors: Doctor[];
    appointments: Appointment[];
    onCancel: (id: number) => void;
    onAddDoctor: (doctor: Doctor) => void;
};

export default function AdminPanel({clinics, doctors, appointments, onCancel, onAddDoctor}: Props){

    const [filterDoctorId, setFilterDoctorId] = useState<number | null>(null);

    const [name, setName] = useState ("");
    const [specialty, setSpecialty] = useState("");
    const [clinicId, setClinicId] = useState(clinics[0].id);
    const [schedule, setSchedule] = useState<DaySchedule[]>([]);
    
    const visible = filterDoctorId === null
    ? appointments
    :appointments.filter(a => a.doctorId === filterDoctorId);

    function toggleDay(day: string) {
        setSchedule(prev =>
            prev.some(s => s.day === day)
            ? prev.filter(s => s.day !== day)     
            : [...prev, { day, times: [] }] 
        );
    }

    function toggleTime(day: string, time: string) {
        setSchedule(prev =>
            prev.map(s => s.day === day ? 
                { ...s, times: s.times.includes(time)
                ? s.times.filter(t => t !== time)
                : [...s.times, time].sort(),
                }: s
            )
        );
    }

    function handelAddDoctor(){
        onAddDoctor({
            id: Date.now(),
            clinicId,
            name,
            specialty,
            schedule: schedule.map(s => ({ ...s, times: [...s.times] })),
        });
        setName("");
        setSpecialty("");
        setSchedule([]);
    }

    function handelCancel(id: number){
        if (window.confirm("آیا از لغو این نوبت مطمئن هستید؟")){
            onCancel(id);
        }

    }
    return(
        <>
            <div className="bg-blue-50 rounded-xl shadow p-4">
                <h2 className="mb-3">نوبت های ثبت شده</h2>
                <select 
                    className="border rounded px-2 py-1 mb-3" 
                    value={filterDoctorId ?? ""} 
                    onChange={e => 
                    setFilterDoctorId(e.target.value === "" ? null : Number(e.target.value))
                    }
                >
                    <option value= "">همه ی پزشکان</option>
                    {doctors.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                </select>
                {visible.length === 0 &&(
                    <p className="text-gray-500">نوبتی ثبت نشده است.</p>
                )}
                {visible.map(a => (
                    <div key={a.id} className="border rounded p-2 mb-2 flex justify-between">
                        <span>
                            {a.patientName} - {doctors.find(d => d.id === a.doctorId)?.name} - {a.day} - {a.time}
                        </span>
                        <Button text="لغو" onClick={() => handelCancel(a.id)} 
                            className="hover:bg-red-500 hover:text-white hover:transition bg-red-200"></Button>
                    </div>
                ))}
            </div>   
            <div className="bg-blue-50 rounded-xl shadow p-4 mt-4">
                <h2 className="mb-3">افزودن پزشک</h2>
                <input className="border rounded p-2 block mb-2 w-full" 
                placeholder="نام پزشک" 
                value={name} 
                onChange={ e=> setName(e.target.value)} 
                />
                <input className="border rounded p-2 block mb-2 w-full" 
                placeholder="تخصص" 
                value={specialty} 
                onChange={ e=> setSpecialty(e.target.value)} 
                />
                <select 
                className="border rounded p-2 block mb-2 w-full" 
                value={clinicId} 
                onChange={ e=> setClinicId(Number(e.target.value))}
                >
                    {clinics.map(c => 
                    <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <p className="mb-1">روزها و ساعت‌ها:</p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                    {allDays.map(d => (
                        <label key={d} className="flex items-center gap-2 border rounded px-2 py-1">
                            <input 
                            type="checkbox" 
                            checked={schedule.some(s => s.day === d)} 
                            onChange={() => toggleDay(d)}
                            />
                            {d}
                        </label>
                    ))}
                </div>
                {schedule.map(s => (
                    <div key={s.day} className="border rounded p-3 mb-3 bg-blue-50">
                        <p className="mb-2 font-medium">{s.day} — ساعت‌ها:</p>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {allTimes.map(t => (
                                <label key={t} className="flex items-center gap-2 border rounded px-2 py-1">
                                    <input
                                    type="checkbox"
                                    checked={s.times.includes(t)}
                                    onChange={() => toggleTime(s.day, t)}
                                />
                                {t}
                                </label>
                            ))}
                        </div>
                        {s.times.length === 0 && (
                            <p className="text-red-600 text-sm mt-2">حداقل یک ساعت انتخاب کن.</p>
                        )}
                    </div>
                ))}
                <Button
                text="افزودن" 
                onClick={handelAddDoctor} 
                disabled={name === "" || specialty === "" || schedule.length === 0 || schedule.some(s => s.times.length === 0)} 
                className="disabled:opacity-40"
                > 
                </Button>
            </div>
        </>
    );
}
