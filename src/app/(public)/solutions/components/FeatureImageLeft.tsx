import Image from "next/image";
import React from "react";

interface Feature {
  image: string;
  title: string;
  description: string;
}

const FeatureImageLeft = ({
  data,
  textDir,
  id,
}: {
  data: Feature;
  textDir: "left" | "right";
  id: string;
}) => {
  return (
    <div
      className="flex flex-col md:flex-row w-full px-4 sm:px-6 md:px-10 items-center justify-between mb-10 sm:mb-15 md:mb-20 gap-6 sm:gap-8 md:gap-10"
      id={id}
    >
      {/* image  */}
      <div className="w-full md:w-[666px] h-[250px] sm:h-[320px] md:h-[410px] bg-gradient-to-r from-[#6F0CD3]/30 to-[#39B4BF]/30 rounded-xl relative overflow-hidden shadow-sm">
        <Image
          src={data.image}
          alt={data.title}
          width={550}
          height={550}
          className="absolute -bottom-[1px] left-1/2 transform -translate-x-1/2 w-[80%] sm:w-[85%] md:w-auto"
        />
      </div>
      {/* text  */}
      <div className="w-full md:w-1/2">
        <h1
          className={`text-xl sm:text-2xl md:text-3xl font-bold leading-7 sm:leading-8 md:leading-10 text-center md:text-left`}
        >
          {data.title}
        </h1>
        <p
          className={`text-sm sm:text-lg md:text-xl text-center md:text-left leading-5 sm:leading-6 md:leading-7 mt-3 sm:mt-4 md:mt-5 text-[#4B5465]`}
        >
          {data.description}
        </p>
      </div>
    </div>
  );
};

export default FeatureImageLeft;
