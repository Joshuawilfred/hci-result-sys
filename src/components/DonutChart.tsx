interface DonutChartProps {
  value: number;
  max: number;
  color: string;
  label: string;
  size?: number;
}

export default function DonutChart({ value, max, color, label, size = 100 }: DonutChartProps) {
  const pct = Math.min(100, (value / max) * 100);
  const display = Number.isInteger(value) ? value : value.toFixed(2);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="rounded-full flex items-center justify-center relative"
        style={{
          width: size,
          height: size,
          background: `conic-gradient(${color} ${pct}%, #E8E0F0 ${pct}%)`,
        }}
      >
        <div
          className="rounded-full bg-white flex items-center justify-center"
          style={{ width: size * 0.68, height: size * 0.68 }}
        >
          <span
            className="font-bold leading-none"
            style={{ fontSize: size * 0.22, color }}
          >
            {display}
          </span>
        </div>
      </div>
      <span className="text-xs font-medium text-center" style={{ color: "var(--text-light)" }}>
        {label}
      </span>
    </div>
  );
}
