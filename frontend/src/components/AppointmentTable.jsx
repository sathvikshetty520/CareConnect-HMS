import StatusBadge from "./StatusBadge";
import { formatDateTime } from "../utils/formatters";

export default function AppointmentTable({ appointments, onStatusChange, showActions = false }) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Doctor</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Status</th>
              {showActions && <th className="px-4 py-3">Update</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {appointments.map((appointment) => (
              <tr key={appointment._id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-ink">{appointment.patient?.user?.name || "Patient"}</td>
                <td className="px-4 py-3">{appointment.doctor?.user?.name || "Doctor"}</td>
                <td className="px-4 py-3">{formatDateTime(appointment.appointmentDate)}</td>
                <td className="px-4 py-3">{appointment.reason}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={appointment.status} />
                </td>
                {showActions && (
                  <td className="px-4 py-3">
                    <select
                      className="field max-w-40"
                      value={appointment.status}
                      onChange={(event) => onStatusChange(appointment._id, event.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
            {!appointments.length && (
              <tr>
                <td className="px-4 py-8 text-center text-slate-500" colSpan={showActions ? 6 : 5}>
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
