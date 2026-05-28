import { CalendarCheck, LayoutDashboard, Stethoscope, Users, UserRoundCog } from "lucide-react";

export const navigation = {
  admin: [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Doctors", href: "/admin/doctors", icon: Stethoscope },
    { label: "Patients", href: "/admin/patients", icon: Users },
    { label: "Appointments", href: "/admin/appointments", icon: CalendarCheck }
  ],
  doctor: [
    { label: "Dashboard", href: "/doctor", icon: LayoutDashboard },
    { label: "Appointments", href: "/doctor/appointments", icon: CalendarCheck },
    { label: "Patients", href: "/doctor/patients", icon: Users }
  ],
  patient: [
    { label: "Dashboard", href: "/patient", icon: LayoutDashboard },
    { label: "Book", href: "/patient/book", icon: CalendarCheck },
    { label: "History", href: "/patient/history", icon: Stethoscope },
    { label: "Profile", href: "/patient/profile", icon: UserRoundCog }
  ]
};
