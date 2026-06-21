export const student = {
  name: "Joshua Wilfred",
  initials: "JW",
  regNo: "BCS-02-0109-2025",
  programme: "BSc Computer Science",
  year: 1,
  email: "mr.joshuawilfred@gmail.com",
  phone: "+255 748 866 448",
  intake: "October 2025",
  status: "Active",
};

export interface Course {
  code: string;
  name: string;
  credits: number;
  ca: number;
  exam: number;
  total: number;
  grade: string;
  points: number;
  lecturer?: string;
}

export interface Semester {
  id: string;
  name: string;
  gpa: number;
  totalCredits: number;
  courses: Course[];
}

export const semesters: Semester[] = [
  {
    id: "sem1",
    name: "Semester I, 2025/2026",
    gpa: 3.50,
    totalCredits: 20,
    courses: [
      { code: "CSU 07101", name: "Intro to Computer Science", credits: 4, ca: 30, exam: 45, total: 75, grade: "B+", points: 3.5 },
      { code: "CSU 07102", name: "Calculus I", credits: 4, ca: 22, exam: 38, total: 60, grade: "B", points: 3.0 },
      { code: "CSU 07103", name: "English Proficiency", credits: 4, ca: 36, exam: 50, total: 86, grade: "A", points: 5.0 },
      { code: "CSU 07104", name: "Statistics for IT", credits: 4, ca: 28, exam: 47, total: 75, grade: "B+", points: 3.5 },
      { code: "CSU 07105", name: "ICT Fundamentals", credits: 4, ca: 38, exam: 48, total: 86, grade: "A", points: 5.0 },
    ],
  },
  {
    id: "sem2",
    name: "Semester II, 2025/2026",
    gpa: 3.79,
    totalCredits: 24,
    courses: [
      { code: "CYU 07104", name: "Human-Computer Interaction", credits: 4, ca: 28, exam: 48, total: 76, grade: "B+", points: 3.5, lecturer: "Mr. G. Swai" },
      { code: "CYU 07102", name: "Discrete Mathematics", credits: 4, ca: 35, exam: 52, total: 87, grade: "A", points: 5.0 },
      { code: "CYU 07101", name: "Principles of Programming", credits: 4, ca: 30, exam: 46, total: 76, grade: "B+", points: 3.5 },
      { code: "CYU 07106", name: "Development Perspectives", credits: 4, ca: 38, exam: 50, total: 88, grade: "A", points: 5.0 },
      { code: "CYU 07103", name: "Foundation of Math. Analysis", credits: 4, ca: 18, exam: 32, total: 50, grade: "C", points: 2.0 },
      { code: "CYU 07105", name: "Communication Skills", credits: 4, ca: 36, exam: 55, total: 91, grade: "A", points: 5.0 },
    ],
  },
];

export const announcements = [
  { title: "Exam results published", date: "June 15, 2026", color: "#4CAF50" },
  { title: "Carry exam registration open", date: "June 10, 2026", color: "#FF7043" },
  { title: "Semester III timetable out", date: "June 8, 2026", color: "#42A5F5" },
];

export const recentActivity = [
  { action: "Semester II results published", date: "June 15, 2026" },
  { action: "Viewed Discrete Mathematics detail", date: "June 16, 2026" },
  { action: "Downloaded transcript", date: "June 17, 2026" },
  { action: "Updated phone number", date: "June 18, 2026" },
];

export const gradeScale = [
  { grade: "A", range: "80-100", color: "#4CAF50" },
  { grade: "B+", range: "70-79", color: "#8BC34A" },
  { grade: "B", range: "60-69", color: "#8BC34A" },
  { grade: "C", range: "50-59", color: "#FFC107" },
  { grade: "D", range: "40-49", color: "#FF9800" },
  { grade: "F", range: "0-39", color: "#EF5350" },
];

export const cumulativeStats = {
  cgpa: 3.65,
  totalCredits: 44,
  totalCourses: 11,
  carries: 0,
  classification: "Second Class Upper",
};

export function getGradeColor(grade: string): string {
  const map: Record<string, string> = {
    "A": "#4CAF50",
    "B+": "#8BC34A",
    "B": "#8BC34A",
    "C": "#FFC107",
    "D": "#FF9800",
    "F": "#EF5350",
  };
  return map[grade] || "#8888A0";
}
