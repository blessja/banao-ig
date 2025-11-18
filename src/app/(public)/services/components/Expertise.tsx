import Image, { StaticImageData } from "next/image";
import { FC } from "react";
import ai_interview_frame from "@/assets/stack/images/ai_interview_frame.svg";
import checkIcon from "@/assets/stack/icons/check.svg"

interface ExpertiseItem {
  id: number;
  title: string;
  description: string;
}

interface PageProps {
  title : string;
  content : string;
  img: StaticImageData;
  expertise: ExpertiseItem[];
}

const Page: FC<PageProps> = ({ expertise ,title ,content , img}) => {

  return (
    <div className="w-[1064px] h-auto mt-[calc(608px-257.36px)] font-inter mx-auto flex flex-col justify-center items-center">
      <div className="w-full text-center flex flex-col justify-center items-center mb-8">
        <h1 className="w-[787px] whitespace-nowrap h-[57px] font-bold text-[40px] leading-[52px] tracking-[-2%] text-[#212C41]">
          {title}
        </h1>
        <h5 className="w-[735px] h-14 font-normal text-[20px] leading-[28px] tracking[-2%] text-[#4B5465]">
        {content}
        </h5>
      </div>
      <div className="w-full flex">
        <div className="relative w-[600px] h-[500px] rounded-3xl overflow-hidden">
          <Image
            src={img}
            alt="ai"
            fill
            className="object-cover"
          />
        </div>
 
        <div className="flex flex-col mt-11 ml-6 mb-11 gap-8">
      {expertise?.map((item) => (
        <div className="flex gap-4" key={item?.id}>
          <div className="flex-shrink-0">
            <Image
              src={checkIcon}
              alt={item?.title}
              width={48}
              height={48}
              className="w-12 h-12"
            />
          </div>
          <div className="flex flex-col gap-2">
            <h5 className="text-xl font-bold text-gray-900 leading-tight">
              {item?.title}
            </h5>
            <p className="text-lg text-gray-700 leading-relaxed">
              {item?.description}
            </p>
          </div>
        </div>
      ))}
    </div>
      </div>
    </div>
  );
};

export default Page;
