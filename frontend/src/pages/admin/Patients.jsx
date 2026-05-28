import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import api from "../../services/api";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/patients").then(({ data }) => setPatients(data.data));
  }, []);

  return (
    <>
      <PageHeader title="Manage Patients" description="Review patient records and contact information." />
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Blood Group</th>
                <th className="px-4 py-3">Emergency Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patients.map((patient) => (
                <tr key={patient._id}>
                  <td className="px-4 py-3 font-semibold text-ink">{patient.user?.name}</td>
                  <td className="px-4 py-3">{patient.user?.email}</td>
                  <td className="px-4 py-3">{patient.user?.phone || "Not added"}</td>
                  <td className="px-4 py-3">{patient.bloodGroup || "Not added"}</td>
                  <td className="px-4 py-3">{patient.emergencyContact || "Not added"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
