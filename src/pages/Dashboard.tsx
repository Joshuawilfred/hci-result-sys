import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import GradeBadge from "../components/GradeBadge";
import DonutChart from "../components/DonutChart";
import { semesters, announcements } from "../data/student";

const sem2 = semesters[1];

export default function Dashboard() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-10">
      <div className="flex gap-6">
        {/* Main */}
        <div className="flex flex-col gap-5 flex-1 min-w-0">
          {/* Welcome banner */}
          <div
            className="rounded-xl p-6 text-white"
            style={{ background: `linear-gradient(135deg, var(--purple-dark) 0%, var(--purple-mid) 100%)` }}
          >
            <h1 className="text-xl font-bold">Welcome back, Joshua!</h1>
            <p className="text-white/60 text-sm mt-1">
              {sem2.name} &nbsp;•&nbsp; Last login: June 17, 2026
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-5">
            <StatCard value={sem2.gpa.toFixed(2)} label="Current GPA" color="var(--green)" />
            <StatCard value={48} label="Credits Earned" color="var(--cyan)" />
            <StatCard value={sem2.courses.length} label="Courses Active" color="var(--magenta)" />
          </div>

          {/* Recent results */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold" style={{ color: "var(--text-dark)" }}>
                Recent Results
              </h2>
              <Link
                to="/results"
                className="text-xs font-semibold transition-colors hover:underline"
                style={{ color: "var(--cyan)" }}
              >
                View All →
              </Link>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left" style={{ backgroundColor: "var(--purple-vlight)" }}>
                  <th className="px-6 py-3 text-xs font-semibold" style={{ color: "var(--text-mid)" }}>Course</th>
                  <th className="px-3 py-3 text-xs font-semibold" style={{ color: "var(--text-mid)" }}>Code</th>
                  <th className="px-3 py-3 text-xs font-semibold" style={{ color: "var(--text-mid)" }}>Grade</th>
                  <th className="px-3 py-3 text-xs font-semibold" style={{ color: "var(--text-mid)" }}>Points</th>
                  <th className="px-6 py-3 text-xs font-semibold" style={{ color: "var(--text-mid)" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {sem2.courses.map((course, i) => (
                  <tr
                    key={course.code}
                    className="border-t border-gray-50 hover:bg-gray-50 transition-colors"
                    style={{ backgroundColor: i % 2 === 1 ? "var(--purple-vlight)" : undefined }}
                  >
                    <td className="px-6 py-3.5 font-medium" style={{ color: "var(--text-dark)" }}>
                      {course.name}
                    </td>
                    <td className="px-3 py-3.5 text-xs" style={{ color: "var(--text-light)" }}>
                      {course.code}
                    </td>
                    <td className="px-3 py-3.5">
                      <GradeBadge grade={course.grade} />
                    </td>
                    <td className="px-3 py-3.5 font-semibold" style={{ color: "var(--text-dark)" }}>
                      {course.points.toFixed(1)}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                        Passed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-72 flex-shrink-0 flex flex-col gap-5">
          {/* GPA Overview */}
          <div className="bg-white rounded-xl p-5 shadow-sm" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
            <h2 className="text-base font-semibold mb-4" style={{ color: "var(--text-dark)" }}>
              GPA Overview
            </h2>
            <div className="flex justify-center mb-5">
              <DonutChart value={sem2.gpa} max={5} color="var(--green)" label={`GPA / 5.0`} size={120} />
            </div>
            <div className="flex flex-col gap-2">
              {[
                { label: "First Class", range: "4.0 – 5.0", color: "#4CAF50" },
                { label: "Second Upper", range: "3.5 – 3.9", color: "#8BC34A" },
                { label: "Second Lower", range: "2.5 – 3.4", color: "#FFC107" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs" style={{ color: "var(--text-mid)" }}>
                    <span className="font-semibold">{item.label}</span> {item.range}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-xl p-5 shadow-sm" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
            <h2 className="text-base font-semibold mb-4" style={{ color: "var(--text-dark)" }}>
              Announcements
            </h2>
            <div className="flex flex-col gap-3">
              {announcements.map((a, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span
                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: a.color }}
                  />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-dark)" }}>
                      {a.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-light)" }}>
                      {a.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
