import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import api from "../../services/api";

export default function Profile() {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    gender: "",
    bloodGroup: "",
    emergencyContact: "",
    medicalHistory: ""
  });

  useEffect(() => {
    api.get("/patients/me").then(({ data }) => {
      const patient = data.data;
      setForm({
        name: patient.user?.name || "",
        phone: patient.user?.phone || "",
        address: patient.user?.address || "",
        gender: patient.gender || "",
        bloodGroup: patient.bloodGroup || "",
        emergencyContact: patient.emergencyContact || "",
        medicalHistory: patient.medicalHistory || ""
      });
    });
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    await api.patch("/patients/me", form);
    setMessage("Profile updated.");
  };

  return (
    <>
      <PageHeader title="Profile" description="Keep your personal and medical details current." />
      <form className="panel grid max-w-4xl gap-4 p-5 md:grid-cols-2" onSubmit={submit}>
        {message && <div className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700 md:col-span-2">{message}</div>}
        <input className="field" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="field" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="field" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <select className="field" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
          <option value="">Gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Other</option>
        </select>
        <input className="field" placeholder="Blood group" value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} />
        <input
          className="field"
          placeholder="Emergency contact"
          value={form.emergencyContact}
          onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
        />
        <textarea
          className="field min-h-28 md:col-span-2"
          placeholder="Medical history"
          value={form.medicalHistory}
          onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })}
        />
        <button className="btn-primary md:col-span-2">
          <Save size={16} />
          Save Profile
        </button>
      </form>
    </>
  );
}
