import { CalendarCheck, Stethoscope, Users, ClipboardCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import AppointmentTable from "../../components/AppointmentTable";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import api from "../../services/api";

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.get("/admin/analytics").then(({ data }) => setAnalytics(data.data));
  }, []);

  const totals = analytics?.totals || {};

  return (
    <>
      <PageHeader title="Admin Dashboard" description="Monitor appointments, doctors, patients, and operational status." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Doctors" value={totals.doctors || 0} icon={Stethoscope} accent="bg-mint" />
        <StatCard label="Patients" value={totals.patients || 0} icon={Users} accent="bg-coral" />
        <StatCard label="Appointments" value={totals.appointments || 0} icon={CalendarCheck} accent="bg-ink" />
        <StatCard label="Completed" value={totals.completed || 0} icon={ClipboardCheck} accent="bg-sky-500" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <section className="panel p-5">
          <h3 className="mb-4 text-lg font-bold text-ink">Appointment Status</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.statusBreakdown || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#1fbf92" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section>
          <h3 className="mb-4 text-lg font-bold text-ink">Recent Appointments</h3>
          <AppointmentTable appointments={analytics?.recentAppointments || []} />
        </section>
      </div>
    </>
  );
}
