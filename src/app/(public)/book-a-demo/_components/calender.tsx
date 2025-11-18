"use client";
import { useState } from "react";
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
  isBefore,
  isAfter,
  parse,
  getDay,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

type SlotStatus = "available" | "booked";

interface TimeSlot {
  start_time: string;
  end_time: string;
  status: SlotStatus;
}

interface Availability {
  [date: string]: TimeSlot[];
}

export default function Calendar({
  selectedDate,
  setSelectedDate,
  startDate,
  endDate,
  availability,
}: {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  startDate: string;
  endDate: string;
  availability?: Availability;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));
  const parsedStart = parse(startDate, "yyyy-MM-dd", new Date());
  const parsedEnd = parse(endDate, "yyyy-MM-dd", new Date());

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startWeek = startOfWeek(monthStart);
  const endWeek = endOfWeek(monthEnd);

  // Helper function to check if a date has any available slots
  const hasAvailableSlots = (date: Date): boolean => {
    if (!availability) return true; // If no availability data, allow all dates
    
    const dateKey = format(date, "yyyy-MM-dd");
    const slots = availability[dateKey];
    
    if (!slots || slots.length === 0) return false; // No slots for this date
    
    // Check if there's at least one available slot
    return slots.some(slot => slot.status === "available");
  };

  const renderHeader = () => (
    <div className="flex justify-between items-center mb-4 py-3 sm:py-4 border-b border-black/5">
      <button onClick={handlePrevMonth} className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100">
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      <h2 className="text-base sm:text-lg font-semibold text-gray-800">
        {format(currentMonth, "MMMM yyyy")}
      </h2>
      <button onClick={handleNextMonth} className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100">
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );

  const renderDays = () => {
    const days = [];
    const date = startOfWeek(new Date());
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center text-xs sm:text-sm font-medium text-gray-400">
          {format(addDays(date, i), "EEE")}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const rows = [];
    let days = [];
    let day = startWeek;
    const totalCells = 42; // Always render 6 rows × 7 days = 42 cells

    for (let i = 0; i < totalCells; i++) {
      const cloneDay = day;
      const isSelected = isSameDay(day, selectedDate);
      const isCurrentMonth = isSameMonth(day, monthStart);
      const isSunday = getDay(day) === 0; 
      const hasSlots = hasAvailableSlots(day);

      // check if day is within range, not Sunday, and has available slots
      const isInRange =
        !isBefore(day, parsedStart) && 
        !isAfter(day, parsedEnd) && 
        !isSunday && 
        hasSlots;

      days.push(
        <div
          key={day.toString()}
          onClick={() => isInRange && setSelectedDate(cloneDay)}
          className={`flex justify-center items-center size-9 rounded-full transition-all
            ${isInRange ? "cursor-pointer" : "cursor-not-allowed"}
            ${
              !isCurrentMonth
              ? "text-gray-300"
              : isSunday || !hasSlots
              ? "text-gray-300"
              : isInRange
              ? "text-gray-800 hover:bg-gray-100"
              : "text-gray-300"
            }
            ${isSelected ? "bg-blue-600 text-white rounded-full" : ""}
          `}
        >
          <span className="text-xs sm:text-sm">{format(day, "d")}</span>
        </div>
      );
      
      day = addDays(day, 1);

      // Create a new row after every 7 days
      if ((i + 1) % 7 === 0) {
        rows.push(
          <div className="grid grid-cols-7 gap-x-1" key={`row-${Math.floor(i / 7)}`}>
            {days}
          </div>
        );
        days = [];
      }
    }
    
    return <div className="flex flex-col gap-1 sm:gap-2 mt-1 min-h-[240px] sm:min-h-[270px]">{rows}</div>;
  };

  return (
    <div className="w-full max-w-[440px] mx-auto px-4 py-4 bg-white rounded-xl shadow-sm border border-gray-100">
      {renderHeader()}
      <div className="flex-1 flex flex-col">
        {renderDays()}
        {renderCells()}
      </div>
    </div>
  );
}