"use client";
import React, { useState, useEffect } from 'react';
import Button from '../Button/Button';

// Types for the popup props
interface BasePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
  onForceExit?: () => void;
}

 const EmergencyExitWarning: React.FC<BasePopupProps> = ({ 
  isOpen, 
  onClose, 
  onContinue, 
  onForceExit 
}) => {
  const [countdown, setCountdown] = useState(10);
  const [canExit, setCanExit] = useState(false);

  useEffect(() => {
    if (isOpen && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanExit(true);
    }
  }, [isOpen, countdown]);

  // Reset countdown when popup opens
  useEffect(() => {
    if (isOpen) {
      setCountdown(10);
      setCanExit(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 min-h-screen bg-gray-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-[604px] h-[524px] rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="flex justify-center items-center mb-6">
          <div className="flex items-center justify-center w-20 h-20 bg-red-100 rounded-full shadow-md">
            <div className="flex items-center justify-center w-8 h-8 p-4 border-[3px] border-red-600 rounded-full">
              <span className="text-red-600 text-2xl font-bold">!</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
          Emergency Exit detected!
        </h2>

        {/* Description */}
        <p className="text-[#737A87] text-sm text-center mb-6 leading-relaxed">
          You have used the emergency exit shortcut (Ctrl+Shift+O). This action is 
          considered cheating and will be logged.
        </p>

        {/* Warning Box */}
        <div className="bg-[#FFEFEF] rounded-lg p-4 mb-6">
          <h3 className="text-[#D11B1B] font-semibold mb-2">Warning</h3>
          <p className="text-[#1C1C1C] text-sm leading-relaxed">
            Your exam session will be terminated immediately. This action will be reported 
            as cheating. If you are exiting due to technical reasons, it will be recorded 
            accordingly.
          </p>
        </div>

        {/* Instructions */}
        <p className="text-black text-base text-left mb-6">
          Click <span className="font-semibold">&apos;Continue Exam&apos;</span> to safely return if this was unintentional.
        </p>
      
        {/* Actions */}
        <div className="flex gap-3">

          <div className="relative z-0 gap-4 flex w-full">
            <div className="relative inline-block group w-full">
              <Button
                variant="cubic"
                onClick={onForceExit}
                disabled={!canExit}
                type="submit"
                className={`relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 ${
                  !canExit
                    ? 'bg-[#ECEDEF] text-[#8F949F] cursor-not-allowed'
                    : 'bg-white text-black hover:bg-gray-50 active:bg-gray-100'
                }`}
              >
                {!canExit ? `Wait ${countdown}s...` : 'Exit'}
              </Button>
              <button
                className={`absolute peer-active:bg-white inset-0 h-9 w-full ${!canExit ? "bg-white": "bg-slate-800"} border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]`}
                id="shadow-button"

              ></button>
            </div>

            <div className="relative inline-block group w-full">
              <Button
                variant="cubic"
                onClick={onContinue}
                type="submit"
                className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black border text-white "
              >
                Continue Exam
              </Button>
              <button
                className="absolute peer-active:bg-white inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
};

export default EmergencyExitWarning