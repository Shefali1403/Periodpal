import React, { useEffect, useState } from "react";
import { useTracker } from "../context/TrackerContext";

const History = () => {
  const { periods, notes, user } = useTracker();
  const [remedy, setRemedy] = useState("");

  useEffect(() => {
    if (notes.length === 0) return;

    const latest = notes[notes.length - 1];
    if (latest) {
      let rem = "";
      switch (latest.symptoms) {
        case "Cramps":
          rem = "Try a warm heating pad and gentle yoga.";
          break;
        case "Headache":
          rem = "Stay hydrated and rest in a dark room.";
          break;
        case "Nausea":
          rem = "Ginger tea or peppermint can ease nausea.";
          break;
        default:
          rem = "Stay rested and take care of yourself.";
      }
      setRemedy(rem);
    }
  }, [notes]);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">
        Welcome {user?.username}'s History
      </h2>

      <h3 className="text-lg font-semibold mt-6">Period History:</h3>
      <ul className="list-disc list-inside mb-4">
        {periods.length > 0 ? (
          periods.map((period) => (
            <li key={period.id}>
              Date: {new Date(period.date).toLocaleDateString()}, Cycle Length:{" "}
              {period.cycleLength} days
            </li>
          ))
        ) : (
          <li>No periods logged yet.</li>
        )}
      </ul>

      <h3 className="text-lg font-semibold mt-6">Notes:</h3>
      <ul className="list-disc list-inside mb-4">
        {notes.length > 0 ? (
          notes.map((note) => (
            <li key={note.id}>
              Symptom: {note.symptoms}, Description: {note.description}
            </li>
          ))
        ) : (
          <li>No notes added yet.</li>
        )}
      </ul>

      {remedy && (
        <div className="mt-6 p-4 bg-blue-100 border border-blue-300 rounded-md">
          <strong>Suggested Remedy:</strong> {remedy}
        </div>
      )}
    </div>
  );
};

export default History;
