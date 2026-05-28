export const roleHome = {
  admin: "/admin",
  doctor: "/doctor",
  patient: "/patient"
};

export const formatDateTime = (value) => {
  if (!value) return "Not scheduled";
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
};

export const statusClass = (status) => {
  const map = {
    pending: "bg-amber-50 text-amber-700",
    confirmed: "bg-sky-50 text-sky-700",
    completed: "bg-emerald-50 text-emerald-700",
    cancelled: "bg-rose-50 text-rose-700"
  };
  return map[status] || "bg-slate-100 text-slate-700";
};
