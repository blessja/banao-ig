"use client";
import { InfoIcon } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import ShimmerFull from "./Shimmer";

interface props {
  children: React.ReactNode;
  heading: string;
  icon?: string;
  info?: React.ReactNode;
  loading: boolean;
  shimmerProps?: {
    video?: boolean;
    buttons?: boolean;
    lines?: boolean;
  };
}

const Card = ({
  children,
  heading,
  icon,
  info,
  shimmerProps,
  loading,
}: props) => {
  const [showInfo, setShowInfo] = useState(false);
  return (
    <div className="flex flex-col bg-white gap-4  p-6 mb-5 rounded-xl border border-gray-300">
      <div className="flex items-start justify-between">
        <div className="flex gap-4 mb-3 ">
          {icon && <Image src={icon} alt={heading} width={25} height={25} />}
          <div className="relative inline-block ">
            <h1 className="text-2xl font-bold">{heading}</h1>
            <span className="absolute left-0 bottom-[-3px] w-3/4 h-[2px] bg-black"></span>
          </div>
        </div>
        {info && (
          <div
            className="relative"
            onMouseEnter={() => setShowInfo(true)}
            onMouseLeave={() => setShowInfo(false)}
          >
            <InfoIcon size={20} className="cursor-pointer opacity-50" />
            {showInfo && (
              <div className="absolute top-3 mb-2 right-1 w-48 p-2 bg-white text-sm rounded shadow-lg z-50">
                {info}
              </div>
            )}
          </div>
        )}
      </div>
      {loading ? <ShimmerFull {...shimmerProps} /> : <div>{children}</div>}
    </div>
  );
};

export default Card;
