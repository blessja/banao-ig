"use client";

import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { CustomSpinner } from "@/svg";
import React, { FC, useState } from "react";
import dollarIcon from "@/assets/currency-dollar.svg";
import addAssessmentIcon from "@/assets/document-check.svg";
import Image from "next/image";

interface TimelProps {
  closeFunc: () => void;
  openConfirmPaymentModal: () => void;
  setOrderPayment: (value: number) => void;
}

const AssessmentModal: FC<TimelProps> = ({
  closeFunc,
  openConfirmPaymentModal,
  setOrderPayment,
}) => {
  const { toast } = useToast();
  const initialForm = {
    assessment: "",
  };
  const [loading, setLoading] = useState(false);
  const [amountInAssessment, setAmountInAssessment] = useState("");
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState<{
    assessment: string | null;
  }>({
    assessment: null,
  });

  const validate = () => {
    let valid = true;
    const newErrors = { assessment: "" };

    if (!formData.assessment) {
      newErrors.assessment = "Number of Assessment is required";
      valid = false;
    }
    if (!formData.assessment || Number(formData.assessment) < 1) {
      newErrors.assessment = "Invalid input";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setAmountInAssessment(String(Number(e.target.value) * 5));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (validate()) {
      setOrderPayment(Number(amountInAssessment));
      openConfirmPaymentModal();
      // setFormData(initialForm);
      // closeFunc();
    }
    setLoading(false);
  };

  console.log(formData);

  return (
    <div className=" inset-0 fixed z-50 bg-black/20 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className=" w-[500px] h-[380px] px-6 pt-6 pb-10 bg-white rounded-2xl flex-col justify-start items-start gap-10 inline-flex relative"
      >
        <div className="self-stretch justify-between items-start inline-flex">
          <p className="text-gray-800 text-2xl font-bold font-inter leading-loose">
            Add assessment
          </p>
        </div>
        <div className="self-stretch flex-col justify-start items-start gap-10 flex">
          <div className="self-stretch flex-col justify-start items-start gap-6 flex">
            {/* INPUT 1 */}
            <div className="self-stretch flex-col justify-start items-start gap-2 flex">
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                Assessments to add
              </p>
              <div
                className={`${
                  errors.assessment == null ? "border-input" : "border-red-600"
                } w-full flex items-center gap-1 rounded-md border bg-background pl-[18px]`}
              >
                <Image
                  src={addAssessmentIcon}
                  alt="cashfree logo"
                  className="w-[20px] h-[20px] object-center"
                />
                <input
                  name="assessment"
                  onChange={handleChange}
                  value={formData.assessment}
                  type="number"
                  placeholder="100"
                  className={
                    "flex h-10 w-full py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 rounded-md [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
                  }
                />
              </div>
              {errors.assessment ? (
                <p className="text-red-600 text-[12px] font-normal font-inter leading-tight">
                  {errors.assessment}
                </p>
              ) : (
                <p className="text-slate-800 text-[12px] font-normal font-inter leading-tight">
                  1 assessment = <span className="font-bold">$5</span>
                </p>
              )}
            </div>

            {/* INPUT 2 */}
            <div className="self-stretch flex-col justify-start items-start gap-2 flex">
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                Amount to be paid
              </p>

              <div className="w-full flex items-center gap-1 rounded-md border border-input bg-background pl-[18px]">
                <Image
                  src={dollarIcon}
                  alt="cashfree logo"
                  className="w-[20px] h-[20px] object-center"
                />
                <input
                  name="amountInAssessment"
                  // onChange={handleChange}
                  value={amountInAssessment}
                  disabled={true}
                  placeholder="100"
                  className={
                    "flex h-10 w-full py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  }
                />
              </div>
            </div>

            {/* BUTTONS */}
            <div className="relative z-0 w-full flex justify-end gap-[12px]">
              {/* CANCEL BUTTON */}
              <div className="relative inline-block group">
                <Button
                  variant="cubic"
                  onClick={closeFunc}
                  className="w-[140px] h-[36px] text-slate-800 peer z-10 border border-slate-800 bg-white max-w-[11.6rem] active:bg-[#F4F4F5] active:top-[0.18rem] mb-2 active:left-[0.18rem] "
                >
                  <span className="absolute inset-0 overflow-hidden">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                  </span>
                  <p className="text-slate-800 text-sm font-medium font-helvetica-neue leading-tight">
                    Cancel
                  </p>
                </Button>
                <button
                  className="w-[140px] h-[36px] absolute inset-0 peer-active:bg-white bg-black border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>

              {/* CONTINUE BUTTON */}
              <div className="relative group  w-[145px] overflow-hidden">
                <Button
                  disabled={loading}
                  type="submit"
                  variant="cubic"
                  className="w-[140px] h-[36px] active:left-[0.18rem]  active:top-[0.18rem] relative active:bg-[#5F6B7A] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-6 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-[32rem]"
                >
                  {loading ? (
                    <CustomSpinner />
                  ) : (
                    <p className="  text-white text-base font-medium leading-tight font-inter">
                      Continue
                    </p>
                  )}
                </Button>
                <button
                  className="w-[140px] h-[36px] absolute inset-0 bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AssessmentModal;
