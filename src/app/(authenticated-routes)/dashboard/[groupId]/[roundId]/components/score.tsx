import React from 'react';

interface ScoreProps {
  completeness: number;
}

const Score: React.FC<ScoreProps> = ({ completeness }) => {
  const radius = 35;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (completeness / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="transform -rotate-90"
      >
        <circle
          stroke="#E5E7EB"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#3B82F6"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round" 
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="transition-stroke-dashoffset duration-500 ease-out"
        />
      </svg>
      <div className="absolute flex items-center justify-center text-xl font-bold">
        {completeness}
      </div>
    </div>
  );
};

export default Score;
