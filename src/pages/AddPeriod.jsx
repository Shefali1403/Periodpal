import React, { useState } from "react";
import { useTracker } from "../context/TrackerContext";

const AddPeriod = () => {
  const { addPeriod, user } = useTracker();
  const [date, setDate] = useState("");
  const [cycleLength, setCycleLength] = useState(28);

  const handleSubmit = (e) => {
    e.preventDefault();
    addPeriod({ date, cycleLength, userId: user.userId });
    setDate("");
    setCycleLength(28);
  };

  return (
    <div className="add-per z-10  w-full relative flex justify-center items-center gap-8 flex-col h-screen">
      <h1 className="text-2xl md:text-5xl font-bold text-center">
        Feeling Anxious? 🩸
      </h1>
      <form
        onSubmit={handleSubmit}
        className="border-1 border-white bg-gradient-to-b from-white to-pink-200 w-[35%] lg:w-[25%] rounded-xl py-6 md:py-8 lg:py-12 flex flex-col flex-wrap gap-4 justify-center items-center"
      >
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="flex text-[9px] lg:py-2 border-1 px-8 py-1 w-[80%] rounded-l border-white cursor-pointer"
        />
        <input
          type="number"
          value={cycleLength}
          onChange={(e) => setCycleLength(e.target.value)}
          placeholder="Enter Cycle Length"
          className="flex text-[9px] lg:py-2 border-1 px-8 py-1 w-[80%] rounded-l border-white cursor-pointer"
        />
        <button
          type="submit"
          className="text-white bg-purple-300 hover:bg-purple-700 px-6 lg:px-8 lg:text-[12px] py-1 mt-3 rounded-2xl"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddPeriod;
