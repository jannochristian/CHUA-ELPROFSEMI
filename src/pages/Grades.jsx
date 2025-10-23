import React from "react";
import { useState } from "react";

export default function Grades() {
  const [subject, setSubject] = useState("");
  const [report, setReport] = useState(null);
  const [students, setStudents] = useState([
    { id: 1, name: "Janno Chua", prelim: "", midterm: "", semifinal: "", final: "" },
    { id: 2, name: "Janno Gwapo", prelim: "", midterm: "", semifinal: "", final: "" },
  ]);

  const handleChange = (id, field, value) =>
    setStudents((list) => list.map((s) => (s.id === id ? { ...s, [field]: value } : s)));

  const generateReport = () => {
    const avg = (s) =>
      ["prelim", "midterm", "semifinal", "final"]
        .map((f) => +s[f] || 0)
        .reduce((a, b) => a + b, 0) / 4;

    const passed = students.filter((s) => avg(s) > 0 && avg(s) <= 3);
    const failed = students.filter((s) => avg(s) > 3 && avg(s) <= 5);

    setReport({
      summary: `${subject}: ${passed.length} passed, ${failed.length} failed.`,
      passed: passed.map((s) => s.name),
      failed: failed.map((s) => s.name),
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Grades Management</h1>

      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      >
        <option value="">Select Subject</option>
        <option>Math</option>
        <option>Science</option>
      </select>

      {subject && (
        <>
          <table className="w-full border text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Name</th>
                {["Prelim", "Midterm", "Semifinal", "Final"].map((h) => (
                  <th key={h} className="border p-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td className="border p-2">{s.name}</td>
                  {["prelim", "midterm", "semifinal", "final"].map((f) => (
                    <td key={f} className="border p-2">
                      <input
                        type="number"
                        min="1"
                        max="5"
                        step="0.01"
                        value={s[f]}
                        onChange={(e) => handleChange(s.id, f, e.target.value)}
                        className="border rounded p-1 w-full text-center"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <button
            onClick={generateReport}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Generate AI Report
          </button>
        </>
      )}

      {report && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h2 className="font-semibold text-lg mb-2">AI Report</h2>
          <p>{report.summary}</p>
          <p><b>Passed:</b> {report.passed.join(", ") || "None"}</p>
          <p><b>Failed:</b> {report.failed.join(", ") || "None"}</p>
        </div>
      )}
    </div>
  );
}
