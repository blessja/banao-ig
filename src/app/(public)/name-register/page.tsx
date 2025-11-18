
"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import {
  check_workplace,
  name_register,
  create_workplace,
  invite,
} from "@/services/authentication";
import { RippleLoader } from "@/svg";
import { Send } from "lucide-react";
import SignupLeft from "@/app/components/SignupLeft";

const Page = () => {
  const [token, setToken] = useState("");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const pushRouter = useRouter();
  const [name, setName] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [error, setError] = useState("");
  const [workspaceError, setWorkspaceError] = useState("");
  const [inviteError, setInviteError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmails, setInviteEmails] = useState<string[]>([]);
  const [inviteInput, setInviteInput] = useState("");

  useEffect(() => {
    setEmail(localStorage.getItem("email") || "");
    setToken(localStorage.getItem("token") || "");
    setOtp(sessionStorage.getItem("otp") || "");
  }, []);

  const { toast } = useToast();

  function handleNameChange(e: any) {
    setName(e.target.value);
  }

  function handleWorkspaceChange(e: any) {
    setWorkspace(e.target.value);
  }

  const handleInviteInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInviteInput(e.target.value);
  };

  const handleInviteKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addInviteEmail();
    }
  };

  const addInviteEmail = () => {
    const email = inviteInput.trim();
    if (!email) return;
    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
      setInviteError("Please enter a valid email");
      return;
    }
    if (inviteEmails.includes(email)) {
      setInviteError("Email already added");
      return;
    }
    setInviteEmails([...inviteEmails, email]);
    setInviteInput("");
    setInviteError("");
  };

  const removeInviteEmail = (index: number) => {
    setInviteEmails(inviteEmails.filter((_, i) => i !== index));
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

  const onFormSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    // Name validation
    if (name.trim() === "") {
      setError("Please Enter Name");
      setWorkspaceError("");
      setInviteError("");
      return;
    }
    if (!/^[a-zA-Z]/.test(name)) {
      setError("Please Enter a valid Name");
      setWorkspaceError("");
      setInviteError("");
      return;
    }
    setError("");

    // Workspace validation
    if (workspace.trim() === "") {
      setWorkspaceError("Please Enter Workspace Name");
      setInviteError("");
      return;
    }
    if (!/^[a-zA-Z]/.test(workspace)) {
      setWorkspaceError("Please Enter a valid Workspace Name");
      setInviteError("");
      return;
    }
    setWorkspaceError("");

    // Add pending inviteInput to inviteEmails if valid
    if (showInvite && inviteInput.trim()) {
      const email = inviteInput.trim();
      const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
      if (emailRegex.test(email) && !inviteEmails.includes(email)) {
        inviteEmails.push(email);
        setInviteEmails([...inviteEmails]);
        setInviteInput("");
      }
    }
    setInviteError("");

    // Register name
    const data = await name_register(email, otp, token, name);
    if (data.status === "success") {
      await fetch("/api/auth/setToken", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: data.auth_token }),
      });
      const workplaceResponse = await check_workplace();
      if (workplaceResponse.status == "success") {
        pushRouter.push(`/checkWorkplace`);
      } else {
        pushRouter.push(`/name-register`);
      }

      if (data.message == "Email already exists") {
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
      // Create workspace
      const workspaceData = await create_workplace(workspace);
      if (
        workspaceData.message ===
        "User is already an owner of another workspace"
      ) {
        setLoading(false);
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>User is already a member of another workspace</p>
            </div>
          ),
          variant: "destructive",
        });
        pushRouter.push("/checkWorkplace");
      } else if (workspaceData.statusCode == "400") {
        setLoading(false);
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Error Creating Workspace</p>
            </div>
          ),
          variant: "destructive",
        });
      }
      if (showInvite && inviteEmails.length > 0) {
        try {
          const inviteRes = await invite(inviteEmails);
          if (inviteRes.status === "success") {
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
            const errorMessage = inviteRes.body
              ? JSON.parse(inviteRes.body)?.message
              : "Error Occurred. Try Again";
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
        } catch (err) {
          console.error("Error sending invites:", err);
          setLoading(false);
          toast({
            description: (
              <div className="flex gap-2 items-center">
                <CheckedCirlceIcon />
                <p>Failed to send invites</p>
              </div>
            ),
            variant: "destructive",
          });
        }
      }

      pushRouter.push(`/dashboard`);
      setLoading(false);
    } else if (data.message === "Email already exists") {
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
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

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
                  onChange={handleNameChange}
                  placeholder="Your name"
                  className="bg-transparent mt-4 border border-[#E1E2E5]  text-gray-900 text-sm rounded-lg  block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
                />
                {error && (
                  <p className="text-red-500 text-sm py-1 italic">{error}</p>
                )}
              </div>

              <h3 className="font-bold text-xl sm:text-3xl md:text-3xl lg:text-3xl xl:text-3xl text-nowrap ">
                Create a workspace?
              </h3>

              <div className="mb-5 w-full pt-1 ">
                <input
                  type="text"
                  id="workspace-input"
                  value={workspace}
                  onChange={handleWorkspaceChange}
                  placeholder="Your workspace name"
                  className="bg-transparent mt-4 border border-[#E1E2E5]  text-gray-900 text-sm rounded-lg  block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
                />
                {workspaceError && (
                  <p className="text-red-500 text-sm py-1 italic">
                    {workspaceError}
                  </p>
                )}
                {!showInvite && (
                  <span
                    className="text-[14px] text-[#999999] cursor-pointer pb-16"
                    onClick={() => setShowInvite(true)}
                  >
                    <span className="text-[#4283F9]">Invite colleagues to join your workspace? </span> (optional)
                  </span>
                )}
              </div>

              {showInvite && (
                <div>
                  <h3 className="font-bold text-xl sm:text-3xl md:text-3xl lg:text-3xl xl:text-3xl text-nowrap ">
                    Invite to workspace
                  </h3>
                  <div className="mb-5 w-full pt-1 ">
                    <div
                      className="flex items-center gap-2 border border-[#E1E2E5] rounded-lg bg-transparent p-2.5 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 shadow-[2px_2px_0px_0px_#1B69F81A]"
                      style={{ whiteSpace: "nowrap" }}
                    >
                      {inviteEmails.map((email, idx) => (
                        <div
                          key={email + idx}
                          className="flex items-center gap-1 bg-[#E8F0FE] text-blue-600 rounded-lg px-1 py-0 text-sm shrink-0"
                        >
                          <Send className="w-3 h-3" />
                          <span>{email}</span>
                          <button
                            type="button"
                            className="rounded p-0.5 hover:text-blue-900 transition-colors ml-1"
                            onClick={() => removeInviteEmail(idx)}
                            aria-label={`Remove ${email}`}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      <input
                        type="text"
                        value={inviteInput}
                        onChange={handleInviteInputChange}
                        onKeyDown={handleInviteKeyPress}
                        placeholder="Add an email..."
                        className="flex-1 min-w-[120px] text-sm focus:outline-none bg-transparent border-none"
                      />
                    </div>
                    {inviteError && (
                      <p className="text-red-500 text-sm py-1 italic">
                        {inviteError}
                      </p>
                    )}
                  </div>
                </div>
              )}
              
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