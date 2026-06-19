import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GradeBadge from "../components/GradeBadge";
import { semesters } from "../data/student";

export default function SemesterResults() {
  const [selectedId, setSelectedId] = useState(semesters[1].id);
  const navigate = useNavigate();
  const sem = semesters.find((s) => s.id === selectedId) ?? semesters[1];
  const passed = sem.courses.filter((c) => c.grade !== "F" && c.grade !== "D").length;

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-dark)" }}>
          Semester Results
        </h1>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="px-4 py-2 rounded-lg text-sm font-medium outline-none cursor-pointer"
          style={{
            backgroundColor: "white",
            border: "1.5px solid var(--purple-vlight)",
            color: "var(--text-dark)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          {semesters.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Summary pills */}
      <div className="flex gap-3 mb-6">
        <span
          className="px-4 py-1.5 rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: "var(--green)" }}
        >
          GPA: {sem.gpa.toFixed(2)}
        </span>
        <span
          className="px-4 py-1.5 rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: "var(--cyan)" }}
        >
          Credits: {sem.totalCredits}
        </span>
        <span
          className="px-4 py-1.5 rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: "var(--green)" }}
        >
          Passed: {passed}/{sem.courses.length}
        </span>
      </div>

      {/* Results table */}
      <div
        className="bg-white rounded-xl overflow-hidden"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "var(--purple-dark)" }}>
              {["#", "Course Name", "Code", "CA", "Exam", "Total", "Grade", "Points"].map((h) => (
                <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold text-white">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sem.courses.map((course, i) => (
              <tr
                key={course.code}
                className="border-t border-gray-100 cursor-pointer hover:brightness-95 transition-all"
                style={{ backgroundColor: i % 2 === 1 ? "var(--purple-vlight)" : "white" }}
                onClick={() => navigate(`/results/${encodeURIComponent(course.code)}`)}
              >
                <td className="px-4 py-3.5 text-xs" style={{ color: "var(--text-light)" }}>
                  {i + 1}
                </td>
                <td
                  className="px-4 py-3.5 font-medium hover:underline"
                  style={{ color: "var(--purple-mid)" }}
                >
                  {course.name}
                </td>
                <td className="px-4 py-3.5 text-xs font-mono" style={{ color: "var(--text-light)" }}>
                  {course.code}
                </td>
                <td className="px-4 py-3.5 font-medium" style={{ color: "var(--text-dark)" }}>
                  {course.ca}
                </td>
                <td className="px-4 py-3.5 font-medium" style={{ color: "var(--text-dark)" }}>
                  {course.exam}
                </td>
                <td className="px-4 py-3.5 font-bold" style={{ color: "var(--text-dark)" }}>
                  {course.total}
                </td>
                <td className="px-4 py-3.5">
                  <GradeBadge grade={course.grade} />
                </td>
                <td className="px-4 py-3.5 font-semibold" style={{ color: "var(--text-dark)" }}>
                  {course.points.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-gray-200">
              <td
                colSpan={7}
                className="px-4 py-3.5 text-sm font-semibold"
                style={{ color: "var(--text-mid)" }}
              >
                Semester GPA
              </td>
              <td
                className="px-4 py-3.5 text-base font-bold"
                style={{ color: "var(--purple-mid)" }}
              >
                {sem.gpa.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
