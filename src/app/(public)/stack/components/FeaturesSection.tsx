"use client";

import { FC } from "react";
import FeatureCard from "./FeatureCard";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Feature = {
  title: string;
  subTitle: string;
};

type pageProps = {
  pageData : {
    featureHeading : string,
    featureSubHeading : string,
    pageFeaturesData : Feature[]
  }
}

const Page: FC<pageProps> = ({pageData}) => {

  const pinRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!pinRef.current) return;

    gsap.to(pinRef.current, {
      scrollTrigger: {
        trigger: pinRef.current,
        start: "0% 20%",
        end: "100% 90%", // Adjust length of pin
        pin: true,
        scrub: true,
        markers: false, // Remove in production
      },
    });
  }, []);


  // const featureData = [
  //   {
  //     "id": 0,
  //     "title": " Server-Side Development",
  //     "content": " Manage business logic, user authentication & request handling"
  //   },
  //   {
  //     "id": 1,
  //     "title": "Database Management",
  //     "content": "Work with SQL, NoSQL, MongoDB, PostgreSQL, MySQL for seamless data operations"
  //   },
  //   {
  //     "id": 2,
  //     "title": "API Development & Integration",
  //     "content": "Enable front-end & back-end communication with RESTful & GraphQL APIs"
  //   },
  //   {
  //     "id": 3,
  //     "title": "Cloud Computing & DevOps",
  //     "content": "Optimize performance using AWS, Azure, Google Cloud, Docker, Kubernetes"
  //   },
  //   {
  //     "id": 4,
  //     "title": "Security & Data Protection",
  //     "content": "Implement OAuth, JWT authentication, encryption, and cybersecurity best practices"
  //   },
  //   {
  //     "id": 5,
  //     "title": "Scalability & Performance Optimization",
  //     "content": "Implement OAuth, JWT authentication, encryption, and cybersecurity best practices"
  //   },
  //   {
  //     "id": 6,
  //     "title": "Scalability & Performance Optimization",
  //     "content": "Handle large user traffic with load balancing, caching (Redis, Memcached), and microservices architecture"
  //   }
  // ]


  return (
    <div className="flex w-full justify-center items-center mt-[300px] ">
      <div className="w-[1064px] h-auto flex justify-between">
        <div ref={pinRef} className="w-[491px]">
          <h1 className="font-bold text-[40px] tracking-[-2%] leading-[54px]">
           {pageData?.featureHeading}
          </h1>
          <h5 className="font-normal mt-6 text-xl leading-[28px] text-[#ABAFB7]">
            {pageData?.featureSubHeading}
          </h5>
        </div>
        <div className="w-[522px] flex flex-col">
          {pageData?.pageFeaturesData?.map((feature , index) => {
            return (
              <FeatureCard key={feature.title.trim()} id={index} title={feature?.title} content={feature?.subTitle} />
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default Page;
