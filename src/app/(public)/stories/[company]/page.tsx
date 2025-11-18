"use client";
import React, { FC, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import CompanyCards from "./components/CompanyCards";
import hiring_group_img from "@/assets/stories/hiring_group__img.png";
import ellipse from "@/assets/stories/ellipse.svg";
import footerBg from "@/assets/stories/footer_bg.png";
import header_bg from "@/assets/stories/header_bg.svg";
import sendIcon from "@/assets/stories/send.svg";
import {
  privado,
  fairmatic,
  sigmoid,
  postman,
  vymo,
  billdesk,
} from "./CompanyDescription";
import ContactModal from "@/app/components/ContactModal";
import Footer from "@/app/components/footer";

interface pageProps {
  params: {
    company: string;
  };
}

const Page: FC<pageProps> = ({ params }) => {
  const { company: companyName } = useParams();
  const [modals, setModals] = useState({ wishlist: false, contact: false });
  const closeContact = () => setModals((prev) => ({ ...prev, contact: false }));
  const openContact = () => setModals((prev) => ({ ...prev, contact: true }));
  const getCompany = () => {
    if (companyName == "fairmatic") {
      return fairmatic;
    }

    if (companyName == "privado") {
      return privado;
    }

    if (companyName == "sigmoid") {
      return sigmoid;
    }

    if (companyName == "vymo") {
      return vymo;
    }

    if (companyName == "billdesk") {
      return billdesk;
    }

    if (companyName == "postman") {
      return postman;
    }
  };

  const hoverTextCSS =
    "cursor-pointer hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent";

  return (
    <div className="w-full flex justify-center items-center mt-[104px] relative">
      <div className="w-[1327px] h-fit font-Inter flex flex-col gap-[56px] z-10">
        <div className="relative w-full h-[256px] flex justify-center items-center gap-[116px]">
          <p className="w-[733px] text-[40px] font-[700] text-[#6F0CD3] z-10 bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-transparent bg-clip-text">
            {getCompany()!.headline}
          </p>

          <Image
            className="w-[415px] z-10"
            src={getCompany()!.logo}
            alt="Description of the image"
          />

          <Image className="absolute top-0 left-0 z-4" src={header_bg} alt="" />
        </div>

        <div className="w-full h-fit flex gap-8 px-4">
          <div className="w-[843px] h-fit flex flex-col gap-10">
            {/* INTRO */}
            {getCompany()!.subHeading !== "" && (
              <p className="font-[600] text-[20px] text-[#3F495B]">
                {getCompany()!.subHeading}.
              </p>
            )}

            {/* about */}
            <div className="flex flex-col gap-2">
              <p className="text-[24px] font-[700]">About</p>
              <p>{getCompany()!.about.text1}.</p>
              <p className="pt-1">{getCompany()!.about.text2}</p>
            </div>

            {/* CHALLENGE */}
            <div className="flex flex-col gap-3">
              <p className="text-[24px] font-[700]">
                {getCompany()!.challenge.heading}
              </p>
              <p>{getCompany()!.challenge.intro}</p>
              {/* radio circle */}
              <div className="flex flex-col gap-3">
                {getCompany()!.challenge.bulletPoints.map((e, index) => (
                  <div key={index} className="flex gap-2">
                    <Image
                      className="w-[20px] h-[20px] mt-[2px]"
                      src={ellipse}
                      alt="Description of the image"
                    />
                    <p>
                      <span className="font-bold ">{e.boldText}</span>
                      <span> {e.normalText}</span>
                    </p>
                  </div>
                ))}
              </div>
              <p>{getCompany()!.challenge.footer}</p>
            </div>

            {/* HELPED */}
            <div className="flex flex-col gap-3">
              <p className="text-[24px] font-[700]">How InterviewGod Helped</p>
              <p>{getCompany()!.IG_Helped.intro}</p>
              {/* radio circle */}
              <div className="flex flex-col gap-3">
                {getCompany()!.IG_Helped.bulletPoints.map((e, index) => (
                  <div key={index} className="flex gap-2">
                    <Image
                      className="w-[20px] h-[20px] mt-[2px]"
                      src={ellipse}
                      alt="Description of the image"
                    />
                    <p>
                      <span className="font-bold">{e.boldText}:</span>
                      <span> {e.normalText}.</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* IMAGE HIRING GROUP DASHBOARD */}
            <Image
              className=""
              src={hiring_group_img}
              alt="Description of the image"
            />

            {/* RESULTS */}
            <div className="w-full h-fit flex flex-col gap-3">
              <p className="text-[24px] font-[700]">The Results</p>
              <p>{getCompany()!.results.intro}:</p>
              {/* result map rows */}
              <div className="flex flex-col gap-3">
                {getCompany()!.results.bulletPoints.map((e, index) => (
                  <div key={index} className="flex gap-2">
                    <Image
                      className="w-[20px] h-[20px] mt-[2px]"
                      src={ellipse}
                      alt="Description of the image"
                    />
                    <p>
                      <span className="font-bold text-[#6F0CD3]">
                        {e.boldText}
                      </span>
                      <span> {e.normalText}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* QUOTE */}
            <div className="w-full h-[200px] flex flex-col gap-6 justify-center items-center p-6 bg-[#FEF2F8] rounded-[24px]">
              <p className="text-[24px] font-[700] bg-gradient-to-r from-[#EC85F5] via-[#FB7EB0] to-[#FC9F96] text-transparent bg-clip-text">
                “{getCompany()!.quote.text}”
              </p>
              <p className="w-full bg-gradient-to-r from-[#EC85F5] via-[#FB7EB0] to-[#FC9F96] text-transparent bg-clip-text">
                ~ {getCompany()!.quote.by}
              </p>
            </div>

            {/* difference */}
            <div className="w-full h-[188px] flex flex-col gap-2">
              <p className="text-[24px] font-[700]">
                {getCompany()!.IG_differenceOrAdvantage.heading}
              </p>
              <p>{getCompany()!.IG_differenceOrAdvantage.text}.</p>
            </div>

            {modals.contact && <ContactModal closeFunc={closeContact} />}
            <div className="w-[1280px]">
              <Footer  />
            </div>
          </div>
          {/* SIDE BAR */}
          <div className="w-[405px] h-fit flex flex-col gap-10 rouned-[16px]">
            <CompanyCards isSidebar={true} companyName={getCompany()} />
          </div>
        </div>
      </div>
      {/* <Image className="absolute bottom-0 left-0 z-5" src={footerBg} alt="bg" /> */}
    </div>
  );
};
export default Page;
