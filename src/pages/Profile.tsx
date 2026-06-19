import { student, cumulativeStats, recentActivity } from "../data/student";

export default function Profile() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-10">
      <h1 className="text-2xl font-bold mb-6" style={{ color: "var(--text-dark)" }}>
        Student Profile
      </h1>

      <div className="flex gap-6">
        {/* Left: profile card */}
        <div className="w-72 flex-shrink-0">
          <div
            className="bg-white rounded-xl p-6 flex flex-col items-center"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4"
              style={{ backgroundColor: "var(--purple-light)" }}
            >
              {student.initials}
            </div>
            <h2 className="text-lg font-bold text-center" style={{ color: "var(--text-dark)" }}>
              {student.name}
            </h2>
            <p className="text-sm text-center mt-1" style={{ color: "var(--text-mid)" }}>
              {student.programme}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-light)" }}>
              Year {student.year}
            </p>
            <span
              className="mt-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: "var(--green)" }}
            >
              Active Student
            </span>

            <div className="w-full mt-5 border-t border-gray-100 pt-5 flex flex-col gap-3">
              {[
                { label: "Reg No", value: student.regNo },
                { label: "Email", value: student.email },
                { label: "Phone", value: student.phone },
                { label: "Intake", value: student.intake },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs font-semibold" style={{ color: "var(--text-light)" }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-medium mt-0.5" style={{ color: "var(--text-dark)" }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="flex-1 flex flex-col gap-5">
          {/* Academic Summary */}
          <div
            className="bg-white rounded-xl p-6"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
          >
            <h2 className="text-base font-semibold mb-4" style={{ color: "var(--text-dark)" }}>
              Academic Summary
            </h2>
            <div className="grid grid-cols-4 gap-3">
              {[
                { value: cumulativeStats.cgpa.toFixed(2), label: "CGPA", color: "var(--green)" },
                { value: cumulativeStats.totalCredits, label: "Credits", color: "var(--cyan)" },
                { value: cumulativeStats.totalCourses, label: "Courses", color: "var(--magenta)" },
                { value: cumulativeStats.carries, label: "Carries", color: "var(--orange)" },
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

          {/* Recent Activity */}
          <div
            className="bg-white rounded-xl p-6"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
          >
            <h2 className="text-base font-semibold mb-4" style={{ color: "var(--text-dark)" }}>
              Recent Activity
            </h2>
            <div className="flex flex-col gap-3">
              {recentActivity.map((item, i) => {
                const colors = ["var(--green)", "var(--cyan)", "var(--purple-mid)", "var(--orange)"];
                return (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: colors[i % colors.length] }}
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-sm font-medium" style={{ color: "var(--text-dark)" }}>
                        {item.action}
                      </span>
                      <span className="text-xs ml-4 flex-shrink-0" style={{ color: "var(--text-light)" }}>
                        {item.date}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
