"use client";

import BG1 from "@/assets/LandingPageBackgrounds2.png";
import Banner from "../components/Banner";
import HowItWorks from "../components/HowItWorks";
import WhyChooseUs from "../components/WhyChooseUs";
import WhyHire from "../components/WhyHire";
import FeaturesSection from "../components/FeaturesSection";
import Gallery from "../components/Gallery";
import Logos from "../components/Logos";
import FAQ from "../components/FAQ";
import Footer from "@/app/components/footer";
import Image from "next/image";
import { FC, useState } from "react";
import { useRouter } from "next/navigation";

interface PageProps {
  params: { role: string };
  initialData: PageContent;
}

type PageContent = {
  heading: string;
  subHeading: string;
  featureHeading: string;
  featureSubHeading: string;
  features: Feature[];
  whyTitle: string;
  why: Feature[];
};

type Feature = {
  title: string;
  subTitle: string;
};

const ClientPage: FC<PageProps> = ({ params, initialData }) => {
  return (
    <div className="px-[82px] font-inter relative overflow-x-hidden">
      <Image
        className="absolute z-[-1] md:top-[6rem] -top-16 left-1/2 -translate-x-1/2 min-w-[50rem] md:min-w-[auto]"
        src={BG1}
        alt="Description of the image"
      />
      {/* <Image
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
            /> */}

      <Banner
        pageData={{
          heading: initialData?.heading,
          subHeading: initialData?.subHeading,
        }}
        role={params.role}
      />
      <FeaturesSection
        pageData={{
          featureHeading: initialData?.featureHeading,
          featureSubHeading: initialData?.featureSubHeading,
          pageFeaturesData: initialData?.features,
        }}
      />
      <WhyHire
        pageData={{
          whyTitle: initialData?.whyTitle,
          why: initialData?.why,
        }}
      />
      <HowItWorks />
      <WhyChooseUs />
      <Gallery />
      <Logos />
      <FAQ />
      <Footer  />
    </div>
  );
};

export default ClientPage;
