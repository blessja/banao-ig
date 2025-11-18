"use client";

import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { joinContactAPI } from "@/services/general";
import { CustomSpinner } from "@/svg";
import { XMarkIcon } from "@heroicons/react/24/outline";
import React, { FC, useState } from "react";

interface ContactModalProps {
  closeFunc: () => void;
}

const ContactModal: FC<ContactModalProps> = ({ closeFunc }) => {
  const { toast } = useToast();
  const initialForm = {
    email: "",
    name: "",
    phone: "",
  };
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState<{
    email: string | null;
    name: string | null;
    phone: string | null;
  }>({
    email: null,
    name: null,
    phone: null,
  });
  const validate = () => {
    let valid = true;
    const newErrors = { email: "", name: "", phone: "" };

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Invalid email address";
      toast({
        variant: "destructive",
        description: "Invalid email address",
      });
      valid = false;
    }

    if (!formData.name) {
      newErrors.name = "Name is required";
      toast({
        variant: "destructive",
        description: "Name is required",
      });
      valid = false;
    }

    if (!formData.phone.match(/^\d{10}$/)) {
      newErrors.phone = "Phone number must be 10 digits";
      toast({
        variant: "destructive",
        description: "Phone number must be 10 digits",
      });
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
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
  };
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (validate()) {
      try {
        const response = await joinContactAPI(formData);
        toast({
          variant: "success",
          description: "Congrats, Form submitted successfully",
        });
        setFormData(initialForm);
        closeFunc();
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
    <div className=" inset-0 fixed z-50 bg-black/20 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className=" w-[96vw] md:w-[35rem] px-6 pt-6 pb-10 bg-white rounded-2xl flex-col justify-start items-start gap-10 inline-flex relative"
      >
        <div className="self-stretch justify-between items-start inline-flex">
          <p className="text-gray-800 text-2xl font-bold font-inter leading-loose">
            Contact us
          </p>
          <div className="w-8 h-8 bg-white rounded-lg border border-zinc-100 absolute top-6 right-6 flex justify-center items-center">
            <XMarkIcon
              onClick={closeFunc}
              className="w-6 h-6 cursor-pointer hover:rotate-90 transition-all duration-300"
            />
          </div>
        </div>
        <div className="self-stretch flex-col justify-start items-start gap-10 flex">
          <div className="self-stretch flex-col justify-start items-start gap-6 flex">
            <div className="self-stretch flex-col justify-start items-start gap-2 flex">
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                Your Name
              </p>
              <Input
                name="name"
                onChange={handleChange}
                value={formData.name}
                placeholder="Your name"
                className={cn(
                  "py-3.5 px-4 min-h-12 placeholder:text-gray-400 text-sm font-normal text-slate-800",
                  errors.name && "border-red-600"
                )}
              />
            </div>
            <div className="self-stretch flex-col justify-start items-start gap-2 flex">
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                Your Email
              </p>
              <Input
                name="email"
                onChange={handleChange}
                value={formData.email}
                placeholder="Your work email"
                className={cn(
                  "py-3.5 px-4 min-h-12 placeholder:text-gray-400 text-sm font-normal text-slate-800",
                  errors.email && "border-red-600"
                )}
              />
            </div>
            <div className="self-stretch flex-col justify-start items-start gap-2 flex">
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                Phone
              </p>
              <Input
                name="phone"
                onChange={handleChange}
                value={formData.phone}
                placeholder="Phone number"
                className={cn(
                  "py-3.5 px-4 min-h-12 placeholder:text-gray-400 text-sm font-normal text-slate-800",
                  errors.phone && "border-red-600"
                )}
              />
            </div>
            <div className="relative z-0 w-full">
              <div className="relative w-full group inline-block">
              <Button disabled={loading} type="submit" variant="cubic" className="active:left-[0.18rem]  active:top-[0.18rem] relative active:bg-[#5F6B7A] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-6 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-[32rem]">
                {loading ? (
                  <CustomSpinner />
                ) : (
                  <p className="  text-white text-base font-medium leading-tight font-inter">
                    Submit
                  </p>
                )}
              </Button>
              <button
        className="absolute inset-0 h-9 w-full bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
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

export default ContactModal;
