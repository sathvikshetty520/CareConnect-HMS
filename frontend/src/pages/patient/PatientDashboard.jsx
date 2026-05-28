import { CalendarCheck, Clock, Stethoscope } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AppointmentTable from "../../components/AppointmentTable";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import api from "../../services/api";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get("/appointments").then(({ data }) => setAppointments(data.data));
  }, []);

  const stats = useMemo(
    () => ({
      total: appointments.length,
      upcoming: appointments.filter((item) => ["pending", "confirmed"].includes(item.status)).length,
      completed: appointments.filter((item) => item.status === "completed").length
    }),
    [appointments]
  );

  return (
    <>
      <PageHeader title="Patient Dashboard" description="Book visits, follow appointment status, and manage your profile." />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Visits" value={stats.total} icon={Stethoscope} accent="bg-ink" />
        <StatCard label="Upcoming" value={stats.upcoming} icon={Clock} accent="bg-coral" />
        <StatCard label="Completed" value={stats.completed} icon={CalendarCheck} accent="bg-mint" />
      </div>
      <div className="mt-6">
        <AppointmentTable appointments={appointments.slice(0, 6)} />
      </div>
    </>
  );
}
