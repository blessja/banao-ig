"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import { check_workplace, name_register } from "@/services/authentication";
import { RippleLoader } from "@/svg";
import SignupLeft from "@/app/components/SignupLeft";

const Page = () => {
  const [token, setToken] = useState("");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const pushRouter = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEmail(localStorage.getItem("email") || "");

    setToken(localStorage.getItem("token") || "");
    setOtp(sessionStorage.getItem("otp") || "");
    // console.log(email + " ", token, " ", otp);
  }, []);

  const { toast } = useToast();
  function handleChange(e: any) {
    setName(e.target.value);
  }

  const onFormSubmit = (e: any) => {
    e.preventDefault();
    if (name === "") {
      setError("Please Enter Name");
      setTimeout(() => {
        setError("");
      }, 2000);
    } else if (/^[a-zA-Z]/.test(name)) {
      POST_Function();
    } else {
      setError("Please Enter a valid Name");
      setTimeout(() => {
        setError("");
      }, 2000);
    }
  };

  function setStringCookie(name: any, value: any, days: any) {
    if (typeof name !== "string" || typeof value !== "string") {
      throw new Error("Both name and value must be strings");
    }

    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = `; expires=${date.toUTCString()}`;
    }

    document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/`;
  }

  const POST_Function = async () => {
    setLoading(true);

    const data = await name_register(email, otp, token, name);
    if (data.status === "success") {
      await fetch("/api/auth/setToken", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: data.auth_token }),
      });

      const workplaceResponse = await check_workplace();

      if (workplaceResponse.status == "success") {
        pushRouter.push(`/dashboard`)
      } else {
        pushRouter.push(`/createWorkplace`);
      }
    } else if (data.message == "Email already exists") {
      setLoading(false);

      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>Email already exists</p>
          </div>
        ),
        variant: "destructive",
      });

      pushRouter.push(`/login`);
    }
    //pushRouter.push(`/`);
    setLoading(false);

  };

  // if (loading) return <RippleLoader />;
  return (
    <div className="flex justify-center items-center relative">
      {loading && <RippleLoader />}

      <div className="w-full md:w-1/2 h-screen max-h-[1024px] hidden md:block relative bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></div>
      <div className="w-full md:w-1/2 h-screen max-h-[1024px]"></div>

      <div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">

        <div className="w-full md:w-1/2 h-screen hidden md:block">
          <SignupLeft />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="flex flex-col w-140 rounded-md px-6 pt-2 pb-8 items-center min-h-screen mt-0 justify-center max-w-md m-auto gap-5">

            <form
              className="flex flex-col  items-left z-10 w-full px-0 rounded-md  "
              onSubmit={onFormSubmit}
            >
              <h3 className="font-bold text-xl sm:text-3xl md:text-3xl lg:text-3xl xl:text-3xl text-nowrap ">
                What should we call you?
              </h3>

              <div className="mb-5 w-full pt-1 ">
                <input
                  type="text"
                  id="base-input"
                  value={name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="bg-transparent mt-4 border border-[#E1E2E5]  text-gray-900 text-sm rounded-lg  block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
                />
                {error && (
                  <p className="text-red-500 text-sm py-1 italic">{error}</p>
                )}
              </div>

              <div className="relative w-full inline-block group">
                <Button
                  type="submit"
                  variant="cubic"
                  className=" relative active:bg-[#5F6B7A] active:left-[0.10rem] active:top-[0.10rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white border w-full py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black  "
                >
                  {loading ? (
                    <div className="h-[18px] flex justify-center items-center">
                      <CustomSpinner />
                    </div>
                  ) : (
                    "Continue"
                  )}
                </Button>
                <button
                  className="absolute inset-0 h-9 w-full bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Page;
