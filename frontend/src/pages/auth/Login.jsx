import { Activity, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { roleHome } from "../../utils/formatters";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const user = await login(form);
      navigate(roleHome[user.role], { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-md bg-mint text-white">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-mint">CareOps</p>
              <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
            </div>
          </div>

          <form className="panel space-y-4 p-6" onSubmit={submit}>
            {error && <div className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-600">Email</span>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <input className="field pl-10" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-600">Password</span>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <input
                  className="field pl-10"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </label>
            <button className="btn-primary w-full" disabled={loading}>
              Sign in
            </button>
            <p className="text-center text-sm text-slate-500">
              New here?{" "}
              <Link className="font-semibold text-mint" to="/register">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </section>
      <section className="hidden bg-[radial-gradient(circle_at_20%_20%,#d9f7ed_0,#f5f7fb_34%,#e8f5ff_100%)] px-10 py-12 lg:block">
        <div className="flex h-full items-end">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-coral">Hospital operations</p>
            <h2 className="text-5xl font-bold leading-tight text-ink">One calm workspace for care teams, appointments, and patient records.</h2>
          </div>
        </div>
      </section>
    </div>
  );
}
