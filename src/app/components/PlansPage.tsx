"use client";
import Navbar from "@/app/components/navbar";
import Button from "@/components/Button/Button";
import React, { FC, useState } from "react";
import Checkyes from "@/svg/custom/checkyes";
import Checkno from "@/svg/custom/checkno";
import Iicon from "@/svg/custom/iicon";
import { useRouter } from "next/navigation";
import ContactModal from "@/app/components/ContactModal";
import { isLoggedIn } from "@/services/checkLoggedIn";
import { makePayment, verifyPayment } from "@/services/payment";
import { CustomSpinner } from "@/svg";
import ConfirmPaymentModal from "../(authenticated-routes)/dashboard/workspacepreferences/components/modals/ConfirmPaymentModal";
import { ChevronDown, Shield } from "lucide-react";
import graph from "@/assets/logos/graph.svg";
import Image from "next/image";
import party from "@/assets/logos/party.svg";
import clock from "@/assets/logos/clock.svg";
import reset from "@/assets/logos/reset.svg";
import FotterCard from "../(public)/solutions/components/FotterCard";
interface FAQItem {
  question: string;
  answer: string;
}
const PlanCard = ({
  title,
  price,
  description,
  buttonStyle,
  buttonName,
  customColor,
  isLast,
  onClick,
  bgColor,
  borderColor,
  loading,
}: any) => {
  return (
    <div
      className={`flex flex-col items-center mt-8 bg-white ${
        !isLast && "border-r border-[#A2C2FC]"
      }`}
    >
      <h1 className="text-2xl font-bold">{title}</h1>
      <p>{price}</p>
      <p className="text-slate-700 text-sm">{description}</p>
      <div className="flex flex-col z-10 pt-4 gap-4">
        <div className="relative inline-block group">
          <Button
            variant="cubic"
            className={`relative peer active:bg-${customColor} active:left-[0.20rem] active:top-[0.20rem] z-10 py-3.5 text-sm font-medium leading-tight  ${buttonStyle}`}
            onClick={onClick}
            disabled={loading}
          >
            <span className="absolute inset-0 overflow-hidden ">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
            </span>
            {loading ? (
              <div className="h-[18px] flex justify-center items-center w-[78px]">
                <CustomSpinner />
              </div>
            ) : (
              <div>{buttonName}</div>
            )}
          </Button>
          <button
            className={`absolute inset-0 h-9 w-full ${bgColor} border ${borderColor} -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]`}
            id="shadow-button"
          ></button>
        </div>
      </div>
    </div>
  );
};

const PlansPage = ({ isLoggedIn }: { isLoggedIn?: boolean | null }) => {
  const router = useRouter();
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({
    free: false,
    starter: false,
    growth: false,
    enterprise: false,
  });
  const [modals, setModals] = useState({
    creditModal: false,
    assessmentModal: false,
    timeModal: false,
    confirmPaymentModal: false,
  });
  const openConfirmPaymentModal = () =>
    setModals((prev) => ({ ...prev, confirmPaymentModal: true }));
  const [addType, setAddType] = useState("");
  const [orderPayment, setOrderPayment] = useState(0);
  const closeConfirmPaymentModal = () =>
    setModals((prev) => ({ ...prev, confirmPaymentModal: false }));

  // const handleGetStarted = async (type: string) => {
  //   const checklogin = await isLoggedIn();
  //   if (type !== "enterprise" && !checklogin) {
  //     router.push("/signup");
  //     return;
  //   }

  //   if (type === "free") {
  //     router.push("/dashboard");
  //   } else if (type === "enterprise") {
  //     router.push("/contact");
  //   } else {
  //     setLoading((prev) => ({ ...prev, [type]: true }));

  //     // setOrderPayment(type === "starter" ? 100 : 500);
  //     openConfirmPaymentModal();
  //     setLoading((prev) => ({ ...prev, [type]: false }));
  //   }
  // };

  const faqData: FAQItem[] = [
    {
      question: "What is Pay Per Use pricing?",
      answer:
        "You only pay for the exact minutes you use during interviews, assessments, or screenings. No monthly fees, no unused subscription costs - just transparent, usage-based billing.",
    },
    {
      question: "Can I get a refund for no-shows?",
      answer:
        "Yes! If a candidate doesn't show up or your session ends within the first 5 minutes, you'll receive a full credit refund automatically.",
    },
    {
      question: "What if my interview ends early?",
      answer:
        "You're only charged for the actual time used. If a 60-minute interview slot ends after 35 minutes, you're only billed for 35 minutes.",
    },
    {
      question: "How do the free trial credits work?",
      answer:
        "You're only charged for the actual time used. If a 60-minute interview slot ends after 35 minutes, you're only billed for 35 minutes.",
    },
    {
      question: "Is there a minimum usage requirement?",
      answer:
        "No minimum usage required! Use as little or as much as you need. Credits don't expire and there are no monthly commitments.",
    },
  ];

  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});

  const toggleItem = (index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleAddClick = (type: number) => {
    // console.log(`Adding ${type}`);
    if (!isLoggedIn) {
      router.push("/login");
    } else {
      setOrderPayment(type == 0 ? 100 : type == 1 ? 1000 : 5000);
      openConfirmPaymentModal();
    }
  };

  return (
    <div className={`w-full overflow-hidden `}>
      <div className={`mb-12 ${isLoggedIn ? "mt-12" : "mt-25"}`}>
        <div className="self-stretch text-center justify-center bg-gradient-to-r from-[#6F0CD3]  to-[#39B4BF] bg-clip-text text-transparent text-4xl w-fit mx-auto font-bold   leading-[52px] mb-4">
          Simple, Transparent Pricing
        </div>

        <div className="flex justify-center mb-4">
          <div className="text-center justify-start text-zinc-500 text-base font-normal   leading-normal w-[540px]">
            Only pay for the minutes you consume. No hidden fees. No monthly
            commitments.
          </div>
        </div>

        {/* <div className="flex justify-center items-center gap-4 mb-4">
          <div className="w-40 px-10 py-3 bg-blue-500 rounded-lg flex justify-center items-center gap-2.5">
            <div
              className="text-center justify-start text-white text-sm font-medium   leading-tight whitespace-nowrap cursor-pointer"
              onClick={() => {
                router.push("/dashboard");
              }}
            >
              Start Free Trial
            </div>
          </div>
          <div className="w-40 px-10 py-3 rounded-lg shadow-[1px_2px_0px_0px_rgba(0,0,0,0.08)] outline outline-1 outline-stone-300 flex justify-center items-center gap-2.5 cursor-pointer">
            <div
              className="text-center justify-start text-gray-800 text-sm font-medium   leading-tight whitespace-nowrap r"
              onClick={() => {
                router.push("/");
              }}
            >
              See Use Cases
            </div>
          </div>
        </div> */}

        {/* <div className="text-center justify-start text-neutral-400 text-xs font-medium   leading-tight">
          Transparent credit-based billing. Minutes apply to interviews,
          assessments, or screenings.
        </div> */}
      </div>

      <div className="w-full h-20 relative bg-indigo-50 overflow-hidden mb-8">
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 inline-flex justify-start items-center gap-4">
          <Image width={32} height={32} src={party} alt="party" />
          <div className="justify-start text-black text-xl font-semibold   leading-7">
            Get 150 complimentary minutes monthly upon signup.
          </div>
        </div>
      </div>

      <div className="my-13">
        <div className="self-stretch text-center justify-center text-slate-800 text-4xl font-bold   leading-[52px]">
          {" "}
          Get better value with bundles.{" "}
        </div>
        <div className="self-stretch text-center justify-center text-neutral-400 text-base font-normal   leading-normal">
          Save more with higher volume purchases
        </div>
      </div>

      <div className="flex justify-center gap-6 flex-wrap">
        {/* Card 1 */}
        <div className="w-[426px] h-[302px] px-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.10)] outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-between items-center">
          <div className="w-full pt-6 pb-4 flex flex-col justify-center items-center gap-4">
            <div className="w-full flex flex-col justify-start items-center gap-2">
              <div className="w-full text-center text-black text-2xl font-bold   leading-loose">
                600 minutes
              </div>
              <div className="w-full text-center text-blue-500 text-4xl font-bold   leading-[52px]">
                $100
              </div>
            </div>
            <div className="w-full text-center text-sm">
              <span className="text-neutral-400 font-normal   leading-6">
                Interview Usage:{" "}
              </span>
              <span className="text-gray-800 font-medium   leading-6">
                $5 per session
              </span>
              <br />
              <span className="text-neutral-400 font-normal   leading-6">
                Assessment Usage:{" "}
              </span>
              <span className="text-gray-800 font-medium   leading-6">
                $3 per session
              </span>
            </div>
          </div>
          <div className="w-full px-4 pb-6 flex justify-center">
            <div className="w-full relative inline-block group">
              <Button
                variant="cubic"
                onClick={() => {
                  router.push(
                    "/dashboard/workspacepreferences?add-min=600#billing"
                  );
                }}
                className="w-full text-slate-800 peer z-10 border border-slate-800 bg-white active:bg-[#F4F4F5] active:top-[0.18rem] mb-2 active:left-[0.18rem]"
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                </span>
                <p className="text-slate-800 text-sm font-medium   leading-tight">
                  Get Started
                </p>
              </Button>
              <button
                className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>

        {/* Card 2 - Featured with Most Popular Badge */}
        <div className="w-[426px] h-[302px] px-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.08)] outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-between items-center relative">
          {/* Most Popular Badge */}
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
            <div className="w-36 p-2.5 bg-gradient-to-r from-fuchsia-400 via-pink-400 to-orange-300 rounded-lg inline-flex justify-center items-center gap-2.5">
              <div className="text-center justify-center text-white text-base font-medium   leading-normal">
                Most Popular
              </div>
            </div>
          </div>

          <div className="w-full pt-6 pb-4 flex flex-col justify-center items-center gap-4">
            <div className="w-full flex flex-col justify-start items-center gap-2">
              <div className="w-full text-center text-black text-2xl font-bold   leading-loose">
                7500 minutes
              </div>
              <div className="w-full text-center text-blue-500 text-4xl font-bold   leading-[52px]">
                $1000
              </div>
            </div>
            <div className="w-full text-center text-sm">
              <span className="text-neutral-400 font-normal   leading-6">
                Interview Usage:{" "}
              </span>
              <span className="text-gray-800 font-medium   leading-6">
                $4 per session
              </span>
              <br />
              <span className="text-neutral-400 font-normal   leading-6">
                Assessment Usage:{" "}
              </span>
              <span className="text-gray-800 font-medium   leading-6">
                $2.50 per session
              </span>
            </div>
          </div>
          <div className="w-full px-4 pb-6 flex justify-center">
            <div className=" w-full relative inline-block group">
              <Button
                variant="cubic"
                onClick={() => {
                  // handleAddClick(1);
                  router.push(
                    "/dashboard/workspacepreferences?add-min=7500#billing"
                  );
                }}
                className="w-full text-white peer z-10 border border-slate-800 bg-blue-600  active:bg-blue-700 active:top-[0.18rem] mb-2 active:left-[0.18rem]"
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                </span>
                <p className="w-full text-white text-sm font-medium   leading-tight">
                  Get Started
                </p>
              </Button>
              <button
                className="w-full absolute inset-0 h-9 peer-active:bg-white bg-[#a2c2fc] border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="w-[426px] h-[302px] px-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.08)] outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-between items-center">
          <div className="w-full pt-6 pb-4 flex flex-col justify-center items-center gap-4">
            <div className="w-full flex flex-col justify-start items-center gap-2">
              <div className="w-full text-center text-black text-2xl font-bold   leading-loose">
                45000 minutes
              </div>
              <div className="w-full text-center text-blue-500 text-4xl font-bold   leading-[52px]">
                $5000
              </div>
            </div>
            <div className="w-full text-center text-sm">
              <span className="text-neutral-400 font-normal   leading-6">
                Interview Usage:{" "}
              </span>
              <span className="text-gray-800 font-medium   leading-6">
                $3 per session
              </span>
              <br />
              <span className="text-neutral-400 font-normal   leading-6">
                Assessment Usage:{" "}
              </span>
              <span className="text-gray-800 font-medium   leading-6">
                $2 per session
              </span>
            </div>
          </div>
          <div className="w-full px-4 pb-6 flex justify-center">
            <div className="w-full relative inline-block group">
              <Button
                variant="cubic"
                onClick={() => {
                  // handleAddClick(2);
                  router.push(
                    "/dashboard/workspacepreferences?add-min=45000#billing"
                  );
                }}
                className="w-full text-slate-800 peer z-10 border border-slate-800 bg-white active:bg-[#F4F4F5] active:top-[0.18rem] mb-2 active:left-[0.18rem]"
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                </span>
                <p className="text-slate-800 text-sm font-medium   leading-tight">
                  Get Started
                </p>
              </Button>
              <button
                className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      </div>
      <p className="text-xs font-medium text-center mt-5 text-[#999999] leading-5">
        Transparent credit-based billing. Minutes apply to interviews,
        assessments, or screenings.
      </p>
      <div className="w-[718px] mt-31 text-center justify-center text-slate-800 text-4xl font-bold   leading-[52px] mx-auto">
        What You Get With Every Minute
      </div>

      <div className="flex justify-center items-center gap-8 mt-13">
        <div className="w-80 h-60 p-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.10)] outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-center items-center gap-4">
          <div className="w-72 flex flex-col justify-start items-center gap-6">
            <div className="p-2.5 bg-indigo-50 rounded-lg inline-flex justify-start items-center gap-2.5">
              <Shield color="#4283f9" />
            </div>
            <div className="self-stretch text-center justify-start text-black text-xl font-semibold   leading-7">
              Smart Anti-Cheat Enabled{" "}
            </div>
          </div>
          <div className="self-stretch text-center justify-start text-black text-base font-normal   leading-normal">
            Advanced proctoring with AI-powered monitoring
          </div>
        </div>
        <div className="w-80 h-60 p-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.10)] outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-center items-center gap-4">
          <div className="w-72 flex flex-col justify-start items-center gap-6">
            {/* <div className="p-2.5 bg-indigo-50 rounded-lg inline-flex justify-start items-center gap-2.5"> */}
            <Image src={graph} width={52} height={52} alt="graph" />
            {/* </div> */}
            <div className="self-stretch text-center justify-start text-black text-xl font-semibold   leading-7">
              High-Fidelity Interview{" "}
            </div>
          </div>
          <div className="self-stretch text-center justify-start text-black text-base font-normal   leading-normal">
            Crystal clear video, audio, and screen sharing
          </div>
        </div>
        <div className="w-80 h-60 p-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.10)] outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-center items-center gap-4">
          <div className="w-72 flex flex-col justify-start items-center gap-6">
            <div className="p-2.5 bg-indigo-50 rounded-lg inline-flex justify-start items-center gap-2.5">
              <Image alt="clock" width={32} height={32} src={clock} />
            </div>
            <div className="self-stretch text-center justify-start text-black text-xl font-semibold   leading-7">
              Real-Time Usage Tracker
            </div>
          </div>
          <div className="self-stretch text-center justify-start text-black text-base font-normal   leading-normal">
            Monitor your credit usage as you go
          </div>
        </div>
        <div className="w-80 h-60 p-6 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(66,131,249,0.10)] outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-center items-center gap-4">
          <div className="w-72 flex flex-col justify-start items-center gap-6">
            <div className="p-2.5 bg-indigo-50 rounded-lg inline-flex justify-start items-center gap-2.5">
              <Image alt="clock" width={32} height={32} src={reset} />
            </div>
            <div className="self-stretch text-center justify-start text-black text-xl font-semibold   leading-7">
              Refundable on No-Shows
            </div>
          </div>
          <div className="self-stretch text-center justify-start text-black text-base font-normal   leading-normal">
            Get credits back for missed appointments
          </div>
        </div>
      </div>
      <div className="w-[718px] text-center justify-center text-slate-800 text-4xl font-bold   leading-[52px] mt-28 mx-auto">
        Frequently Asked Questions
      </div>
      <div className=" flex items-center justify-center mt-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="flex flex-col gap-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-stone-300 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-2.5 hover:bg-gray-50 transition-colors duration-150"
                >
                  <div className="flex-1 text-left text-black text-xl font-medium   leading-7">
                    {item.question}
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 transition-transform duration-300 ease-in-out ${
                      openItems[index] ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openItems[index]
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 py-4 border-t border-stone-200 bg-gray-50">
                    <div className="text-zinc-600 text-base font-normal   leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-[95%] mt-25 h-0 outline outline-1 outline-offset-[-0.50px] outline-[#999999] mx-auto" />

      <div className="flex flex-col items-center justify-center space-y-6 p-8">
        <div className="max-w-2xl text-center">
          <h2 className="text-slate-800 text-3xl font-bold   leading-10">
            Still confused? Talk to our team
          </h2>
        </div>
        <div className="relative inline-block group">
          <Button
            variant="cubic"
            className="w-full text-slate-800 peer z-10 border border-slate-800 bg-white active:bg-[#F4F4F5] active:top-[0.18rem] mb-2 active:left-[0.18rem]"
            gradientBGClass=""
            onClick={() => window.open("/book-a-demo", "_blank")}
          >
            <span className="absolute inset-0 overflow-hidden">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-20 before:duration-500 hover:before:translate-x-105"></span>
            </span>
            <p className="text-slate-800 text-sm font-medium   leading-tight">
              Book a Demo
            </p>
          </Button>
          <button
            className="absolute inset-0 h-9 w-full peer-active:bg-gradient-to-r peer-active:from-purple-600 peer-active:to-teal-500 bg-gradient-to-r from-purple-600 to-teal-500 border border-purple-500 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
            id="shadow-button"
          ></button>
        </div>
      </div>

      <FotterCard />
      {modals.confirmPaymentModal && (
        <ConfirmPaymentModal
          addType={addType}
          orderPayment={orderPayment}
          closeFunc={closeConfirmPaymentModal}
        />
      )}
    </div>
  );
};

export default PlansPage;
