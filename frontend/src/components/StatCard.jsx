export default function StatCard({ label, value, icon: Icon, accent = "bg-mint" }) {
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-ink">{value}</p>
        </div>
        {Icon && (
          <div className={`grid h-11 w-11 place-items-center rounded-md text-white ${accent}`}>
            <Icon size={22} />
          </div>
        )}
      </div>
    </div>
  );
}
