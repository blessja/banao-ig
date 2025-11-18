import React, { FC, useEffect } from "react";

interface RangeSliderProps {
  rangeTotal: string;
  rangeValue: string;
  type?: string;
}

const RangeSlider: FC<RangeSliderProps> = ({
  rangeTotal,
  rangeValue,
  type,
}) => {
  const total = Number(rangeTotal) || 0;
  const value = Number(rangeValue) || 0;

  const rawPercent = total > 0 ? (value / total) * 100 : 0;
  const percent = Math.max(0, Math.min(rawPercent, 100));

  return (
    <div className="w-full lg:w-[346px] lg:max-w-[346px] h-fit flex flex-col gap-1 justify-end">
      <div className="w-full text-end text-[13px] font-medium font-inter">
        {rangeValue || "0"}{" "}
        {type === "Interview" ? "minutes left" : "minutes left"}
      </div>

      <div className="w-full h-[8px] rounded-md bg-[#ECEDEF]">
        {Number(rangeTotal) !== 0 ? (
          <div
            style={{ width: `${percent}%` }}
            className="h-[8px] rounded-md bg-[#152137]"
          ></div>
        ) : (
          <div
            style={{
              width: `0%`,
            }}
            className="h-[8px] rounded-md bg-[#152137]"
          ></div>
        )}
      </div>
    </div>
  );
};

export default RangeSlider;