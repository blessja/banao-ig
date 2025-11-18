"use client";
import background from "@/assets/LandingPageBackgrounds2.png";
import companyLogo from "@/assets/interviewgod-logo.png";
import Button from "@/components/Button/Button";
import { getToken } from "@/services/getToken";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { check_workplace, signout } from "@/services/authentication";

import { RippleLoader } from "@/svg";

const Page = () => {
  //const [showComponentA, setShowComponentA] = useState<boolean>(true);

  const [loading, setLoading] = useState(true);
  // const [token, setToken] = useState(getToken());
  const [workspace, setWorkspace] = useState({
    workspace_name: "",
    member_count: "",
    user_email: "",
  });
  const pushRouter = useRouter();
  useEffect(() => {
    const fetchDataAndInitialize = async () => {
      const token = await getToken();
      if (token === "" || token === null) {
        pushRouter.push(`/createWorkplace`);
      } else {
        console.log(token);
        await get_detail(token);
      }
    };

    fetchDataAndInitialize();
  }, []);

  const get_detail = async (token: string) => {
    const data = await check_workplace();
    if (data.status == "success") {
      setLoading(false);
      setWorkspace((prevState) => ({
        ...prevState,
        workspace_name: data.workspace_detail.workspace_name,
        member_count: data.workspace_detail.member_count,
        user_email: data.workspace_detail.user_email,
      }));
    }
    if (data.status_code == 404) {
      // console.log("Workspace not found");
      pushRouter.push(`/createWorkplace`);
    }
  };

  const onFormSubmit = (e: any) => {
    e.preventDefault();
    pushRouter.push(`/createWorkplace`);
  };

  const handledifferentEmail = async () => {
    setLoading(true);
    await signout();
    pushRouter.push("/login");
    setLoading(false);
  };

  // if (loading) return <RippleLoader />;
  return (
    <>
      {loading && <RippleLoader />}
      <div className="absolute right-0 top-0 h-lvh -z-20">
        <Image
          className="relative h-lvh w-full "
          src={background} // replace with your image path
          alt="Description of the image"
        />
      </div>
      <div className="flex flex-col h-fit z-20 relative items-center  max-w-md  my-10  mx-4 sm:mx-auto gap-5   justify-center   sm:w-140 ">
        <div className="flex flex-col  -z-10  sm:w-140  bg-transparent  px-6 pt-2 pb-3 items-center h-fit justify-center  max-w-md  mx-4 sm:mx-auto gap-2">
          <div className="relative ">
            <Image
              className="relative "
              src={companyLogo} // replace with your image path
              alt="Description of the image"
            />
          </div>

          <h3 className="font-bold text-xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-3xl text-nowrap text-blue-800">
            Welcome to InterviewGod
          </h3>

          <p className="text-xs text-center font-medium  text-gray-500 ">
            Choose a workspace to start working with your team.
          </p>
        </div>

        <div
          className="flex justify-center items-center h-fit w-full sm:min-w-[484px] bg-gray-100"
          onClick={() => pushRouter.push("/dashboard")}
        >
          <div className="bg-white rounded-xl shadow-md p-4  w-full ">
            <div className="text-gray-500 font-semibold text-sm mb-7">
              Workspaces for {workspace.user_email}
            </div>
            <div className="flex items-center justify-between    rounded-lg">
              <div className="flex items-center space-x-4 cursor-pointer">
                <div className="w-12 h-12 bg-card-gradinet rounded-md flex items-center justify-center   text-2xl font-bold">
                  <span className="inline-block text-transparent bg-clip-text bg-ccc uppercase">
                    {workspace.workspace_name.substring(0, 1)}
                  </span>
                </div>
                <div>
                  <div className="text-lg font-semibold ">
                    {workspace.workspace_name}
                  </div>
                  <div className="text-gray-500 font-semibold text-sm">
                    {workspace.member_count} members
                  </div>
                </div>
              </div>
              <div className="text-gray-500 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="bg-white px-2  border w-full sm:min-w-[484px] -z-10 pt-4 pb-5 border-gray-300 rounded-xl shadow-md  flex flex-col justify-center items-center text-current gap-3 ">
						<h4 className="font-semibold text-gray-500">
							Want to use Interview with a different team?
						</h4>

						<Button
							type="submit"
							variant="cubic"
							className="text-black border w-fit  py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white  "
						>
							<Link href={"/createWorkplace"}>Create another workspace </Link>
						</Button>
					</div> */}

        <div>
          <p className=" text-gray-400 text-sm text-center  font-medium">
            No seeing your workspace?
          </p>
          <p
            onClick={handledifferentEmail}
            className="hover:text-black text-gray-400 text-sm text-center underline font-medium"
          >
            Try a different email address
          </p>
        </div>
      </div>
    </>
  );
};
export default Page;
