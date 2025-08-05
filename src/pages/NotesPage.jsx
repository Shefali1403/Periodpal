import React, { useEffect, useState } from "react";
import axios from "axios";

const NotesPage = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchNotes = async () => {
      const userId = localStorage.getItem("userId");
      if (!userId) return;

      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:8080/api/notes/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setNotes(res.data.reverse());
      } catch (err) {
        console.error("Error fetching notes:", err);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div className="p-6 bg-pink-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-[#C34A8D]">
        📝 Your Notes
      </h1>

      {notes.length === 0 ? (
        <p className="text-center text-gray-600">
          No notes available. Start by adding one!
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-xl shadow-lg p-4 border-l-4 border-[#C34A8D] hover:shadow-xl transition-all"
            >
              <p className="text-sm text-gray-500">{note.date}</p>
              <h2 className="font-semibold text-lg text-[#B172D5] mt-1">
                {note.mood}
              </h2>
              <p className="text-sm text-gray-700 mt-1">
                <strong>Symptom:</strong> {note.symptoms}
              </p>
              <p className="mt-2 text-gray-800">{note.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesPage;
