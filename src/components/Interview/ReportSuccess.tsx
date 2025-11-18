"use client";

import { FC, useEffect, useState } from "react";
import Image from "next/image";
import check_icon from "@/assets/interview/icons/check_icon.svg";


interface ReportSuccessProps {
  onClose?: () => void;
  onEditForm?: () => void;
}

const ReportSuccess: FC<ReportSuccessProps> = ({ 
  onClose,
  onEditForm,
}) => {

  const handleEditForm = () => {
    if (onEditForm) {
      onEditForm();
    }
  };

  const handleBackInterview = () => {
    if (onClose) {
      onClose();
    }
  };
  
  return (
    <div className="absolute top-[86px] right-0 bg-opacity-50 z-50 flex items-center justify-center text-center">
      <div className="flex flex-col bg-white w-[344px] h-[402px] p-4 items-center justify-center rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] relative">
        <div className="bg-[#BAFFC5] rounded-full w-[80px] h-[80px] flex items-center justify-center">
          <Image src={check_icon} alt="check icon" width={30} height={30} />
        </div>
        <h2 className="text-[20px] font-semibold text-black pt-4">Your Issue has been reported.</h2>
        <span className="text-[14px] text-[#9DA2AB] block pt-4">
          Your issue has been reported to our team. We&apos;ll follow up with you shortly via call.
        </span>

        <div className="flex flex-col w-full items-center justify-center gap-2 pt-12">
          <button
            type="button"
            onClick={handleEditForm}
            className="w-[248px] h-[40px] bg-[#1B69F8] rounded-lg text-white text-[14px] font-medium transition-all duration-200"
          >
            Edit Your Contact Info
          </button>
          <button
            type="button"
            onClick={handleBackInterview}
            className="px-4 text-[14px] py-2 text-[#8F949F] transition-colors duration-200"
          >
            Back to Interview
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportSuccess;