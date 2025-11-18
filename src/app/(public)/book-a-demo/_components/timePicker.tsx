"use client";
import { useEffect, useMemo, useState } from "react";
import { Globe, Clock } from "lucide-react";
import { Availability } from "../page";
import { format } from "date-fns";

interface MeetingSchedulerProps {
  timeZone: string;
  setTimeZone: (value: string) => void;
  timeSlot: string;
  setTimeSlot: (value: string) => void;
  setStage: (val: 1) => void;
  duration: number;
  setDuration: React.Dispatch<React.SetStateAction<number>>;
  avaliableSlots?: Availability;
  selectedDate: Date;
}

// Helper function to get timezone offset in minutes from timezone string
const getTimezoneOffset = (timezoneString: string): number => {
  // Extract UTC offset from string like "UTC +5:30 New Delhi, Mumbai Calcutta"
  const match = timezoneString.match(/UTC ([+-])(\d+):(\d+)/);
  if (!match) return 330; // Default to IST (+5:30)
  
  const sign = match[1] === '+' ? 1 : -1;
  const hours = parseInt(match[2], 10);
  const minutes = parseInt(match[3], 10);
  
  return sign * (hours * 60 + minutes);
};

// Helper function to convert IST time to selected timezone and format to 12-hour
const convertISTtoTimezone = (istTime: string, targetTimezone: string): string => {
  // Parse IST time (format: "HH:MM:SS" or "HH:MM")
  const [hours, minutes] = istTime.split(':').map(Number);
  
  // IST is UTC+5:30 (330 minutes)
  const istOffset = 330;
  const targetOffset = getTimezoneOffset(targetTimezone);
  const offsetDiff = targetOffset - istOffset;
  
  // Create a date object with IST time
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  
  // Apply timezone offset difference
  date.setMinutes(date.getMinutes() + offsetDiff);
  
  // Get converted hours and minutes
  const convertedHours = date.getHours();
  const convertedMinutes = date.getMinutes();
  
  // Convert to 12-hour format
  const period = convertedHours >= 12 ? 'PM' : 'AM';
  const hours12 = convertedHours % 12 || 12;
  
  return `${hours12}:${convertedMinutes.toString().padStart(2, '0')} ${period}`;
};

export default function TimePicker({
  timeZone,
  setTimeZone,
  timeSlot,
  setTimeSlot,
  setStage,
  duration,
  setDuration,
  avaliableSlots,
  selectedDate,
}: MeetingSchedulerProps) {

  const [errors,setErrors]=useState({
    timeSlot:""
  })
  const selectedDateKey = format(selectedDate, "yyyy-MM-dd");

  const availableSlotsForDay = useMemo(() => {
    if (!avaliableSlots || !avaliableSlots[selectedDateKey]) return [];
    return avaliableSlots[selectedDateKey]
      .filter((slot) => slot.status === "available")
      .map((slot) => ({
        ...slot,
        // Store original IST times for sending to backend
        istStartTime: slot.start_time,
        istEndTime: slot.end_time,
        // Display times in selected timezone with 12-hour format
        displayStartTime: convertISTtoTimezone(slot.start_time, timeZone),
        displayEndTime: convertISTtoTimezone(slot.end_time, timeZone),
      }));
  }, [avaliableSlots, selectedDateKey, timeZone]);

  const handleContinue=()=>{
    console.log(timeSlot,"clicked");
    if(timeSlot.length===0){
      setErrors((prev)=>({
        ...prev,
        timeSlot:"Please select a time slot to continue"
      }))
      return;
    }else{
      setErrors((prev)=>({
        ...prev,
        timeSlot:""
      }))
    }
    setStage(1);
  }
  
  // Clear time slot selection when timezone changes
  useEffect(() => {
    setTimeSlot("");
    setErrors((prev) => ({ ...prev, timeSlot: "" }));
  }, [timeZone, setTimeSlot]);
  
  useEffect(() => {
    if (!timeSlot) return;
    // timeSlot now contains IST times in format "HH:MM:SS - HH:MM:SS"
    const [start, end] = timeSlot.split(" - ");
    if (!start || !end) return;
    const startDate = new Date(`1970-01-01T${start}`);
    const endDate = new Date(`1970-01-01T${end}`);
    const diffMinutes = Math.round((endDate.getTime() - startDate.getTime()) / 60000);
    setDuration(diffMinutes);
  }, [timeSlot, setDuration]);

  return (
    <div className="w-full max-w-[440px] mx-auto bg-white border border-gray-100 shadow-sm rounded-xl p-4 sm:p-6">
      <h2 className="text-gray-900 font-semibold mb-2">Meeting Duration</h2>
      <div className="flex items-center justify-center w-full bg-blue-50 py-2 rounded-lg mb-4 sm:mb-5">
        <div className="mx-2 sm:mx-3 text-center font-medium text-blue-600">
          {duration ? `${duration} minutes` : "Select a time slot"}
        </div>
      </div>

      <h2 className="text-gray-900 font-semibold mb-2 sm:mb-3">Time slot details</h2>

      <label className="block text-xs sm:text-sm text-gray-600 mb-1">Time zone</label>
      <div className="relative mb-4 w-full">
        <select
          value={timeZone}
          onChange={(e) => setTimeZone(e.target.value)}
          className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 px-10 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option disabled>Select Time Zone</option>
          <option>UTC +5:30 New Delhi, Mumbai Calcutta</option>
          <option>UTC +1:00 London</option>
          <option>UTC -5:00 New York</option>
          <option>UTC +9:00 Tokyo</option>
          <option>UTC +10:00 Sydney</option>
        </select>
        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      <label className="block text-xs sm:text-sm text-gray-600 mb-1">
        Available Time Slots ({selectedDateKey})
      </label>
      <div className="relative mb-2 w-full">
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          className={`w-full appearance-none rounded-lg border ${
            errors.timeSlot.length !== 0 ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
          } bg-white py-2.5 px-10 text-sm text-gray-700 focus:outline-none focus:ring-2 transition-colors`}
        >
          <option value="">Select a time slot</option>
          {availableSlotsForDay.map((slot, idx) => (
            <option
              key={`${slot.istStartTime}-${idx}`}
              value={`${slot.istStartTime} - ${slot.istEndTime}`}
            >
              {slot.displayStartTime} - {slot.displayEndTime}
            </option>
          ))}
        </select>
        <Clock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
          errors.timeSlot.length !== 0 ? 'text-red-500' : 'text-gray-400'
        } transition-colors`} />
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      {errors.timeSlot.length !== 0 && (
        <p className="text-red-500 text-xs sm:text-sm mb-4 px-1 flex items-start gap-1.5">
          <svg 
            className="w-4 h-4 mt-0.5 flex-shrink-0" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
              clipRule="evenodd" 
            />
          </svg>
          <span>{errors.timeSlot}</span>
        </p>
      )}
      <button
        onClick={handleContinue}
        className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-all text-sm"
        // disabled={!timeSlot}
      >
        Continue
      </button>
    </div>
  );
}