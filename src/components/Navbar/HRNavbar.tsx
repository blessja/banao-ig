import { FC } from "react";
// import interviewGodLogo from "@/assets/interviewgod-logo.png";
import HRSearchBar from "../Search/HRSearchBar";
import ProfileDropdown from "../Dropdown/ProfileDropdown";
import Link from "next/link";
import { LogoIcon } from "@/svg";
import Image from "next/image";
import helpIcon from "@/assets/help_frame.svg";

interface HRNavbarProps {}

const HRNavbar: FC<HRNavbarProps> = ({}) => {
  return (
    <header className="sticky top-0 w-full flex bg-white shadow px-4 sm:px-6 lg:px-10 py-2 justify-between 2xl:px-[calc(50vw-720px+2.5rem)] z-10">
      <Link href={"/dashboard"}>
        <LogoIcon className="scale-[0.6] sm:scale-[0.7] lg:scale-[0.8]" />
      </Link>
      <div className="flex justify-center items-center gap-3 sm:gap-6 lg:gap-8">
        {/* <HRSearchBar />
        <div className="w-0.5 h-8 bg-neutral-100 rounded-sm" /> */}
        <Link href="/help">
          <div className="h-8 pl-1 pr-2 py-1 bg-[#f6f6f7] rounded-[32px] justify-start items-center gap-[5px] inline-flex cursor-pointer hover:bg-[#eeeef0] transition-colors">
            <Image src={helpIcon} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
            <div className="w-0 h-6 relative" />
            <div className="text-[#2d3748] text-xs sm:text-sm font-semibold leading-tight">
              Help
            </div>
          </div>
        </Link>
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default HRNavbar;