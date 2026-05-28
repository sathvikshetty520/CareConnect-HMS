import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import api from "../../services/api";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", specialization: "", qualification: "", consultationFee: 0 });

  const loadDoctors = () => api.get("/doctors").then(({ data }) => setDoctors(data.data));

  useEffect(() => {
    loadDoctors();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    await api.post("/doctors", form);
    setForm({ name: "", email: "", password: "", specialization: "", qualification: "", consultationFee: 0 });
    loadDoctors();
  };

  return (
    <>
      <PageHeader title="Manage Doctors" description="Create and review doctor profiles." />
      <form className="panel mb-6 grid gap-4 p-5 md:grid-cols-3" onSubmit={submit}>
        <input className="field" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="field" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="field" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input className="field" placeholder="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
        <input className="field" placeholder="Qualification" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} />
        <button className="btn-primary">
          <Plus size={16} />
          Add Doctor
        </button>
      </form>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {doctors.map((doctor) => (
          <article className="panel p-5" key={doctor._id}>
            <p className="text-lg font-bold text-ink">{doctor.user?.name}</p>
            <p className="text-sm text-slate-500">{doctor.specialization}</p>
            <div className="mt-4 space-y-1 text-sm text-slate-600">
              <p>{doctor.user?.email}</p>
              <p>{doctor.qualification || "Qualification not added"}</p>
              <p>Fee: ${doctor.consultationFee || 0}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
