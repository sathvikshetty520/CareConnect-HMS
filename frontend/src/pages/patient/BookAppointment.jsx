import { CalendarPlus } from "lucide-react";
import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import api from "../../services/api";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ doctorId: "", appointmentDate: "", reason: "", notes: "" });

  useEffect(() => {
    api.get("/doctors").then(({ data }) => {
      setDoctors(data.data);
      if (data.data[0]) setForm((current) => ({ ...current, doctorId: data.data[0]._id }));
    });
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    await api.post("/appointments", form);
    setForm({ ...form, appointmentDate: "", reason: "", notes: "" });
    setMessage("Appointment request submitted.");
  };

  return (
    <>
      <PageHeader title="Book Appointment" description="Choose a doctor and request a suitable visit time." />
      <form className="panel max-w-3xl space-y-4 p-5" onSubmit={submit}>
        {message && <div className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</div>}
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-600">Doctor</span>
          <select className="field" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })}>
            {doctors.map((doctor) => (
              <option key={doctor._id} value={doctor._id}>
                {doctor.user?.name} - {doctor.specialization}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-600">Date and time</span>
          <input
            className="field"
            type="datetime-local"
            value={form.appointmentDate}
            onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-600">Reason</span>
          <input className="field" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-600">Notes</span>
          <textarea className="field min-h-28" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </label>
        <button className="btn-primary">
          <CalendarPlus size={16} />
          Book Appointment
        </button>
      </form>
    </>
  );
}
