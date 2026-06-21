import { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import GradeBadge from "../components/GradeBadge";
import { student, semesters, cumulativeStats } from "../data/student";

export default function Transcript() {
  const [toastVisible, setToastVisible] = useState(false);

  function handleDownload() {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const purple = [74, 47, 120] as [number, number, number];
    const green = [56, 161, 105] as [number, number, number];
    const lightPurple = [240, 236, 250] as [number, number, number];

    // Header banner
    doc.setFillColor(...purple);
    doc.rect(0, 0, 210, 28, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Academic Transcript", 14, 12);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("Institute of Accountancy Arusha (IAA)", 14, 19);
    doc.text(`Generated: ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}`, 14, 24);

    // Student info block
    doc.setFillColor(...lightPurple);
    doc.roundedRect(14, 33, 182, 22, 2, 2, "F");
    doc.setTextColor(80, 70, 100);
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "bold");
    const infoItems = [
      { label: "Name", value: student.name },
      { label: "Reg No", value: student.regNo },
      { label: "Programme", value: student.programme },
      { label: "Status", value: student.status },
    ];
    infoItems.forEach((item, i) => {
      const x = 18 + i * 46;
      doc.setTextColor(130, 110, 160);
      doc.text(item.label.toUpperCase(), x, 40);
      doc.setTextColor(40, 30, 60);
      doc.setFont("helvetica", "bold");
      doc.text(item.value, x, 46);
      doc.setFont("helvetica", "normal");
    });

    let y = 62;

    // Semester tables
    for (const sem of semesters) {
      // Semester header bar
      doc.setFillColor(...purple);
      doc.roundedRect(14, y, 182, 9, 1.5, 1.5, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.text(sem.name, 18, y + 6);
      doc.text(`GPA ${sem.gpa.toFixed(2)}`, 178, y + 6, { align: "right" });
      y += 11;

      autoTable(doc, {
        startY: y,
        margin: { left: 14, right: 14 },
        head: [["Course", "Credits", "CA", "Exam", "Total", "Grade"]],
        body: sem.courses.map((c) => [c.name, c.credits, c.ca, c.exam, c.total, c.grade]),
        styles: { fontSize: 8, cellPadding: 2.5, textColor: [40, 30, 60] },
        headStyles: { fillColor: lightPurple, textColor: [80, 70, 100], fontStyle: "bold" },
        alternateRowStyles: { fillColor: [248, 245, 255] },
        columnStyles: {
          0: { cellWidth: 80 },
          1: { halign: "center" },
          2: { halign: "center" },
          3: { halign: "center" },
          4: { halign: "center", fontStyle: "bold" },
          5: { halign: "center", fontStyle: "bold" },
        },
      });

      y = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;
    }

    // Cumulative summary
    doc.setFillColor(...lightPurple);
    doc.roundedRect(14, y, 182, 8, 1.5, 1.5, "F");
    doc.setTextColor(...purple);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Cumulative Summary", 18, y + 5.5);
    y += 12;

    const stats = [
      { label: "CGPA", value: cumulativeStats.cgpa.toFixed(2) },
      { label: "Total Credits", value: String(cumulativeStats.totalCredits) },
      { label: "Courses", value: String(cumulativeStats.totalCourses) },
      { label: "Classification", value: cumulativeStats.classification },
    ];
    const boxW = 42;
    stats.forEach((s, i) => {
      const x = 14 + i * (boxW + 2.67);
      doc.setFillColor(...lightPurple);
      doc.roundedRect(x, y, boxW, 18, 2, 2, "F");
      doc.setTextColor(...green);
      doc.setFontSize(13);
      doc.setFont("helvetica", "bold");
      doc.text(s.value, x + boxW / 2, y + 9, { align: "center" });
      doc.setTextColor(130, 110, 160);
      doc.setFontSize(7);
      doc.setFont("helvetica", "normal");
      doc.text(s.label, x + boxW / 2, y + 14, { align: "center" });
    });

    doc.save(`Transcript_${student.regNo}.pdf`);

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
