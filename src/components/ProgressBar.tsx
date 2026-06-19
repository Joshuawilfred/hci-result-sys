interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
}

export default function ProgressBar({ label, value, max, color }: ProgressBarProps) {
  const pct = Math.min(100, (value / max) * 100);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium" style={{ color: "var(--text-mid)" }}>
          {label}
        </span>
        <span className="text-xs font-semibold" style={{ color: "var(--text-dark)" }}>
          {value}/{max}
        </span>
      </div>
      <div className="h-2 rounded-full" style={{ backgroundColor: "var(--purple-vlight)" }}>
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
