import { statusClass } from "../utils/formatters";

export default function StatusBadge({ status }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${statusClass(status)}`}>{status}</span>;
}
