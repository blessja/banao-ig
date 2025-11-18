"use client";

import Button from "@/components/Button/Button";
import { useToast } from "@/components/ui/use-toast";
import { CustomSpinner } from "@/svg";
import React, { FC, useEffect, useState } from "react";
import cashFreeLogo from "@/assets/phonepe-icon.svg";
import Image from "next/image";
import {
  makePaymenPhonePay,
  makePayment,
  verifyPayment,
  verifyPaymentPhonePay,
} from "@/services/payment";

interface ConfirmPaymentModalProps {
  closeFunc: () => void;
  orderPayment: number;
  addType: string;
}

const ConfirmPaymentModal: FC<ConfirmPaymentModalProps> = ({
  closeFunc,
  orderPayment,
  addType,
}) => {
  console.log(orderPayment, addType);

  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleAddCreditPayment = async () => {
    setLoading(true);
    const reqData = {
      order_amount: orderPayment,
      order_type: "credit",
    };

    try {
      const paymentResponse = await makePaymenPhonePay(reqData);

      if (paymentResponse && paymentResponse?.pay_page_url) {
        window.location.href = paymentResponse?.pay_page_url;
      } else {
        setLoading(false);
        console.error("Payment response does not contain a transaction_id.");
      }
    } catch (error) {
      setLoading(false);
      console.error("Payment failed:", error);
    }
  };

  const handleTimePayment = async () => {
    setLoading(true);
    const reqData = {
      order_amount: orderPayment,
      order_type: "interview_minutes",
    };

    try {
      const paymentResponse = await makePaymenPhonePay(reqData);

      if (paymentResponse && paymentResponse?.pay_page_url) {
        window.location.href = paymentResponse?.pay_page_url;
      } else {
        setLoading(false);
        console.error("Payment response does not contain a transaction_id.");
      }
    } catch (error) {
      setLoading(false);
      console.error("Payment failed:", error);
    }
  };

  const handleAssessmentPayment = async () => {
    setLoading(true);
    const reqData = {
      order_amount: orderPayment,
      order_type: "assessment_counts",
    };

    try {
      const paymentResponse = await makePaymenPhonePay(reqData);
      console.log("Payment response:", paymentResponse);
      if (paymentResponse && paymentResponse?.pay_page_url) {
        window.location.href = paymentResponse?.pay_page_url;
      } else {
        setLoading(false);
        console.error("Payment response does not contain a transaction_id.");
      }
    } catch (error) {
      setLoading(false);
      console.error("Payment failed:", error);
    }
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    console.log(addType);
    if (addType == "time") {
      handleTimePayment();
    } else if (addType == "assessment") {
      handleAssessmentPayment();
    } else {
      handleAddCreditPayment();
    }
  };

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <div className=" inset-0 fixed z-50 bg-black/20 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className=" w-[500px] h-[564px] px-6 pt-6  bg-white rounded-2xl flex-col justify-start items-start gap-[40px] inline-flex relative"
      >
        <div className="self-stretch justify-between items-start inline-flex">
          <p className="text-gray-800 text-2xl font-bold font-inter leading-loose">
            Confirm payment
          </p>
        </div>

        {/* DESCRIPTION */}
        <div className="self-stretch flex-col justify-start items-start gap-2 flex">
          <div className="w-full h-[32px] text-sm font-normal font-inter text-[#596171] leading-tight border-b-[1px] border-[#E1E2E5] flex justify-between items-center">
            <p>Balance summary</p>
            <p>Description</p>
          </div>

          <div className="w-full h-[32px] text-slate-800 text-sm font-medium font-inter leading-tight border-b-[1px] border-[#E1E2E5] flex justify-between items-center">
            <p className="font-semibold">Your credit purchase</p>
            <p>${orderPayment}</p>
          </div>

          <div className="w-full h-[32px] text-slate-800 text-sm font-medium font-inter leading-tight border-b-[1px] border-[#E1E2E5] flex justify-between items-center">
            <p className="font-semibold">Negative balance settlement</p>
            <p>-$0.00</p>
          </div>

          <div className="w-full h-[32px] text-slate-800 text-sm font-medium font-inter leading-tight border-b-[1px] border-[#E1E2E5] flex justify-between items-center">
            <p className="font-semibold">GST (18%)</p>
            <p>${orderPayment ? (orderPayment * 0.18).toFixed(2) : 0}</p>
          </div>

          <div className="w-full h-[32px] text-slate-800 text-sm font-medium font-inter leading-tight border-b-[1px] border-[#E1E2E5] flex justify-between items-center">
            <p className="font-semibold">Total cost after purchase</p>
            <p>${orderPayment ? (orderPayment * 1.18).toFixed(2) : 0}</p>
          </div>
        </div>

        {/* PAYMENT METHOD */}
        <div className="w-full h-fit text-sm font-normal font-inter text-[#596171] leading-tight flex flex-col gap-2 justify-between items-start">
          <p>Payment method</p>
          <div className="w-full h-[56px] rounded-[8px] border-[1px] border-[#ECEDEF] flex items-center gap-[4px]">
            {/* <Image
              src={cashFreeLogo}
              alt="cashfree logo"
              className="w-[50px] h-[50px] object-center"
            /> */}
            <span className=" ml-2 font-bold text-base text-black">
              PhonePe
            </span>
          </div>
          <p className="text-[11px] text-black font-normal">
            By continuing you agree to our{" "}
            <a
              href="/terms-and-conditions"
              target="_blank"
              className="text-[#1b69f8]"
            >
              service credit terms
            </a>
            . Paid credits are non-refundable and expire one year from purchase
            date.
          </p>
        </div>

        {/* BUTTONS */}
        <div className="relative z-0 w-full flex justify-end gap-[12px] overflow-hidden">
          <div className="relative inline-block group ">
            <Button
              variant="cubic"
              onClick={closeFunc}
              className="w-[126px] h-[36px] text-slate-800 peer z-10 border border-slate-800 bg-white max-w-[11.6rem] active:bg-[#F4F4F5] active:top-[0.18rem] mb-2 active:left-[0.18rem] "
            >
              <span className="absolute inset-0 overflow-hidden">
                <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
              </span>
              <p className="text-slate-800 text-sm font-medium font-helvetica-neue leading-tight">
                Back
              </p>
            </Button>
            <button
              className="w-[126px] h-[36px] absolute inset-0 peer-active:bg-white bg-black border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>

          <div className="relative group w-[210px]">
            <Button
              disabled={loading}
              type="submit"
              variant="cubic"
              className="w-[204px] h-[36px] active:left-[0.18rem]  active:top-[0.18rem] relative active:bg-[#5F6B7A] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-6 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-[32rem]"
            >
              {loading ? (
                <CustomSpinner />
              ) : (
                <p className="text-[14px] text-white text-base font-normal leading-tight font-inter whitespace-nowrap">
                  Confirm Payment
                </p>
              )}
            </Button>
            <button
              className="w-[205px] h-[36px] absolute inset-0 bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ConfirmPaymentModal;
