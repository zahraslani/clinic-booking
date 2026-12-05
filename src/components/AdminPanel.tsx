import { useState } from "react";
import type { Appointment, Clinic, Doctor } from "../types";


const allDays = ["شنبه", "یکشنبه", "دوشنبه", "سه شنبه", "چهارشنبه", "پنجشنبه"]
const allTimes = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00","16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"]

type Props = {
    clinics: Clinic[];
    doctors: Doctor[];
    appointments: Appointment[];
    onCancel: (id: number) => void;
    onAddDoctor: (doctor: Doctor) => void;
};

export default function AdminPanel({appointments, doctors, clinics, onCancel, onAddDoctor}: Props){
    const [filterDoctorId, setFilterDoctorId] = useState<number | null>(null);

    const [name, setName] = useState ("");
    const [specialty, setSpecialty] = useState("");
    const [clinicId, setClinicId] = useState(clinics[0].id);
    const [days, setDays] = useState<string[]>([]);
    const [times, setTimes] = useState<string[]>([]);

    const visible = 
    filterDoctorId === null
    ? appointments
    :appointments.filter(a => a.doctorId === filterDoctorId);

    function toggle(list: string[], item:string){
        return list.includes(item)
        ? list.filter(x => x !== item)
        : [...list, item];
    }

    function handelAddDoctor(){
        onAddDoctor({
            id: Date.now(),
            clinicId,
            name,
            specialty,
            days,
            times: [...times].sort(),
        });
        setName("");
        setSpecialty("");
        setDays([]);
        setTimes([]);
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
                        <button onClick={() => onCancel(a.id)}>لغو</button>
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
                <p className="mb-1">روزها:</p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                    {allDays.map(d => (
                        <label key={d} className="flex items-center gap-2 border rounded px-2 py-1">
                            <input 
                            type="checkbox" 
                            checked={days.includes(d)} 
                            onChange={() => setDays(toggle(days, d))}
                            />
                            {d}
                        </label>
                    ))}
                </div>
                <p className="mb-1">ساعت ها:</p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                    {allTimes.map(t => (
                        <label key={t} className="flex items-center gap-2 border rounded px-2 py-1">
                            <input 
                            type="checkbox" 
                            checked={times.includes(t)} 
                            onChange={() => setTimes(toggle(times, t))}
                        />
                        {t}
                        </label>
                    ))}
                </div>
                <button 
                onClick={handelAddDoctor} 
                disabled={name === "" || specialty === "" || days.length === 0 || times.length === 0} 
                className="bg-blue-500 text-white rounded px-3 py-2 disabled:opacity-40"
                >
                    افزودن
                </button>
            </div>
        </>
    );
}
