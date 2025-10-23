import React from "react";
import { useState } from "react";

export default function Students() {
  const [students, setStudents] = useState(["Janno Chua", "Janno Gwapo"]);
  const [newStudent, setNewStudent] = useState("");
  const [showModal, setShowModal] = useState(false);

  const addStudent = () => {
    if (newStudent.trim()) {
      setStudents([...students, newStudent]);
      setNewStudent("");
      setShowModal(false);
    }
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Students</h1>
      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Student
      </button>

      <table className="mt-4 mx-auto border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td className="p-2 border">{s}</td>
              <td className="p-2 border">
                <button
                  className="text-red-500"
                  onClick={() =>
                    setStudents(students.filter((_, j) => j !== i))
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-4 rounded">
            <h2 className="mb-2 text-lg font-bold">Add Student</h2>
            <input
              className="border p-2 w-full mb-2"
              value={newStudent}
              onChange={(e) => setNewStudent(e.target.value)}
              placeholder="Enter name"
            />
            <button
              onClick={addStudent}
              className="bg-green-500 text-white px-3 py-1 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="bg-gray-400 px-3 py-1 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
