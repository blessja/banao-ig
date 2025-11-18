import Image from "next/image";
import { FC } from "react";
import Group from "@/assets/stack/icons/Group.svg";

interface pageProps {
    title : string ;
    content : string;
    id: number
} 

const page: FC<pageProps> = ({title , content ,id}) => {

return (
<div className={`w-full font-inter max-w-lg flex flex-col ${id !== 0 ? "pt-12" : ""}`}>
  <div className="w-full pb-12 border-b border-[#8F949F] flex gap-4 ">
    <div className="mt-1 shrink-0 pl-2 pt-2">
      <Image
        src={Group}
        alt="group-icon"
        width={33}
        height={33}
        className="min-w-[33px]"
      />
    </div>
    
    <div className="w-[466px] flex flex-col gap-2 pt-2">
      <div className="w-[347px] min-h-[40px]">
        <h3 className="font-bold text-[23px] leading-[40px] tracking-[-2%] text-[#152137] break-words">
          {title}
        </h3>
      </div>
      <div className="w-[466px]">
        <p className="font-normal text-2xl leading-[36px] tracking-[-2%] text-[#2F394D]">
          {content}
        </p>
      </div>
    </div>
  </div>
</div>
)


}




export default page;