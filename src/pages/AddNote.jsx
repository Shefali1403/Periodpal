import React, { useState } from "react";
import { useTracker } from "../context/TrackerContext";

const AddNote = () => {
  const { addNote } = useTracker();
  const [mood, setMood] = useState("");
  const [symptoms, setSymptom] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addNote({
      mood,
      symptoms,
      description,
      date: new Date().toISOString().slice(0, 10),
    });
    setMood("");
    setSymptom("");
    setDescription("");
  };

  return (
    <div className=" w-full p-8 min-h-full flex justify-center items-center">
      <div className="border-1 border-gray-200 w-[70%] grid grid-cols-1 md:grid-cols-2">
        {/* image container  */}
        <div className=" bg-gradient-to-t from-[#C34A8D] to-[#B172D5] flex justify-center items-center w-full">
          <img src="/images/formimg.png" alt="not found" />
        </div>
        {/* content container  */}
        <div className=" bg-white p-5 flex flex-col justify-center gap-4 items-center w-full">
          <h1 className="text-[12px] md:text-2xl lg:text-3xl font-bold">
            Add a Note
          </h1>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-8 w-full px-3 py-2"
          >
            <div className="flex flex-col gap-2 justify-start w-full">
              <h2 className="font-bold  py-1 ">Mood</h2>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="py-2 border-1 border-gray-200 w-full"
              >
                <option value="">Select Mood</option>
                <option value="Annoyed">Annoyed</option>
                <option value="Sad">Sad</option>
                <option value="Angry">Angry</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 justify-start w-full">
              <h2 className="font-bold py-1">Symptoms</h2>
              <select
                value={symptoms}
                onChange={(e) => setSymptom(e.target.value)}
                className="py-2 border-1 border-gray-200 w-full"
              >
                <option value="">Select Symptom</option>
                <option value="Cramps">Cramps</option>
                <option value="Headache">Headache</option>
                <option value="Nausea">Nausea</option>
              </select>
            </div>
            <div className="w-full gap-2 flex flex-col">
              <h2 className="font-bold py-1">Note</h2>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your day...."
                className="py-4 px-2 w-full border-1 border-gray-200"
              ></textarea>
            </div>
            <div className="flex justify-center items-center">
              <button
                type="submit"
                className="cursor-pointer px-6 py-2 bg-gradient-to-t from-[#C34A8D] to-[#B172D5] text-white rounded-2xl"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNote;
