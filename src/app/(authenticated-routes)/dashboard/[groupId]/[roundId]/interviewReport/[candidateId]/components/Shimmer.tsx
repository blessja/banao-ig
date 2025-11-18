import React from "react";

type ShimmerFullProps = {
  className?: string;
  video?: boolean;
  lines?: boolean;
  buttons?: boolean;
};

const ShimmerFull: React.FC<ShimmerFullProps> = ({
  className = "",
  video = false,
  buttons = false,
  lines = true,
}) => {
  return (
    <div className={`w-full h-full animate-pulse ${className}`}>
      <div className="w-full h-full flex flex-col gap-4">
        <div className="w-full rounded-lg bg-gray-300 dark:bg-neutral-700 h-[40%]"></div>

        {/*lines  */}
        <div className="flex-1 flex flex-col gap-3">
          <div className="h-6 rounded bg-gray-300 dark:bg-neutral-700 w-3/4" />
          <div className="h-4 rounded bg-gray-300 dark:bg-neutral-700 w-full" />
          <div className="h-4 rounded bg-gray-300 dark:bg-neutral-700 w-5/6" />
          <div className="h-4 rounded bg-gray-300 dark:bg-neutral-700 w-2/3" />

          <div className="mt-auto">
            <div className="h-10 rounded bg-gray-300 dark:bg-neutral-700 w-1/3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShimmerFull;
