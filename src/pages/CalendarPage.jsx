import React, { useEffect } from "react";
import Calendar from "react-calendar";
import "../styles/calender.css";
import { useTracker } from "../context/TrackerContext";

const CalendarPage = () => {
  const { periods, fetchUserHistory, user, token } = useTracker();

  useEffect(() => {
    if (token && user?.userId) {
      fetchUserHistory(user.userId);
    }
  }, [user, token]);

  const calculateCycleData = (periods) => {
    const periodDates = periods.map((period) => new Date(period.date));

    const ovulationDates = periods.map((period) => {
      const date = new Date(period.date);
      date.setDate(date.getDate() + period.cycleLength - 14);
      return date;
    });

    const fertileDates = periods.flatMap((period) => {
      const fertileStart = new Date(period.date);
      fertileStart.setDate(fertileStart.getDate() + period.cycleLength - 19);
      return Array.from({ length: 5 }, (_, i) => {
        const d = new Date(fertileStart);
        d.setDate(d.getDate() + i);
        return d;
      });
    });

    return { periodDates, ovulationDates, fertileDates };
  };

  const { periodDates, ovulationDates, fertileDates } =
    calculateCycleData(periods);

  const isSameDay = (d1, d2) =>
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear();

  const tileClassName = ({ date, view }) => {
    if (view !== "month") return null;

    if (periodDates.some((d) => isSameDay(d, date))) {
      return "react-calendar__tile period-day";
    }
    if (ovulationDates.some((d) => isSameDay(d, date))) {
      return "react-calendar__tile ovulation-day";
    }
    if (fertileDates.some((d) => isSameDay(d, date))) {
      return "react-calendar__tile fertile-day";
    }

    return "react-calendar__tile";
  };

  return (
    <div className="p-4 flex flex-col items-center min-w-[320px]">
      <h2 className="text-2xl font-semibold mb-4">Your Cycle Calendar</h2>
      <Calendar tileClassName={tileClassName} />

      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-400 rounded-full"></div> Period
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-300 rounded-full"></div> Fertile
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-400 rounded-full"></div> Ovulation
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
