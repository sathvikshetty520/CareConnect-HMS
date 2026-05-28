import { CalendarCheck, ClipboardCheck, Clock } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AppointmentTable from "../../components/AppointmentTable";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import api from "../../services/api";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get("/appointments").then(({ data }) => setAppointments(data.data));
  }, []);

  const stats = useMemo(
    () => ({
      total: appointments.length,
      pending: appointments.filter((item) => item.status === "pending").length,
      completed: appointments.filter((item) => item.status === "completed").length
    }),
    [appointments]
  );

  return (
    <>
      <PageHeader title="Doctor Dashboard" description="Your assigned appointments and patient visit flow." />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Assigned" value={stats.total} icon={CalendarCheck} accent="bg-ink" />
        <StatCard label="Pending" value={stats.pending} icon={Clock} accent="bg-coral" />
        <StatCard label="Completed" value={stats.completed} icon={ClipboardCheck} accent="bg-mint" />
      </div>
      <div className="mt-6">
        <AppointmentTable appointments={appointments.slice(0, 6)} />
      </div>
    </>
  );
}
