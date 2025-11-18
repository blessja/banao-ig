"use client";

import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import { X, Calendar, ArrowRight, Check, ChevronDown } from "lucide-react";
import Button from "../Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { closePopup } from "@/store/slices/popupSlice";
import { countryCodes } from "@/constants/countryCode";
import { bookDemo } from "@/services/general";
import { useToast } from "@/components/ui/use-toast";
import { getCookie, setCookie } from "@/lib/cookieHelper";

export function BookDemo() {
  const isOpen = useSelector((state: MainState) => state.popup.isOpen);
  const dispatch = useDispatch();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState("+91");
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userId = useSelector<MainState>(state => state.authSlice.user?.id);
  const { toast } = useToast();

  const filteredCodes = countryCodes.filter(
    (code) =>
      code.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      code.code.includes(searchTerm)
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | Event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setMounted(true);

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  async function handleBookDemo() {
    setIsLoading(true);
    if (phoneNumber && selectedCode) {
      const res = await bookDemo({
        data: {
          phone: `${selectedCode}${phoneNumber}`,
          user_id: Number(userId)
        }
      });

      if (res?.status == "success") {
        toast({
          variant: "success",
          description: res?.message ?? "Demo booked successfully",
        });
        dispatch(closePopup());
        const localEmail = localStorage.getItem("email");
        const cookieValue = getCookie("isFreeDemoBook");
        let dataToStore
        if(cookieValue == null || cookieValue == undefined){
          dataToStore = [{email : localEmail , value : true}]
        } else {
          dataToStore = [...JSON.parse(cookieValue) ,{ email : localEmail , value : true}]
        }
        setCookie('isFreeDemoBook', JSON.stringify(dataToStore), 3);
        window.open(
          "https://meetings.hubspot.com/hello-interviewgodai",
          "_blank"
        );
        setIsLoading(false);
      } else {
        setIsLoading(false);
        toast({
          variant: "destructive",
          description: res?.message ?? "Something went wrong!",
        });
      }
    } else {
      setIsLoading(false);
      toast({
        variant: "destructive",
        description: "Please enter your phone number",
      });
    }
  }

  const handleSkip = () => {
    dispatch(closePopup());
    const authToken = getCookie("authToken") || "";
    const tokenSuffix = authToken.slice(-7);
    setCookie("isBookingSkip", tokenSuffix, 3);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 font-inter animate-in fade-in slide-in-from-bottom-4 slide-in-from-right-4 duration-300" role="dialog" aria-modal="true" aria-labelledby="popup-title">
      <div className="w-80 sm:w-96 h-auto sm:h-96 shadow-[2px_2px_2px_0px_rgba(156,117,208,0.08)] inline-flex flex-col justify-start items-start md:w-96 md:h-96">

        {/* Header */}
        <div className="self-stretch p-3 sm:p-4 bg-gradient-to-r from-fuchsia-400 via-pink-400 to-orange-300 rounded-tl-lg rounded-tr-lg flex flex-col justify-center items-start gap-2.5 md:p-4">
          <div className="w-72 sm:w-80 inline-flex justify-start items-center gap-3 sm:gap-4 md:w-80 md:gap-4">
            <div className="flex-1 flex justify-start items-center gap-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 relative overflow-hidden md:w-6 md:h-6">
                <Calendar className="w-3 h-4 sm:w-4 sm:h-5 absolute left-[3px] top-[2px] text-white md:w-4 md:h-5" />
              </div>
              <div className="flex-1 justify-start text-white text-lg sm:text-xl font-bold font-['Inter'] leading-6 sm:leading-7 md:text-xl md:leading-7">
                Ready for a Demo?
              </div>
            </div>
            <button
              onClick={handleSkip}
              className="w-5 h-5 sm:w-6 sm:h-6 relative overflow-hidden text-white hover:text-white/80 transition-colors md:w-6 md:h-6"
              aria-label="Close popup"
            >
              <X className="w-3 h-3 sm:w-3.5 sm:h-3.5 absolute left-[4px] sm:left-[5px] top-[4px] sm:top-[5px] md:w-3.5 md:h-3.5 md:left-[5px] md:top-[5px]" />
            </button>
          </div>
          <div className="self-stretch inline-flex justify-center items-center gap-2.5">
            <div className="flex-1 justify-start text-white text-xs sm:text-sm font-medium font-['Inter'] leading-tight md:text-sm">
              Experience AI-driven interviews live
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="self-stretch h-auto sm:h-72 p-3 sm:p-4 bg-white rounded-bl-lg rounded-br-lg outline outline-2 outline-offset-[-2px] outline-fuchsia-400 flex flex-col justify-start items-start gap-4 sm:gap-6 md:h-72 md:p-4 md:gap-6">
          <div className="self-stretch flex flex-col justify-start items-start gap-3 sm:gap-4 md:gap-4">
            <div className="self-stretch justify-start text-gray-800 text-sm sm:text-base font-normal font-['Inter'] leading-normal md:text-base">
              Smart hiring with AI assessments & live coding. Try a 15-min demo
            </div>
          </div>

          <div className="w-72 sm:w-80 flex flex-col justify-start items-start gap-3 sm:gap-3.5 md:w-80 md:gap-3.5">
            <div className="self-stretch justify-start text-black text-sm sm:text-base font-normal font-['Inter'] leading-normal md:text-base">
              Phone number
            </div>
            <div className="self-stretch inline-flex flex-col sm:flex-row justify-start items-start sm:items-center gap-2 sm:gap-2.5 md:flex-row md:items-center md:gap-2.5">
              <div className="relative w-full sm:w-auto md:w-auto" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full sm:w-auto p-2.5 sm:p-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-stone-300 flex justify-center items-center gap-1 md:w-auto md:p-3"
                  aria-haspopup="listbox"
                  aria-expanded={isDropdownOpen}
                  aria-label="Select country code"
                >
                  <div className="justify-start text-black text-sm sm:text-base font-normal font-['Inter'] leading-normal md:text-base">
                    {selectedCode}
                  </div>
                  <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 relative overflow-hidden text-gray-800 md:w-6 md:h-6" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute bottom-full mb-1 w-64 bg-white border border-gray-300 rounded-lg shadow-lg z-10" role="listbox">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                      className="w-full px-3 py-2 border-b border-gray-300 text-xs focus:outline-none"
                      aria-label="Search country codes"
                    />
                    <div className="max-h-32 overflow-y-auto">
                      {filteredCodes.length > 0 ? (
                        filteredCodes.map((code, index) => (
                          <button
                            key={`${code.code}-${index}`}
                            onClick={() => {
                              setSelectedCode(`+${code.code}`);
                              setIsDropdownOpen(false);
                              setSearchTerm("");
                            }}
                            className="w-full px-3 py-2 hover:bg-blue-50 text-left text-xs"
                            role="option"
                            aria-selected={selectedCode === `+${code.code}`}
                          >
                            {code.country} (+{code.code})
                          </button>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-xs text-gray-500">
                          No results found
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <input
                type="tel"
                value={phoneNumber}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setPhoneNumber(e.target.value.replace(/\D/g, ""))
                }
                placeholder="123456667"
                className="flex-1 w-full sm:w-auto p-2.5 sm:p-3 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-stone-300 flex justify-start items-center text-black text-sm sm:text-base font-normal font-['Inter'] leading-normal focus:outline-fuchsia-400 md:flex-1 md:p-3 md:text-base"
                pattern="[0-9]*"
                inputMode="numeric"
                aria-label="Phone number input"
                aria-required="true"
              />
            </div>
          </div>

          <div className="self-stretch flex flex-col justify-center items-center gap-3 sm:gap-4 md:gap-4">
            <div className="self-stretch h-9 sm:h-10 relative md:h-10 ml-4">
              <div className="relative w-72 sm:w-80 md:w-80 inline-block group h-full">
                {/* Shadow/background button */}
                <div className="w-72 sm:w-80 px-8 sm:px-10 py-2 left-[5px] sm:left-[7px] top-[3px] sm:top-[4px] absolute bg-gradient-to-r from-fuchsia-400 via-pink-400 to-orange-300 rounded-lg inline-flex justify-center items-center gap-2 md:w-80 md:px-10 md:left-[7px] md:top-[4px] group-hover:left-[0.313rem] group-hover:top-[0.313rem] transition-all duration-200">
                  <div className="justify-start text-slate-800 text-xs sm:text-sm font-medium font-['Inter'] leading-tight md:text-sm">
                    Join Wishlist
                  </div>
                </div>
                {/* Main button */}
                <Button
                  variant="gradient_cubic"
                  onClick={handleBookDemo}
                  disabled={isLoading}
                  className="w-72 sm:w-80 px-8 sm:px-10 py-2 left-0 top-0 absolute bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-fuchsia-400 inline-flex justify-center items-center gap-2 hover:bg-gray-50 transition-all disabled:opacity-50 md:w-80 md:px-10 active:left-[0.18rem] active:top-[0.18rem] duration-200"
                  gradientBGClass="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-orange-300"
                  aria-label="Book a demo"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-fuchsia-400 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <div className="justify-start text-slate-800 text-xs sm:text-sm font-medium font-['Inter'] leading-tight md:text-sm">
                      Book a demo
                    </div>
                  )}
                </Button>
              </div>
            </div>
            <button
              onClick={handleSkip}
              className="text-center justify-start text-neutral-400 text-xs sm:text-sm font-medium font-['Inter'] leading-tight hover:text-neutral-600 transition-colors md:text-sm"
              aria-label="Skip booking demo"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}