"use client";
import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import Button from '../Button/Button';

interface BasePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
  onForceExit?: () => void;
}

const FullscreenExitWarning: React.FC<BasePopupProps> = ({ 
  isOpen, 
  onClose, 
  onContinue 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 min-h-screen bg-gray-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-[604px] h-[512px] rounded-lg shadow-lg p-8">
        {/* Warning Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
          Security Warning!
        </h1>

        {/* Description */}
        <p className="text-base text-gray-600 text-center mb-4 leading-relaxed">
          You attempted to exit fullscreen mode. This action is<br />
          being monitored for security purposes.
        </p>

        {/* Red Warning Box */}
        <div className="bg-red-50 px-6 py-2 mb-4 rounded-lg">
          <p className="text-lg text-red-600 font-semibold text-center leading-relaxed">
            Exiting Fullscreen mode will be recorded as suspicious<br />
            behaviour and may affect your results.
          </p>
        </div>

        {/* Yellow Note Section */}
        <div className="bg-yellow-50 px-6 py-2 mb-4 rounded-lg">
          <h3 className="text-base font-bold text-yellow-700 mb-3">Note :</h3>
          <div className="text-gray-800 leading-relaxed">
            <p className="">
              If you need to exit urgently, press{' '}
              <span className="font-bold text-red-600">Ctrl + Shift + Q</span>.
            </p>
            <p>Please note, this will immediately terminate your session.</p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="relative z-0 gap-4 flex w-2/3 mx-auto">
          <div className="relative inline-block group w-full">
            <Button
              variant="cubic"
              onClick={onContinue}
              type="submit"
              className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black border text-white"
            >
              Continue Exam
            </Button>
            <button
              className="absolute peer-active:bg-white inset-0 h-9 w-full border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        </div>
        </div>
    </div>
  );
};



export default FullscreenExitWarning