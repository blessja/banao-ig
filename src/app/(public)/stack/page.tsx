"use client";
import BG1 from "@/assets/LandingPageBackgrounds2.png";
import Banner from "./components/Banner";
import HowItWorks from "./components/HowItWorks";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Logos from "./components/Logos";
import FAQ from "./components/FAQ";
import Footer from "@/app/components/footer";
import Image from "next/image";

const Page = () => {

    return (
        <div className="px-[82px] font-inter relative">

            <Image
                className="absolute z-[-1] md:top-[6rem] min-w-[50rem] -top-16 md:min-w-[auto]"
                src={BG1} // replace with your image path
                alt="Description of the image"
            />

            <Image
                src={BG1}
                alt="background image"
                className="scale-x-[-1] z-[-1] absolute top-20rem md:top-[75rem] md:-left-8 min-w-[50rem] md:min-w-[auto] left-[auto]"
            />

            <Image
                className="absolute z-[-1] -top-16 md:top-[120rem] min-w-[50rem] md:min-w-[auto]"
                src={BG1} // replace with your image path
                alt="Description of the image"
            />

            <Image
                src={BG1}
                alt="background image"
                className="scale-x-[-1] z-[-1] absolute top-20rem md:top-[190rem] md:-left-8 min-w-[50rem] md:min-w-[auto] left-[auto]"
            />

            <Banner role={""} />
            <HowItWorks />
            <WhyChooseUs />
            <Gallery />
            <Logos />
            <FAQ />
            <Footer  />
        </div>
    );
};
export default Page;
