import React from "react";
import { useState } from "react";

export default function Subjects() {
  const [subjects, setSubjects] = useState(["Math", "Science"]);
  const [newSubject, setNewSubject] = useState("");
  const [showModal, setShowModal] = useState(false);

  const addSubject = () => {
    if (newSubject.trim()) {
      setSubjects([...subjects, newSubject]);
      setNewSubject("");
      setShowModal(false);
    }
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Subjects</h1>
      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Subject
      </button>

      <ul className="mt-4">
        {subjects.map((s, i) => (
          <li
            key={i}
            className="border p-2 m-1 flex justify-between mx-auto w-1/2"
          >
            {s}
            <button
              onClick={() => setSubjects(subjects.filter((_, j) => j !== i))}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-4 rounded">
            <h2 className="mb-2 font-bold">Add Subject</h2>
            <input
              className="border p-2 w-full mb-2"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Enter subject"
            />
            <button
              onClick={addSubject}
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
