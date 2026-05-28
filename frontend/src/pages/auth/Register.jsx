import { Activity } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { roleHome } from "../../utils/formatters";

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    phone: "",
    specialization: ""
  });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const user = await register(form);
      navigate(roleHome[user.role], { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <form className="panel w-full max-w-2xl space-y-4 p-6" onSubmit={submit}>
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-md bg-ink text-white">
            <Activity size={23} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-mint">CareOps</p>
            <h1 className="text-2xl font-bold text-ink">Create your account</h1>
          </div>
        </div>
        {error && <div className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
        <div className="grid gap-4 md:grid-cols-2">
          <label>
            <span className="mb-1 block text-sm font-semibold text-slate-600">Full name</span>
            <input className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-slate-600">Email</span>
            <input className="field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-slate-600">Password</span>
            <input className="field" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-slate-600">Role</span>
            <select className="field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-slate-600">Phone</span>
            <input className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </label>
          {form.role === "doctor" && (
            <label>
              <span className="mb-1 block text-sm font-semibold text-slate-600">Specialization</span>
              <input className="field" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
            </label>
          )}
        </div>
        <button className="btn-primary w-full" disabled={loading}>
          Register
        </button>
        <p className="text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link className="font-semibold text-mint" to="/login">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
