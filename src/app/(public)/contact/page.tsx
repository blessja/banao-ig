"use client";

import Button from "@/components/Button/Button";
import { email_confirm } from "@/services/authentication";
import { CustomSpinner } from "@/svg";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import background from "@/assets/LandingPageBackgrounds2.png";
import companyLogo from "@/assets/interviewgod-logo.png";
import { Input } from "@/components/ui/input";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { toast, useToast } from "@/components/ui/use-toast";
import { joinContactAPI } from "@/services/general";
import { cn } from "@/utils/cn";
import Navbar from "@/app/components/navbar";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/services/checkLoggedIn";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { MainState } from "@/store/store";
import { useSelector } from "react-redux";
import Head from "next/head";

const Page = () => {
  const { toast } = useToast();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const initialForm = {
    email: "",
    name: "",
    phone: "",
  };
  const [formData, setFormData] = useState(initialForm);
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);
  const [errors, setErrors] = useState<{
    email: string | null;
    name: string | null;
    phone: string | null;
  }>({
    email: null,
    name: null,
    phone: null,
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
  };
  const validate = () => {
    let valid = true;
    const newErrors = { email: "", name: "", phone: "" };

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Invalid email address";
      valid = false;
    }

    if (!formData.email) {
      newErrors.email = "Email address required";
      valid = false;
    }

    if (!formData.name) {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (!formData.phone.match(/^\d{10}$/)) {
      newErrors.phone = "Phone number must be 10 digits";
      valid = false;
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (validate()) {
      try {
        const response = await joinContactAPI(formData);
        router.push("/thank-you");
        // toast({
        //   variant: "success",
        //   description: "Congrats, Form submitted successfully",
        // });
        setFormData(initialForm);
        //closeFunc();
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

  useEffect(() => {
    document.title =
      "Interview God - Contact | Get Started with AI Recruitment";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Reach out to us for inquiries or support. Let Interview God guide your recruitment journey with innovative AI technology."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Reach out to us for inquiries or support. Let Interview God guide your recruitment journey with innovative AI technology.";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Interview God - Contact | Get Started with AI Recruitment"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content =
        "Interview God - Contact | Get Started with AI Recruitment";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Reach out to us for inquiries or support. Let Interview God guide your recruitment journey with innovative AI technology."
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Reach out to us for inquiries or support. Let Interview God guide your recruitment journey with innovative AI technology.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <>
      <div>
        <div className="top-0">{checkLoggedIn ? <HRNavbar /> : <Navbar />}</div>
        <div className="absolute right-0 top-0 h-lvh -z-20">
          <Image
            className="relative h-lvh w-full"
            src={background}
            alt="Description of the image"
          />
        </div>
        <div className="flex items-center justify-center mt-25">
          <h1 className="font-bold text-4xl">Contact Us</h1>
        </div>
        <div className=" inset-0 fixed z-50 bg-transparent flex justify-center items-center mt-30">
          <form
            onSubmit={handleSubmit}
            className=" w-[90vw] md:w-[30rem] px-6 pt-6 pb-10 bg-white rounded-2xl flex-col justify-start items-start gap-10 inline-flex relative"
          >
            <div className="self-stretch justify-between items-start inline-flex">
              <p className="text-gray-800 text-2xl font-bold font-inter leading-loose">
                Contact us
              </p>
              <div className="w-8 h-8 bg-white rounded-lg border border-zinc-100 absolute top-6 right-6 flex justify-center items-center">
                <XMarkIcon
                  //onClick={closeFunc}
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
                  <p className="text-[10px] text-red-600">
                    {errors.name == null ? "" : errors.name}
                  </p>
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
                  <p className="text-[10px] text-red-600">
                    {errors.email == null ? "" : errors.email}
                  </p>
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
                  <p className="text-[10px] text-red-600">
                    {errors.phone == null ? "" : errors.phone}
                  </p>
                </div>
                <div className="relative z-0 w-full">
                  <div className="relative w-full group inline-block">
                    <Button
                      disabled={loading}
                      type="submit"
                      variant="cubic"
                      className="active:left-[0.18rem]  active:top-[0.18rem] relative active:bg-[#5F6B7A] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-6 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-[32rem]"
                    >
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
      </div>
    </>
  );
};
export default Page;
