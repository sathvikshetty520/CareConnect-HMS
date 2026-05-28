import { useEffect, useState } from "react";
import AppointmentTable from "../../components/AppointmentTable";
import PageHeader from "../../components/PageHeader";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function Appointments({ title = "Appointments" }) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = () => api.get("/appointments").then(({ data }) => setAppointments(data.data));

  useEffect(() => {
    loadAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/appointments/${id}/status`, { status });
    loadAppointments();
  };

  return (
    <>
      <PageHeader title={title} description="Track appointment requests, schedules, and care outcomes." />
      <AppointmentTable appointments={appointments} showActions={user.role !== "patient"} onStatusChange={updateStatus} />
    </>
  );
}
