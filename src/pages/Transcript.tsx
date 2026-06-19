import { useState } from "react";
import GradeBadge from "../components/GradeBadge";
import { student, semesters, cumulativeStats } from "../data/student";

export default function Transcript() {
  const [toastVisible, setToastVisible] = useState(false);

  function handleDownload() {
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-10">
      {/* Toast */}
      {toastVisible && (
        <div
          className="fixed top-20 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-lg transition-all"
          style={{ backgroundColor: "var(--green)" }}
        >
          Transcript downloaded successfully ✓
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-dark)" }}>
          Academic Transcript
        </h1>
        <button
          onClick={handleDownload}
          className="px-5 py-2 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--green)" }}
        >
          Download PDF
        </button>
      </div>

      {/* Student info bar */}
      <div
        className="bg-white rounded-xl p-5 mb-5 flex items-center gap-8 flex-wrap"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
      >
        {[
          { label: "Name", value: student.name },
          { label: "Reg No", value: student.regNo },
          { label: "Programme", value: student.programme },
          { label: "Status", value: student.status },
        ].map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold" style={{ color: "var(--text-light)" }}>
              {item.label}
            </span>
            <span className="text-sm font-semibold" style={{ color: "var(--text-dark)" }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Two semester cards */}
      <div className="grid grid-cols-2 gap-5 mb-5">
        {semesters.map((sem) => (
          <div
            key={sem.id}
            className="bg-white rounded-xl overflow-hidden"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
          >
            <div
              className="px-5 py-4 flex items-center justify-between"
              style={{ backgroundColor: "var(--purple-dark)" }}
            >
              <span className="text-white text-sm font-semibold">{sem.name}</span>
              <span
                className="text-sm font-bold px-3 py-0.5 rounded-full"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "white" }}
              >
                GPA {sem.gpa.toFixed(2)}
              </span>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr style={{ backgroundColor: "var(--purple-vlight)" }}>
                  <th className="px-4 py-2.5 text-left font-semibold" style={{ color: "var(--text-mid)" }}>
                    Course
                  </th>
                  <th className="px-2 py-2.5 text-left font-semibold" style={{ color: "var(--text-mid)" }}>
                    Cr
                  </th>
                  <th className="px-2 py-2.5 text-left font-semibold" style={{ color: "var(--text-mid)" }}>
                    Total
                  </th>
                  <th className="px-4 py-2.5 text-left font-semibold" style={{ color: "var(--text-mid)" }}>
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody>
                {sem.courses.map((c, i) => (
                  <tr
                    key={c.code}
                    className="border-t border-gray-50"
                    style={{ backgroundColor: i % 2 === 1 ? "var(--purple-vlight)" : "white" }}
                  >
                    <td className="px-4 py-2.5 font-medium" style={{ color: "var(--text-dark)" }}>
                      {c.name}
                    </td>
                    <td className="px-2 py-2.5" style={{ color: "var(--text-mid)" }}>
                      {c.credits}
                    </td>
                    <td className="px-2 py-2.5 font-semibold" style={{ color: "var(--text-dark)" }}>
                      {c.total}
                    </td>
                    <td className="px-4 py-2.5">
                      <GradeBadge grade={c.grade} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {/* Cumulative summary */}
      <div
        className="bg-white rounded-xl p-6"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
      >
        <h2 className="text-base font-semibold mb-4" style={{ color: "var(--text-dark)" }}>
          Cumulative Summary
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {[
            { value: cumulativeStats.cgpa.toFixed(2), label: "CGPA", color: "var(--green)" },
            { value: cumulativeStats.totalCredits, label: "Total Credits", color: "var(--cyan)" },
            { value: cumulativeStats.totalCourses, label: "Courses", color: "var(--magenta)" },
            { value: cumulativeStats.classification, label: "Classification", color: "var(--purple-mid)" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center py-4 rounded-xl"
              style={{ backgroundColor: "var(--purple-vlight)" }}
            >
              <span className="text-2xl font-bold leading-none" style={{ color: item.color }}>
                {item.value}
              </span>
              <span className="text-xs mt-1.5 font-medium" style={{ color: "var(--text-light)" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
