"use client";
import { FC, useState } from "react";
import sign_up_bg from "@/assets/auth/sign_up_bg.svg";
import sign_up_main from "@/assets/auth/sign_up_main.svg";
import searchIcon from "@/assets/auth/icons/search.svg";
import calendarIcon from "@/assets/auth/icons/calendar.svg";
import lightbulbIcon from "@/assets/auth/icons/lightbulb.svg";
import paytmIcon from "@/assets/auth/icons/paytm.svg";
import swiggyIcon from "@/assets/auth/icons/swiggy.svg";
import olaIcon from "@/assets/auth/icons/ola.svg";
import unacademyIcon from "@/assets/auth/icons/unacademy.svg";
import logo_white from "@/assets/logo_white.png";
import ATG from "@/assets/auth/icons/ATG.svg"
import burgeon from "@/assets/auth/icons/burgeon.svg";
import humm from "@/assets/auth/icons/humm.svg";
import image from "@/assets/auth/icons/image.svg";
import Image from "next/image";
import Link from "next/link";

interface SignupLeftProps {
}

const features = [{
    title: "Personalized Interview Questions",
    description: "Get AI-generated questions tailored to your role and experience.",
    icon: searchIcon
},
{
    title: "Automated Scheduling",
    description: "Seamlessly schedule interviews and follow-ups with built-in calendar integrations.",
    icon: calendarIcon
},
{
    title: "Smart Question Generator",
    description: "Automatically generate targeted questions for any role or industry.",
    icon: lightbulbIcon
}]

// const companyLogos = [paytmIcon, swiggyIcon, olaIcon, unacademyIcon];
const companyLogos = [ATG, humm, image, burgeon];

const SignupLeft: FC<SignupLeftProps> = () => {

    return (
        <div className="w-full h-full relative pt-0 flex flex-col justify-center items-center">

            <div className="h-screen max-h-[1024px] flex flex-col items-center justify-center relative">

                {/* MAIN UPPER IMAGE */}
                <Image
                    src={sign_up_main}
                    alt="sign_up_pic"
                    className="block md:hidden"
                />

                {/* LOGO */}
                <div className="absolute top-6 left-0">
                    <Link href={"/"}>
                        <Image
                            className="mx-20"
                            src={logo_white} // replace with your image path
                            alt="Description of the image"
                        />
                    </Link>
                </div>


                {/* ALL TEXT FEATURES */}
                <div className="flex flex-col gap-[42px] justify-center text-white font-inter mx-20  md:mt-16">
                    <h1 className="text-[40px] font-bold">Streamline your hiring process with AI interviews</h1>
                    <div className="flex flex-col gap-[24px]">
                        {features.map((detail, index) => (
                            <div key={index} className="flex gap-2">
                                <Image
                                    src={detail.icon}
                                    alt="icon"
                                    className="w-[20px] h-[20px]"
                                />
                                <div>
                                    <h3 className="text-[16px] font-bold">{detail.title}</h3>
                                    <p className="text-[14px] font-normal">{detail.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex text-center mx-20 mt-[160px]">
                    <span className="text-[24px] font-bold text-[#FFFFFF99]">Trusted By Leading Companies</span>
                </div>

                {/* ALL HORIZONTAL COMPANY LOGOS */}
                <div className="flex gap-[56px] mx-20 mt-[20px]">
                    {companyLogos.map((logo, index) => (
                        <div key={index}>
                            <Image
                                src={logo}
                                alt="icon"
                            />
                        </div>
                    ))}
                </div> 

            </div>


            {/* DOWN SIDE BACKGROUND PHOTO  */}
            {/* <Image
                src={sign_up_bg}
                alt="sign_up_pic"
                className="absolute bottom-0 left-0 -z-1"
            /> */}
        </div>
    );
};

export default SignupLeft;