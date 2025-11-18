import React from "react";
import Button from "@/components/Button/Button";

interface LowBatteryWarningProps {
  isOpen: boolean;
  isCharging: boolean;
  onContinue: () => void;
}

const LowBatteryWarning: React.FC<LowBatteryWarningProps> = ({
  isOpen,
  isCharging,
  onContinue,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed top-24 left-0 right-0 bottom-0 z-50 flex items-center justify-center bg-white">
      <div className="w-[684px] p-10 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-center items-center gap-8">
        <div className="relative w-20 h-20 bg-yellow-50 rounded-full flex items-center justify-center">
          <div className="w-11 h-11 bg-yellow-500 rounded flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        <div className="self-stretch flex flex-col justify-start items-center gap-8">
          <div className="flex flex-col justify-center items-center gap-4">
            <div className="self-stretch text-center justify-start text-zinc-900 text-3xl font-bold font-['Inter'] leading-10">
              Caution! Low Battery
            </div>
            <div className="w-96 text-center justify-start text-gray-500 text-base font-normal font-['Inter'] leading-normal">
              Your device battery is running low.
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-center gap-10">
            <div className="self-stretch p-3 bg-yellow-50 rounded-lg flex flex-col justify-start items-start gap-3">
              <div className="self-stretch justify-start text-yellow-600 text-base font-bold font-['Inter'] leading-normal">
                Instruction :
              </div>
              <div className="self-stretch justify-start text-zinc-900 text-base font-normal font-['Inter'] leading-normal">
                Please plug in your device to continue the session smoothly.
              </div>
            </div>
            <div className="relative w-full z-0">
              <div className="relative w-full inline-block group">
                <Button
                  variant="cubic"
                  type="button"
                  onClick={onContinue}
                  disabled={!isCharging}
                  className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem] active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <p className="text-sm font-medium font-inter leading-tight">
                    Continue
                  </p>
                </Button>
                <button
                  className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem] peer-disabled:hidden"
                  id="shadow-button"
                  disabled={!isCharging}
                ></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LowBatteryWarning;
