
import React from 'react';

interface LinearProgressProps {
  progress: number; 
}

const LinearProgress: React.FC<LinearProgressProps> = ({ progress }) => {
  const progressLineWidth = 100; 
  const lineMargin = 10; 

  return (
    <div className="flex items-center w-full">
      <div className="relative flex-grow bg-gray-200 rounded-full h-1.5">
        <div
          className="absolute top-0 left-0 h-full bg-blue-500 rounded-full"
          style={{
            width: `${Math.min(progress, progressLineWidth)}%`,
            maxWidth: `${progressLineWidth}%`, 
          }}
        />
      </div>
      <span
        className="ml-2 text-xs text-black font-medium"
        style={{
          whiteSpace: 'nowrap', 
        }}
      >
        {progress}%
      </span>
    </div>
  );
};

export default LinearProgress;






