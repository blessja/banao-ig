"use client";
import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import one from "@/assets/homepage/people/one.jpg";
import two from "@/assets/homepage/people/two.jpg";
import three from "@/assets/homepage/people/three.jpg";
import four from "@/assets/homepage/people/four.jpg";
import Image from "next/image";
import quotes from "@/assets/homepage/quotes.svg";

const testimonials = [
  {
    title: "Made hiring so much faster",
    desc: "We were able to cut our screening time in half. The automated evaluations helped us focus only on the best candidates, which saved our recruiters countless hours.",
    name: "Amit Mishra",
    role: "CEO at Humm",
    image: two,
  },
  {
    title: "Fair and Secure Assessments",
    desc: "The proctoring and monitoring features gave us confidence that every test was fair. We could trust the results and make decisions without second-guessing the process.",
    name: "Anita Sharma",
    role: "HR Manager at Myntra",
    image: one,
  },
  {
    title: "Reports That Actually Made Sense",
    desc: "The skill-wise reports provided detailed insights into each candidate's strengths. This helped our team match candidates to roles more effectively and improved overall hiring quality.",
    name: "David Kim",
    role: "Talent Acquisition Lead at Banao",
    image: three,
  },
  {
    title: "Streamlined Our Workflow",
    desc: "The platform is intuitive and has significantly streamlined our entire recruitment workflow. Our team can now focus on what matters most—finding the right talent.",
    name: "Priya Singh",
    role: "Director of HR at Burgeon",
    image: four,
  },
];

const NewComponent5 = () => {
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const cardWidth = 327;
  const gap = 24;
  const totalItems = testimonials.length;

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setIndex((prev) => prev - 1);
  };

  useEffect(() => {
    if (!isTransitioning) return;

    const timer = setTimeout(() => {
      setIsTransitioning(false);

      // Reset to equivalent position for infinite loop
      if (index >= totalItems) {
        setIndex(0);
      } else if (index < 0) {
        setIndex(totalItems - 1);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [index, isTransitioning, totalItems]);

  return (
    <div className="sm:mt-48 mt-10 sm:mb-39 mb-20">
      <h1 className="sm:font-semibold font-bold sm:text-[44px] text-2xl text-center mb-10">
        Trusted by 200+ Companies
      </h1>

      <h3 className="sm:hidden text-xl font-bold leading-7 mt-20 mb-10 mx-3">What our customers are saying</h3>

      {/* carousel */}
      <div className="flex gap-[100px] items-center min-h-[320px] sm:ml-20 ml-3">

        {/* controls */}
        <div className=" hidden sm:flex flex-col justify-between min-h-[320px]">
          <Image
            src={quotes}
            alt="quotes"
            className="w-22 h-18 text-blue-600"
          />
          <h2 className="font-normal text-3xl">
            What <br /> our customers <br /> are saying
          </h2>
          {/* buttons */}
          <div className="flex gap-4 items-center justify-start">
            <button
              className="h-[44px] w-[44px] rounded-full flex items-center justify-center text-[#737780] bg-[#F5F5F5] hover:bg-gray-300 transition-colors "
              onClick={handlePrev}
              disabled={isTransitioning}
            >
              <ArrowLeft className="w-[20px] h-[20px]" />
            </button>

            <button
              className="h-[44px] w-[44px] rounded-full flex items-center justify-center text-white bg-[#2970EA] hover:bg-blue-700 transition-colors "
              onClick={handleNext}
              disabled={isTransitioning}
            >
              <ArrowRight className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>

        {/* messages */}
        <div className="overflow-x-auto scrollbar-hidden w-full">
          <div
            className={`flex gap-6 ${
              isTransitioning
                ? "transition-transform duration-500 ease-in-out"
                : ""
            }`}
            style={{
              transform: `translateX(-${index * (cardWidth + gap)}px)`,
            }}
          >
            {[...testimonials, ...testimonials, ...testimonials].map(
              (item, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 flex flex-col justify-between bg-[#E8F0FE] p-5 rounded-lg shadow-sm w-[327px] gap-4 opacity-100 transition-opacity duration-300"
                >
                  <div className="flex flex-col gap-4">
                    <h3 className=" text-xl sm:text-2xl leading-snug">
                      &quot;{item.title}&quot;
                    </h3>
                    <p className="sm:text-base text-sm leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                      <Image
                        src={item.image}
                        alt="image"
                        className="object-cover h-full w-full "
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-semibold">{item.name}</span>
                      <span className="text-xs text-gray-500">{item.role}</span>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewComponent5;
