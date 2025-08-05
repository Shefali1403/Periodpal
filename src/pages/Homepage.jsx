import React, { useEffect, useState } from "react";
import { useTracker } from "../context/TrackerContext";
import BlurText from "./BlurText";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};

const Homepage = () => {
  const { user, periods, isLoading } = useTracker();
  if (isLoading) return null;
  const [latestPeriod, setLatestPeriod] = useState(null);
  const [onPeriod, setOnPeriod] = useState(false);

  useEffect(() => {
    if (periods.length > 0) {
      const latest = periods[periods.length - 1]; // latest period entry
      setLatestPeriod(latest.date);

      const today = new Date().toISOString().split("T")[0];
      setOnPeriod(today === latest.date);
    }
  }, [periods]);

  return (
    <div className="w-full flex flex-col md:flex-row md:justify-between flex-grow min-h-screen">
      <div className="flex flex-col w-full gap-8 mt-4">
        <BlurText
          text="PeriodPal 🩸"
          delay={250}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-6xl font-bold text-[pink]"
        />
        <BlurText
          text="Track Your cycle, embrace your body."
          delay={250}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          className="text-2xl font-bold"
        />

        {user?.username && (
          <p className="text-lg font-semibold">Welcome, {user.username}!</p>
        )}

        <p>
          Accurately predict your period and ovulation dates with
          <br /> our advanced algorithm. Receive personalized insights
          <br /> and information based on your cycle dates.
        </p>

        <div className="flex gap-6">
          <button className="px-8 py-2 bg-black text-white">Explore</button>
          <button className="px-8 border-1 py-2 text-black hover:bg-black hover:text-white">
            Get Info
          </button>
        </div>

        <div className="border-1 py-4 gap-4 bg-white border-black w-60 flex flex-col justify-center items-center">
          <div className="flex py-2 border-1 w-[80%] rounded-xl text-black hover:bg-black hover:text-white justify-between px-5">
            <p>Period Date:</p>
            <p>{latestPeriod || "N/A"}</p>
          </div>
          <div className="flex py-2 border-1 rounded-xl text-black hover:bg-black hover:text-white justify-between w-[80%] px-5">
            <p>On Period:</p>
            <p>{onPeriod ? "Yes" : "No"}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center md:items-start w-full">
        <img src="/images/bg.png" alt="not-found" className="" />
      </div>
    </div>
  );
};

export default Homepage;
