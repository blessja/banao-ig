"use client";
import React, { FC, useEffect, useState, useRef } from "react";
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
  max,
  step
}) => {
  const [currentValue, setCurrentValue] = useState<number>(value);
  const [isSliding, setIsSliding] = useState<boolean>(false);
  const [sliderPosition, setSliderPosition] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCurrentValue(value);
  }, [value]);

  const calculatePosition = (val: number) => {
    const percentage = ((val - min) / (max - min)) * 100;
    return percentage;
  };

  const handleValueChange = (values: number[]) => {
    const newValue = values[0];
    setCurrentValue(newValue);
    
    if (!isSliding) {
      setIsSliding(true);
    }
    
    // Use requestAnimationFrame for smooth position updates
    requestAnimationFrame(() => {
      setSliderPosition(calculatePosition(newValue));
    });
    
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Set new timeout to hide number
    timeoutRef.current = setTimeout(() => {
      setIsSliding(false);
    }, 1000);
  };

  const handleValueCommit = (values: number[]) => {
    const newValue = values[0];
    onChange(newValue);
    
    // Hide the number after a short delay when sliding ends
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsSliding(false);
    }, 800);
  };

  return (
    <div className="flex flex-col gap-4">
      <p>{title}</p>
      <div className="relative" ref={sliderRef}>
        {isSliding && (
          <div 
            className="absolute -top-10 transform -translate-x-1/2 transition-none pointer-events-none z-10"
            style={{ 
              left: `${sliderPosition}%`,
              willChange: 'transform'
            }}
          >
            <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
              {currentValue}
            </div>
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-800 mx-auto"></div>
          </div>
        )}
        <Slider
          value={[currentValue]}
          min={min}
          max={max}
          step={step}
          onValueChange={handleValueChange}
          onValueCommit={handleValueCommit}
          className="w-full"
        />
      </div>
<div className="flex justify-between text-xs mt-2">
        <p className="text-gray-400">Basic</p>
        <p className="text-gray-400">Intermediate</p>
        <p className="text-gray-400">Advanced</p>
      </div>
    </div>
  );
};

export default SliderComponent;