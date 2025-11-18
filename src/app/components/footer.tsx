"use client";

import React, { FC, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BG1 from "@/assets/LandingPageBackgrounds2.png";
import { CustomSpinner, GradientArrowIcon } from "@/svg";
import GradientTextComponent from "@/components/Text/GradientText";
import { Input } from "@/components/ui/input";
import { joinWishilistAPI } from "@/services/general";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";

interface FooterProps {
  mx?: string;
  my?: string;
}

const Footer: FC<FooterProps> = ({ mx = "20", my = "20" }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const validate = () => {
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast({ variant: "destructive", description: "Invalid email address" });
      return false;
    } else {
      return true;
    }
  };
  const handleSubmit = async () => {
    setLoading(true);
    if (validate()) {
      try {
        const response = await joinWishilistAPI(email);
        console.log("Response:", response.data);
        toast({
          variant: "success",
          description: "You are successfully joined into the wishlist",
        });
        setEmail("");
      } catch (error) {
        console.error("Error:", error);
        toast({
          variant: "destructive",
          description: "Unfortunate error occurred during form submission",
        });
      }
    }
    setLoading(false);
  };
  return (
    <>
      <div className="max-w-200 mx-auto relative">
        {/* <Image
        src={BG1}
        alt="background image"
        className="absolute z-[-1] -left-48 -top-36 md:-top-80 md:scale-x-[-1] md:left-[auto] min-w-[50rem] md:min-w-[auto]"
      /> */}
        <div
          className={`mx-4 md:mx-${mx} my-8 md:my-${my} flex justify-center md:bg-white`}
        >
          <div className="container flex flex-col sm:border border-blue-500 sm:py-8 md:py-16 py-0 px-4 sm:px-6 md:p-10 rounded-2xl">
            <div className="flex flex-col gap-4 md:flex-row justify-between mb-8 md:mb-10">
              <h4 className="text-lg sm:text-xl text-left md:text-2xl font-bold">
                <p className="text-gray-600">Ready to get started?</p>{" "}
                <span className=" bg-gradient-to-r from-purple-700 via-blue-600 to-indigo-400 inline-block   text-transparent bg-clip-text">
                  Talk to us today{" "}
                </span>
              </h4>
              <button
                onClick={() => router.push('/book-a-demo')}
                type="button"
                className="text-white w-fit bg-gradient-to-r from-purple-700 to-teal-400 hover:brightness-110 transition-all duration-200 font-medium rounded-lg text-sm px-6 my-0 py-0.5 h-10 text-center "
              >
                Contact us
              </button>
            </div>

            <div className="container mx-0 px-0 flex flex-col gap-8 sm:gap-10 md:gap-[unset] md:flex-row md:h-52 text-gray-400 justify-between">
              <div className="md:w-3/10  ">
                <div className="h-full flex flex-col justify-between gap-6 sm:gap-8 md:gap-0">
                  <div>
                    <p className="text-slate-800 font-semibold mb-1 sm:mb-2">Email us</p>
                    <Link
                      href={"mailto:hello@interviewgod.ai"}
                      className="text-sm hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent break-all"
                    >
                      hello@interviewgod.ai
                    </Link>
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed">
                      NextCoWorks, JP Nagar,
                      <br />
                      Bengaluru, Karnataka 560078
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:w-2/10  flex flex-col h-full font-normal">
                <ul className="flex flex-col gap-3 sm:gap-3.5 md:gap-2 text-sm justify-between md:h-full">
                  <li>
                    <p className="text-slate-800 mb-1 sm:mb-1.5 font-semibold">
                      Navigation
                    </p>
                  </li>
                  <li>
                    <Link
                      className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                      href="/book-a-demo"
                    >
                      {" "}
                      Contact Us{" "}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                      href="/privacy-policy"
                    >
                      {" "}
                      Privacy Policy{" "}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                      href="/terms-and-conditions"
                    >
                      {" "}
                      Terms & Conditions{" "}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                      href="/refund"
                    >
                      {" "}
                      Refund & Cancellation Policy{" "}
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="md:w-2/10  flex flex-col h-full font-normal">
                <ul className="flex flex-col gap-3 sm:gap-3.5 md:gap-2 text-sm justify-between md:h-[55%]">
                  <li>
                    <p className="text-slate-800 mb-1 sm:mb-1.5 font-semibold">
                      Social
                    </p>
                  </li>
                  <li>
                    <Link
                      className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                      href="https://www.linkedin.com/company/interviewgod/"
                      target="_blank"
                    >
                      {" "}
                      LinkedIn{""}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                      href="https://www.instagram.com/interviewgod.ai/"
                      target="_blank"
                    >
                      {" "}
                      Instagram{" "}
                    </Link>
                  </li>
                  {/* <li>
                  <Link
                    className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                    href="#"
                  >
                    {" "}
                    X/Twitter{" "}
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent"
                    href="#"
                  >
                    {" "}
                    Product Hunt{" "}
                  </Link>
                </li> */}
                </ul>
              </div>

              <div className="md:w-3/10  flex flex-col gap-2 sm:gap-3 md:gap-3.5 text-sm ">
                <p className="text-slate-800 font-semibold">Stay up to date </p>
                <p className="text-gray-400">
                  Stay informed about latest updates
                </p>

                <div className="relative w-full">
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSubmit();
                      }
                    }}
                    className=" placeholder:text-gray-400 text-slate-800"
                    placeholder="Email address"
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    type="button"
                    className="absolute inset-y-0 end-0 flex items-center pe-3"
                  >
                    {loading ? (
                      <CustomSpinner />
                    ) : (
                      <GradientArrowIcon className="cursor-pointer" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <p className="flex justify-center text-gray-400 text-xs sm:text-sm pt-10 sm:pt-12 md:pt-10 pb-2 md:pb-4">
              @{new Date().getFullYear()} InterviewGod. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
