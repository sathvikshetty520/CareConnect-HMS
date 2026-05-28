import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Doctors from "./pages/admin/Doctors";
import Patients from "./pages/admin/Patients";
import Appointments from "./pages/appointments/Appointments";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import PatientDashboard from "./pages/patient/PatientDashboard";
import Profile from "./pages/patient/Profile";
import { roleHome } from "./utils/formatters";

function RootRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? roleHome[user.role] : "/login"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute roles={["admin"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/doctors" element={<Doctors />} />
          <Route path="/admin/patients" element={<Patients />} />
          <Route path="/admin/appointments" element={<Appointments title="All Appointments" />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={["doctor"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/doctor/appointments" element={<Appointments title="Assigned Appointments" />} />
          <Route path="/doctor/patients" element={<Patients />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={["patient"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/book" element={<BookAppointment />} />
          <Route path="/patient/history" element={<Appointments title="Appointment History" />} />
          <Route path="/patient/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}
