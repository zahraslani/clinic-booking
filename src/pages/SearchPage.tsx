import { useState } from "react";
import type { Appointment, Clinic, Doctor } from "../types";
import SearchBar from "../components/Search/SearchBar";
import SearchResults from "../components/Search/SearchResults";
import BookingModal from "../components/BookingPage/Appointment/Create";

type Props = {
  clinics: Clinic[];
  doctors: Doctor[];
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => Promise<boolean>;
  onSelectClinic: (clinicId: number) => void;
};

export default function SearchPage({
  clinics,
  doctors,
  appointments,
  onAddAppointment,
  onSelectClinic,
}: Props) {
  const [query, setQuery] = useState("");
  const [bookingDoctorId, setBookingDoctorId] = useState<number | null>(null);

  const bookingDoctor = doctors.find((d) => d.id === bookingDoctorId);
  const isSearching = query.trim() !== "";

  return (
    <>
      <div className="bg-blue-50 rounded-xl shadow p-4 mb-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="جستجوی کلینیک، پزشک یا نوبت ..."
        />
      </div>

      {isSearching ? (
        <SearchResults
          clinics={clinics}
          doctors={doctors}
          appointments={appointments}
          query={query}
          onBook={setBookingDoctorId}
          onSelectClinic={onSelectClinic}
        />
      ) : (
        <p className="px-4 text-sm opacity-60 text-gray-800">
          نام کلینیک، پزشک یا تخصص را بنویسید.
        </p>
      )}

      {bookingDoctor && (
        <BookingModal
          doctor={bookingDoctor}
          appointments={appointments}
          onAddAppointment={onAddAppointment}
          onClose={() => setBookingDoctorId(null)}
        />
      )}
    </>
  );
}
