import React from "react";

type LoaderProps = {
  heading?: string; // new prop
  text?: string; // subheading / main text
  description?: string; // extra info
};

const Loader: React.FC<LoaderProps> = ({
  heading = "Please wait",
  text = "Loading...",
  description = "This may take a few seconds...",
}) => {
  return (
    <div className="w-[604px] px-6 pt-6 pb-8 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-8 overflow-hidden">
      <div className="flex flex-col justify-center items-center min-h-[200px] p-6">
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          {heading}
        </h2>

        {/* Main text */}
        <p className="text-xs font-light text-gray-800 text-center">{text}</p>
      </div>
    </div>
  );
};

export default Loader;
