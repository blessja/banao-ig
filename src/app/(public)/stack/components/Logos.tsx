import Image from "next/image";
import { FC } from "react";
import unacademyIcon from "@/assets/stack/icons/unacademy.svg";
import swiggyIcon from "@/assets/stack/icons/swiggy.svg";
import olaIcon from "@/assets/stack/icons/ola.svg";
import paytmIcon from "@/assets/stack/icons/paytm.svg";
import byjusIcon from "@/assets/stack/icons/byjus.svg";

interface pageProps {
}

const page: FC<pageProps> = () => {

    const logos = [byjusIcon, paytmIcon, swiggyIcon, olaIcon, unacademyIcon, swiggyIcon, byjusIcon, unacademyIcon]


    return (
        <div className="w-full h-[250px] flex flex-col justify-center items-center gap-16 font-inter text-black">

            <div className="w-[1264px] h-[24px] flex gap-[58px] relative">
                {logos.map((logo, index) => (
                    <Image key={index} src={logo} alt="logo" />
                ))}
                <div className="w-[150px] h-[24px] bg-gradient-to-r from-[#ffffff52] to-white absolute top-0 -right-2"></div>
                <div className="w-[150px] h-[24px] bg-gradient-to-l from-[#ffffff52] to-white absolute top-0 -left-2"></div>
            </div>
        </div>
    );

};

export default page;
