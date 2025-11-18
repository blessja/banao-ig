"use client";
import Navbar from "@/app/components/navbar";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import { Check } from "lucide-react";
import { get_calendar_settings, submit_demo_booking } from "@/services/book-a-demo";
import { useToast } from "@/components/ui/use-toast";
import Calendar from "./_components/calender";
import TimePicker from "./_components/timePicker";
import InformationForm from "./_components/informationForm";
import calendarImage from "@/assets/calendar.svg";
import Image from "next/image";
import Footer from "@/app/components/footer";
import ReCAPTCHA from "react-google-recaptcha";
import { getCookie, setCookie } from "@/lib/cookieHelper";

type SlotStatus = "available" | "booked";

interface TimeSlot {
  start_time: string;
  end_time: string;
  status: SlotStatus;
}

interface DateRange {
  start_date: string;
  end_date: string;
  today: string;
}

export interface Availability {
  [date: string]: TimeSlot[];
}

export interface CalendarSettingsResponse {
  date_range: DateRange;
  availability: Availability;
}

// Loader Component
const BookingLoader = () => {
  return (
    <div className="w-full px-4 h-[500px] flex items-center justify-center bg-white mt-10 sm:mt-30">
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        <div className="relative w-25 h-25 sm:w-30 sm:h-30 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#C4CCF6] animate-ping"></div>
          <div className=" w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#166FE2] z-10"></div>
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mt-8 sm:mt-12 text-[#152137] leading-[44px]">
            Confirming your demo...
          </h1>
          <p className="leading-6 mt-4">
            Please wait a moment while we process your details and <br className="hidden sm:block" /> schedule your session.
          </p>
        </div>
      </div>
    </div>
  );
};

const GettingDataLoader = () => {
  return (
    <div className="w-full px-4 h-[500px] mt-10 sm:mt-30 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <div className="relative w-28 h-28 sm:w-36 sm:h-36">
          <div className="absolute inset-0 border-[8px] sm:border-[10px] border-blue-100 rounded-full"></div>
          <div className="absolute inset-0 border-[8px] sm:border-[10px] border-transparent border-t-[#1B69F7] border-r-[#1B69F7] border-b-[#1B69F7] rounded-full animate-spin"></div>
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold leading-[44px] text-[#152137]">
            Preparing your booking session...
          </h1>
          <p className="mt-2">
            We’re connecting to our scheduling system and fetching <br className="hidden sm:block" /> the latest time slots for your demo.
          </p>
        </div>
      </div>
    </div>
  );
};

const BookingCompleted = () => {
  return (
    <div className="mt-20 sm:mt-40 w-full h-[500px] flex flex-col items-center justify-center bg-white px-4">
      <Image src={calendarImage} alt="calendar" width="167" height={167} />
      <div className="flex flex-col gap-3 text-center mt-7 max-w-2xl">
        <h1 className="text-[#1A2233] font-bold text-3xl sm:text-4xl leading-[44px] sm:leading-[52px]">
          Your <span className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent">Demo is Booked!</span>
        </h1>
        <p className="leading-6">
          We’ve scheduled your session and sent the meeting details to your email. Our team looks forward to showing you how InterviewGod simplifies hiring.
        </p>
      </div>
    </div>
  );
};

export default function Case() {
  const [stage, setStage] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [timeZone, setTimeZone] = useState("UTC +5:30 New Delhi, Mumbai Calcutta");
  const [timeSlot, setTimeSlot] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [linkedinProfile, setLinkedinProfile] = useState("");
  const [invites, setInvites] = useState([""]);
  const [duration, setDuration] = useState(30);
  const [selectedCode, setSelectedCode] = useState("91");
  const [isLoading, setIsLoading] = useState(false);
  const [avaliableStDate, setAvilableStDate] = useState<string | null>(null);
  const [avaliableEndDate, setAvilableEndDate] = useState<string | null>(null);
  const [availabileSlots, setAvailability] = useState<Availability | null>(null);
  const [isGettingData, setGettingData] = useState(true);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const captchaKey = `${process.env.NEXT_PUBLIC_CAPTCHA_KEY_VISIBLE}`;

  const onCaptchaChange = (token: string | null) => {
    if (token) {
      setCaptchaToken(token);
    }
  };

  const getCalendarSettings = async () => {
    setGettingData(true);
    try {
      const res = await get_calendar_settings();
      if (res.settings?.availability?.date_range) {
        const { start_date, end_date } = res.settings.availability.date_range;
        const bufferDays = res.settings?.buffer_days || 0;
        const [year, month, day] = start_date.split("-").map(Number);
        const start = new Date(year, month - 1, day + bufferDays);
        const adjustedStart = start.toLocaleDateString("en-CA");
        setAvilableStDate(adjustedStart);
        setSelectedDate(new Date(adjustedStart));
        setAvilableEndDate(end_date);
      }

      if (res?.availability) {
        // Get the allowed time range from settings (both are in IST)
        const allowedStartTime = res.settings?.availability?.time?.start_time || "00:00:00";
        const allowedEndTime = res.settings?.availability?.time?.end_time || "23:59:59";
        
        const filteredAvailability: Availability = {};
        for (const [date, slots] of Object.entries(res.availability) as [string, TimeSlot[]][]) {
          const processedSlots: TimeSlot[] = [];
          let skipNext = false;
          for (let i = 0; i < slots.length; i++) {
            const current = slots[i];
            
            // Filter slots based on allowed time range (both in IST)
            const slotStartTime = current.start_time;
            if (slotStartTime < allowedStartTime || slotStartTime >= allowedEndTime) {
              continue; // Skip slots outside the allowed time range
            }
            
            if (skipNext) {
              skipNext = false;
              continue;
            }
            if (current.status === "booked") {
              if (slots[i + 1] && slots[i + 1].status === "available") {
                skipNext = true;
              }
              processedSlots.push(current);
            } else {
              processedSlots.push(current);
            }
          }
          filteredAvailability[date] = processedSlots;
        }
        setAvailability(filteredAvailability);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setGettingData(false);
    }
  };

  const { toast } = useToast();

  const submitForm = async () => {
    // Validate CAPTCHA
    if (!captchaToken) {
      toast({
        title: "Verification Required",
        description: "Please complete the CAPTCHA verification.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const cleanedInvites = invites.filter((email) => email.trim() !== "");
      const timezone = timeZone.split(" ")[0];
      
      // timeSlot is in format "HH:MM:SS - HH:MM:SS" (IST time from backend)
      const [startTimeIST] = timeSlot.split(" - ");
      const [hoursStr, minutesStr] = startTimeIST.split(":");
      const istHours = parseInt(hoursStr, 10);
      const istMinutes = parseInt(minutesStr, 10);
      
      // Convert IST time to proper UTC for Google Calendar
      // IST is UTC+5:30, so we need to subtract 5 hours 30 minutes from IST to get UTC
      const year = selectedDate.getFullYear();
      const month = selectedDate.getMonth();
      const day = selectedDate.getDate();
      
      // Create UTC date and subtract IST offset
      // IST time - 5:30 = UTC time
      let utcHours = istHours - 5;
      let utcMinutes = istMinutes - 30;
      let utcDay = day;
      
      // Handle minute underflow
      if (utcMinutes < 0) {
        utcMinutes += 60;
        utcHours -= 1;
      }
      
      // Handle hour underflow (previous day)
      if (utcHours < 0) {
        utcHours += 24;
        utcDay -= 1;
      }
      
      const start_ts = new Date(Date.UTC(year, month, utcDay, utcHours, utcMinutes, 0, 0)).toISOString();
      
      const payload = {
        name: fullName,
        email,
        start_ts,
        timezone,
        idempotency_key: `unique-${Date.now()}`,
        duration_minutes: duration,
        phone: `+${selectedCode} ${phoneNumber}`,
        guests: cleanedInvites,
        linkedin: linkedinProfile,
        message: "Looking forward to the demo!",
      };
      const response = await submit_demo_booking(payload);
      if (response && response.status === "confirmed") {
        setBookingConfirmed(true);
        // Set cookie to indicate demo has been booked (expires in 365 days)
        setCookie("demoBooked", "true", 365);
        setStage(0);
        setSelectedDate(new Date());
        setTimeZone("UTC +5:30 New Delhi, Mumbai Calcutta");
        setTimeSlot("10:00 am (IST)");
        setFullName("");
        setPhoneNumber("");
        setEmail("");
        setLinkedinProfile("");
        setInvites(["", "", "", ""]);
        setDuration(30);
        setSelectedCode("91");
        setCaptchaToken("");
        setIsLoading(false);
        setAvilableStDate(null);
        setAvilableEndDate(null);
        setAvailability(null);
        toast({
          title: "Demo booked!",
          description: response.message || "Your demo has been confirmed.",
          variant: "success",
        });
      } else {
        toast({
          title: "Something went wrong",
          description: "Could not book the demo. Please try again.",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Could not book the demo. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Check if demo has already been booked FIRST before any API calls
    // const hasBookedDemo = getCookie("demoBooked");
    // if (hasBookedDemo === "true") {
    //   setBookingConfirmed(true);
    //   setGettingData(false); // Stop the loading state
    //   return; // Exit early, don't fetch calendar settings
    // }
    
    // Only fetch calendar settings if demo hasn't been booked
    getCalendarSettings();
  }, []);

  return (
    <div>
      <Navbar />
      {isLoading ? (
        <BookingLoader />
      ) : isGettingData ? (
        <GettingDataLoader />
      ) : bookingConfirmed ? (
        <BookingCompleted />
      ) : (
        <>
          <div className="text-center mt-30 sm:mt-40 mx-auto px-4 max-w-2xl space-y-3">
            <h1 className="font-bold text-3xl sm:text-5xl text-[#1A2233]">
              Book your{" "}
              <span className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent">
                Demo
              </span>
            </h1>
            <p className="text-center text-sm sm:text-base leading-2 sm:leading-6">
              See how our platform simplifies hiring with AI-driven automation and smart workflows making recruitment faster, fairer, and more efficient.
            </p>
          </div>

          {/* Status bar for mobile screens */}
          <div className="w-[70%] z-10  max-w-[896px] sm:hidden flex flex-col gap-4 items-center mx-auto mt-10 px-4">
            <div className="w-full flex justify-between items-start relative">
              {/* Step 1 */}
              <div className="flex flex-col items-start relative z-10">
                <div
                  className={`size-7 flex items-center justify-center rounded-full text-white text-xs font-semibold transition-all duration-300 ${
                    stage >= 1
                      ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"
                      : "bg-gray-300"
                  }`}
                >
                  {stage >= 1 ? <Check size={14} /> : "1"}
                </div>
                <p className="text-[12px] relative right-6 mt-1 text-center font-medium text-gray-700">
                  Preferred Time
                </p>
              </div>

              {/* Connector Line - correctly positioned between circles */}
              <div
                className={`absolute top-[14px] left-[calc(50%_-_42%)] right-[calc(50%_-_42%)] h-[2px] rounded-full z-0 ${
                  stage >= 1
                    ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"
                    : "bg-gray-300"
                }`}
              />

              {/* Step 2 */}
              <div className="flex flex-col items-end relative z-10">
                <div
                  className={`size-7 flex items-center justify-center rounded-full text-white text-xs font-semibold transition-all duration-300 ${
                    stage >= 2
                      ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"
                      : "bg-gray-300"
                  }`}
                >
                  {stage >= 2 ? <Check size={14} /> : "2"}
                </div>
                <p className="text-[12px] relative left-8 mt-1 text-center font-medium text-gray-700">
                  Your Information
                </p>
              </div>
            </div>
          </div>



          {/* Status bar for larger screens */}
          <div className="hidden  w-full max-w-[896px] sm:flex flex-col sm:flex-row gap-2 items-start sm:items-center mx-auto mt-10 sm:mt-20 px-4">
            <div className="w-full sm:w-1/2 flex flex-col items-start">
              <div
                className={`w-full h-1 ${
                  stage === 0
                    ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"
                    : "bg-gray-400"
                }`}
              ></div>
              <div className="flex gap-1 items-center justify-start mt-1">
                <div
                  className={`size-4 rounded-full flex items-center justify-center ${
                    stage === 0
                      ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"
                      : "bg-gray-400"
                  }`}
                >
                  {stage === 1 ? (
                    <Check size={14} className="text-white mx-auto font-bold" />
                  ) : (
                    <div className="size-1 rounded-full bg-white"></div>
                  )}
                </div>
                <p className="text-sm">Preferred time</p>
              </div>
            </div>
            <div className="w-full sm:w-1/2 flex flex-col items-start mt-2 sm:mt-0">
              <div
                className={`w-full h-1 ${
                  stage === 1
                    ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"
                    : "bg-gray-400"
                }`}
              />
              <div className="flex gap-1 items-center justify-start mt-1">
                <div
                  className={`size-4 rounded-full flex items-center justify-center ${
                    stage === 1
                      ? "bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] border-0"
                      : "border-2 border-gray-400"
                  }`}
                >
                  {stage === 1 && <div className="size-1 rounded-full bg-white"></div>}
                </div>
                <p className="text-sm">Your Information</p>
              </div>
            </div>
          </div>

          {/* Booking demo */}
          <div className="mt-10 sm:mt-20 z-10 relative flex flex-col sm:flex-row items-center gap-6 w-full max-w-[900px] mx-auto px-4">
            <div
              className="absolute  -inset-20 rounded-full blur-3xl -z-10 mx-auto my-auto max-w-[90vw]"
              style={{ background: "linear-gradient(135deg, #E4D6F8, #E5EAF7)" }}
            />
            {stage === 0 ? (
              <>
                <Calendar
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                  startDate={avaliableStDate || ""}
                  endDate={avaliableEndDate || ""}
                  availability={availabileSlots || undefined}
                />
                <TimePicker
                  setStage={setStage}
                  timeZone={timeZone}
                  setTimeZone={setTimeZone}
                  timeSlot={timeSlot}
                  setTimeSlot={setTimeSlot}
                  duration={duration}
                  setDuration={setDuration}
                  selectedDate={selectedDate}
                  avaliableSlots={availabileSlots || undefined}
                />
              </>
            ) : stage === 1 ? (
              <InformationForm
                fullName={fullName}
                setFullName={setFullName}
                phoneNumber={phoneNumber}
                setPhoneNumber={setPhoneNumber}
                email={email}
                setEmail={setEmail}
                linkedinProfile={linkedinProfile}
                setLinkedinProfile={setLinkedinProfile}
                invites={invites}
                setInvites={setInvites}
                onBack={() => setStage(0)}
                onConfirm={() => submitForm()}
                selectedCode={selectedCode}
                setSelectedCode={setSelectedCode}
                captchaComponent={
                  <ReCAPTCHA
                    sitekey={captchaKey}
                    onChange={onCaptchaChange}
                  />
                }
              />
            ) : null}
          </div>
        </>
      )}

      {/* Footer CTA */}
<Footer/>
    </div>
  );
}