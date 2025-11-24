"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function MonthNavigator({ date, onChange }) {
  const handlePrev = () => {
    const newDate = new Date(date);
    newDate.setMonth(date.getMonth() - 1);
    onChange(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(date);
    newDate.setMonth(date.getMonth() + 1);
    onChange(newDate);
  };

  const monthName = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();

  return (
    <div className="flex absolute z-89 items-center justify-center gap-4 py-2">
      {/* LEFT BUTTON */}
      <button
        onClick={handlePrev}
        className="p-2 rounded-full hover:bg-gray-200 transition"
      >
        <ChevronLeft size={20} />
      </button>

      {/* MONTH - YEAR */}
      <p className="font-medium text-lg">
        {monthName} {year}
      </p>

      {/* RIGHT BUTTON */}
      <button
        onClick={handleNext}
        className="p-2 rounded-full hover:bg-gray-200 transition"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
