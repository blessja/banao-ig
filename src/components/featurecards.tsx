import React from "react";
const FeatureCard = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="w-full sm:h-80 h-72 relative bg-white rounded-[20px] shadow-lg border border-gray-200 overflow-hidden px-6 sm:pt-6 pt-4 flex flex-col items-center cursor-pointer">
      <div className="text-center mb-4 flex flex-col gap-1">
        <h3
          className=" text-2xl leading-6 sm:text-3xl font-bold  bg-gradient-to-r from-[rgba(111,12,211,1)]  to-[rgba(57,180,191,1)] 
   text-transparent [background-clip:text] [-webkit-background-clip:text] "
        >
          {title}
        </h3>
        <p className="text-[#999999] text-sm ">{description}</p>
      </div>
      <div className="flex-grow w-full">{children}</div>
    </div>
  );
};

export default FeatureCard;