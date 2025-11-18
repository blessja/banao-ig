import React from "react";
import img1 from "@/assets/homepage/hired1.svg";
import img2 from "@/assets/homepage/hired2.svg";
import img3 from "@/assets/homepage/hired3.svg";
import img4 from "@/assets/homepage/hired4.svg";
import img5 from "@/assets/homepage/hired5.svg";
import img6 from "@/assets/homepage/hired6.svg";
import img7 from "@/assets/homepage/hired7.svg";
import img8 from "@/assets/homepage/hired8.svg";
import Image from "next/image";
import { GradientUnderlineIcon } from "@/svg";

const imgs = [img1, img2, img3, img4, img5, img6, img7, img8];

const HeaderClinets = () => {
  return (
    <div className="mt-20 text-3xl font-[500] flex flex-col sm:gap-20 gap-10 ">
      <h1 className="text-center">
        500+ clients. 8,000+ candidates.
        <br />
        <span
          className="   bg-gradient-to-r from-[rgba(111,12,211,1)] via-[rgba(111,12,211,1)] to-[rgba(57,180,191,1)] 
   text-transparent [background-clip:text] [-webkit-background-clip:text]"
        >
          {" "}
          Hired with{" "}
          <span
            className="relative bg-gradient-to-r from-[rgba(111,12,211,1)] via-[rgba(57,180,191,1)] to-[rgba(57,180,191,1)] 
   text-transparent [background-clip:text] [-webkit-background-clip:text]"
          >
            confidence.
            <GradientUnderlineIcon className="absolute top-10 right-5" />
          </span>
        </span>
      </h1>
      <div className="flex  gap-7  flex-wrap sm:flex-nowrap justify-center  items-center">
        {imgs.map((image, idx) => (
          <div className="flex sm:gap-7  " key={idx}>
            <Image alt="image" src={image} className=" w-14 h-14 sm:w-auto sm:h-auto object-contain" />
            {idx !== imgs.length - 1 && (
              <div className="h-[45px] border-2 border-gray-100 hidden sm:block " />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
//  <div className="flex gap-7 items-center">
//         {imgs.map((image, idx) => (
//           <div className="flex gap-7" key={idx}>
//             <Image alt="image" src={image} />
//             {idx !== imgs.length - 1 && (
//               <div className="h-[45px] border-2 border-gray-100 " />
//             )}
//           </div>
//         ))}
//       </div>
export default HeaderClinets;