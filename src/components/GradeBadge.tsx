import { getGradeColor } from "../data/student";

interface GradeBadgeProps {
  grade: string;
  size?: "sm" | "lg";
}

export default function GradeBadge({ grade, size = "sm" }: GradeBadgeProps) {
  const color = getGradeColor(grade);

  if (size === "lg") {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-xl px-6 py-4 text-white"
        style={{ backgroundColor: color }}
      >
        <span className="text-5xl font-bold leading-none">{grade}</span>
        <span className="text-sm font-medium mt-1 opacity-90">/100</span>
      </div>
    );
  }

  return (
    <span
      className="inline-block px-2 py-0.5 text-xs font-bold text-white rounded-md"
      style={{ backgroundColor: color }}
    >
      {grade}
    </span>
  );
}
