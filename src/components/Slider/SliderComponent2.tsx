"use client";

import React, { FC, useEffect, useState } from "react";
import { Slider } from "../ui/slider";

interface SliderProps {
  title: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}

const SliderComponent: FC<SliderProps> = ({
  title,
  value,
  onChange,
  min,
  max
 
}) => {
  const [snappedValue, setSnappedValue] = useState<number>(value);
  console.log(value);
  const handleSnapping = (newValue: number) => {
    const snapValues = [0, 50, 100]; 
    const snapped = snapValues.reduce((prev, curr) =>
      Math.abs(curr - newValue) < Math.abs(prev - newValue) ? curr : prev
    );
    setSnappedValue(snapped);
    console.log(     typeof(onChange));
    onChange(snapped);
  };
  useEffect(() => {
    handleSnapping(value);
  }, [value]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs my-2">{title}</p>
      <Slider
        value={[snappedValue]} 
        max={100}
        step={3}
        onValueChange={(values) => handleSnapping(values[0])}
        className="w-full"
      />
      <div className="flex justify-between text-xs mt-2">
        <p>Basic</p>
        <p>Intermediate</p>
        <p>Advanced</p>
      </div>
    </div>
  );
};

export default SliderComponent;