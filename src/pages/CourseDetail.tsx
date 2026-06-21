import { useParams, Link } from "react-router-dom";
import GradeBadge from "../components/GradeBadge";
import ProgressBar from "../components/ProgressBar";
import DonutChart from "../components/DonutChart";
import { semesters, gradeScale, getGradeColor, type Course, type Semester } from "../data/student";

function findCourse(code: string): { course: Course; sem: Semester } | null {
  for (const sem of semesters) {
    const course = sem.courses.find((c) => c.code === code);
    if (course) return { course, sem };
  }
  return null;
}

export default function CourseDetail() {
  const { courseCode } = useParams<{ courseCode: string }>();
  const decoded = decodeURIComponent(courseCode ?? "");
  const found = findCourse(decoded);

  if (!found) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 pt-24">
        <p style={{ color: "var(--text-mid)" }}>Course not found.</p>
      </div>
    );
  }

  const { course, sem } = found;

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs mb-4" style={{ color: "var(--text-light)" }}>
        <Link to="/results" className="hover:underline" style={{ color: "var(--cyan)" }}>
          Results
        </Link>
        <span>/</span>
        <span>{sem.name}</span>
        <span>/</span>
        <span style={{ color: "var(--text-dark)" }}>{course.name}</span>
      </div>

      {/* Header row */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-dark)" }}>
            {course.name}
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-light)" }}>
            {course.code} &nbsp;•&nbsp; {course.credits} Credits &nbsp;•&nbsp; {course.lecturer ?? "Mr. H. Hiza"}
          </p>
        </div>
        <GradeBadge grade={course.grade} size="lg" />
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Marks Breakdown */}
        <div
          className="bg-white rounded-xl p-6"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
        >
          <h2 className="text-base font-semibold mb-5" style={{ color: "var(--text-dark)" }}>
            Marks Breakdown
          </h2>
          <div className="flex flex-col gap-5">
            <ProgressBar
              label="Continuous Assessment"
              value={course.ca}
              max={40}
              color="var(--cyan)"
            />
            <ProgressBar
              label="Final Examination"
              value={course.exam}
              max={60}
              color="var(--green)"
            />
            <div className="pt-2 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold" style={{ color: "var(--text-dark)" }}>
                  Total Score
                </span>
                <span className="text-xl font-bold" style={{ color: getGradeColor(course.grade) }}>
                  {course.total}/100
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Context */}
        <div
          className="bg-white rounded-xl p-6"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
        >
          <h2 className="text-base font-semibold mb-5" style={{ color: "var(--text-dark)" }}>
            Performance Context
          </h2>
          <div className="flex justify-around mb-6">
            <DonutChart value={course.total} max={100} color="var(--green)" label="Your Score" size={90} />
            <DonutChart value={68} max={100} color="var(--orange)" label="Class Average" size={90} />
            <DonutChart value={95} max={100} color="var(--cyan)" label="Highest" size={90} />
          </div>

          {/* Grade scale */}
          <div>
            <p className="text-xs font-semibold mb-2" style={{ color: "var(--text-light)" }}>
              GRADE SCALE
            </p>
            <div className="flex gap-1.5">
              {gradeScale.map((g) => {
                const isActive = g.grade === course.grade;
                return (
                  <div
                    key={g.grade}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <div
                      className="w-full h-6 rounded flex items-center justify-center text-white text-xs font-bold"
                      style={{
                        backgroundColor: g.color,
                        outline: isActive ? `2px solid var(--text-dark)` : "none",
                        outlineOffset: "2px",
                      }}
                    >
                      {g.grade}
                    </div>
                    <span className="text-[10px]" style={{ color: "var(--text-light)" }}>
                      {g.range}
                    </span>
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
