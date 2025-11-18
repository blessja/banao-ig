"use client";
import React, { FC, useRef, useState } from "react";
import Image from "next/image";
import background from "@/assets/LandingPageBackgrounds2.png";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { invite, generate_invite } from "@/services/authentication";
import { useToast } from "@/components/ui/use-toast";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import { XMarkIcon } from "@heroicons/react/24/outline";

import { RippleLoader } from "@/svg";
import PlansPage from "@/app/components/PlansPage";
import HRNavbar from "@/components/Navbar/HRNavbar";

interface InviteMembersModal {
  closeFunc: () => void;
}

const InviteMembersModal: FC<InviteMembersModal> = ({ closeFunc }) => {
  const pushRouter = useRouter();
  const [emails, setEmails] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [copyloading, setCopyLoading] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      processInputValue();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text");
    const pastedEmails = paste.split(/[\s,]+/).map((email) => email.trim());
    const validEmails = pastedEmails.filter(
      (email) => email && !emails.includes(email) && isValidEmail(email)
    );

    if (validEmails.length > 0) {
      setEmails([...emails, ...validEmails]);
    } else {
      setInputValue(paste);
    }
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const processInputValue = () => {
    const inputEmails = inputValue.split(/[\s,]+/).map((email) => email.trim());
    const validEmails = inputEmails.filter(
      (email) => email && isValidEmail(email) && !emails.includes(email)
    );

    if (validEmails.length > 0) {
      setEmails([...emails, ...validEmails]);
      setInputValue("");
    }
  };

  const handleRemoveEmail = (email: string) => {
    setEmails(emails.filter((e) => e !== email));
  };
  const [error, setError] = useState("");

  const Copy = async (e: any) => {
    setCopyLoading(true);
    e.preventDefault();
    let data = await generate_invite();
    if (data.status == "success") {
      setCopyLoading(false);
      let link = await data.invite_link;
      navigator.clipboard
        .writeText(String(link))
        .then(() => {
          toast({
            description: (
              <div className="flex gap-2 items-center">
                <CheckedCirlceIcon />
                <p>Link Copied</p>
              </div>
            ),
            variant: "success",
          });
        })
        .catch((err) => {
          toast({
            description: (
              <div className="flex gap-2 items-center">
                <CheckedCirlceIcon />
                <p>Fail To Copy Link</p>
              </div>
            ),
            variant: "destructive",
          });
        });
    } else {
      setCopyLoading(false);
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>Error Copy Link</p>
          </div>
        ),
        variant: "destructive",
      });
    }
  };

  const onFormSubmit = (e: any) => {
    e.preventDefault();
    if (emails.length == 0) {
      setError("Please Enter Email");
      setTimeout(() => {
        setError("");
      }, 2000);
    } else {
      setLoading(true);
      POST_Function();
    }
  };

  const POST_Function = async () => {
    const data = await invite(emails);

    //
    if (data.status == "success") {
      setLoading(false);
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>Invitation sent to the emails</p>
          </div>
        ),
        variant: "success",
      });
    } else {
      const errorMessage = data.body
        ? JSON.parse(data.body)?.message
        : "Error Occured Try Again";
      setLoading(false);
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>{errorMessage}</p>
          </div>
        ),
        variant: "destructive",
      });
    }
    //  pushRouter.push(`/`);
  };

  // if (loading) return <RippleLoader />;

  return (
    <div
      className=" inset-0 fixed z-50 bg-black/20 flex justify-center items-center"
      onClick={() => processInputValue()}
    >
      {loading && <RippleLoader />}
      {showPricing ? (
        <>
          {" "}
          <HRNavbar />
          <PlansPage />
        </>
      ) : (
        <div>
          <div className="absolute right-0 top-0 h-lvh -z-20">
            {/* <Image
              className="relative h-lvh w-full "
              src={background}
              alt="Description of the image"
            /> */}
          </div>

          <div className="flex flex-col h-fit z-20 relative items-center  max-w-[720px]  my-10  mx-4 sm:mx-auto gap-0 justify-center sm:w-160 rounded-2xl overflow-hidden">
            <div className="h-full w-full flex justify-between items-center bg-white p-2 pl-8">
              <h3 className="text-xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-3xl font-semibold">
                Invite people to your workspace.
              </h3>

              <div className="w-8 h-8 bg-white rounded-lg border border-zinc-100 flex justify-center items-center">
                <XMarkIcon
                  onClick={closeFunc}
                  className="w-6 h-6 cursor-pointer hover:rotate-90 transition-all duration-300"
                />
              </div>
            </div>
            <div
              className="flex flex-col  -z-10  w-full  bg-white p-8 items-center h-fit  justify-center mx-4 sm:mx-auto gap-5"
              onClick={() => processInputValue()}
            >
              <form
                className="flex flex-col gap-5 items-center z-10 w-full px-0 rounded-md  "
                onSubmit={onFormSubmit}
              >
                <div className="flex justify-start items-center  w-full  ">
                  <div className="w-full   ">
                    <label
                      htmlFor="email-input"
                      className="block text-gray-700 text-sm font-medium mb-2"
                    >
                      Add people by email
                    </label>

                    <div className="flex justify-center items-center  border border-gray-300 rounded-md p-4    shadow-md">
                      <div className="w-full   ">
                        <div
                          className="flex flex-wrap items-start   text-gray-700  "
                          onClick={() => inputRef.current?.focus()}
                        >
                          {emails.map((email, index) => (
                            <div
                              key={index}
                              className="flex items-center m-1 px-2 bg-blue-100 text-blue-700 rounded-lg"
                            >
                              <span className="mr-2 "> {email}</span>
                              <button
                                type="button"
                                className="text-red-500 hover:text-red-700"
                                onClick={() => handleRemoveEmail(email)}
                              >
                                &times;
                              </button>
                            </div>
                          ))}
                          <textarea
                            ref={inputRef}
                            id="email-input"
                            placeholder="Ex. rohit@company.com, priya@company.com"
                            className="flex-grow focus:outline-none resize-none h-20 py-1"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            onPaste={handlePaste}
                          />
                        </div>
                      </div>
                    </div>

                    {error && (
                      <p className="text-red-500 text-sm py-1 italic">
                        {error}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-4 justify-start w-full items-center h-fit">
                  <div className="relative group inline-block ">
                    <Button
                      type="submit"
                      variant="cubic"
                      className="relative peer active:bg-[#F8F8F8] py-3.5 w-[7.25rem] active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-black "
                    >
                      <span className="absolute inset-0 overflow-hidden">
                        <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                      </span>
                      {loading ? (
                        <div className="h-[18px] w-[113.45px] flex justify-center items-center">
                          <CustomSpinner />
                        </div>
                      ) : (
                        <p>Invite</p>
                      )}
                    </Button>
                    <button
                      className="absolute inset-0 peer-active:bg-white h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                      id="shadow-button"
                    ></button>
                  </div>
                  <div className="relative group inline-block ">
                    <Button
                      variant="cubic"
                      onClick={Copy}
                      className="relative peer text-black text-nowrap w-[7.25rem] md:w-[7.25rem] lg:w-[11rem] active:bg-[#F8F8F8] py-3.5  active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border "
                    >
                      <span className="absolute inset-0 overflow-hidden">
                        <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                      </span>
                      {copyloading ? (
                        <div className="h-[18px] flex justify-center items-center">
                          <CustomSpinner />
                        </div>
                      ) : (
                        <p>Copy invite link</p>
                      )}
                    </Button>
                    <button
                      className="absolute inset-0 peer-active:bg-white h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                      id="shadow-button"
                    ></button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      ;
    </div>
  );
};

export default InviteMembersModal;
