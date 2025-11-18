import React from "react";

const PlaceholderIcon = () => <div className="w-8 h-8 bg-gray-300 rounded" />;

const BorderCards = ({ image, label }: { image: string; label: string }) => {
  return (
    <div className="w-32 h-32 flex-shrink-0 p-4 bg-white rounded-2xl shadow-lg border border-blue-100 flex flex-col justify-center items-center gap-2.5">
      <PlaceholderIcon />
      <p className="text-center text-black text-base font-normal leading-tight">
        {label}
      </p>
    </div>
  );
};

export default BorderCards;