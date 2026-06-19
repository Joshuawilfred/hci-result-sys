interface StatCardProps {
  value: string | number;
  label: string;
  color: string;
}

export default function StatCard({ value, label, color }: StatCardProps) {
  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm flex flex-col gap-1 hover:-translate-y-0.5 transition-transform duration-200"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
    >
      <span className="text-3xl font-bold leading-none" style={{ color }}>
        {value}
      </span>
      <span className="text-xs font-medium mt-1" style={{ color: "var(--text-light)" }}>
        {label}
      </span>
    </div>
  );
}
