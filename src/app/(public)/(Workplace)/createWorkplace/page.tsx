// "use client";
// import background from "@/assets/LandingPageBackgrounds2.png";
// import Button from "@/components/Button/Button";
// import { getToken } from "@/services/getToken";
// import CrossIcon from "@/svg/custom/cross";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { useToast } from "@/components/ui/use-toast";
// import { CheckedCirlceIcon, CustomLoader, CustomSpinner } from "@/svg";
// import { create_workplace } from "@/services/authentication";
// import { RippleLoader } from "@/svg";

// const Page = () => {
// 	const pushRouter = useRouter();
// 	const [name, setName] = useState("");
// 	const [token, setToken] = useState("");
// 	const [error, setError] = useState("");
// 	const [loading, setLoading] = useState(false);
// 	useEffect(() => {
// 		const fetchDataAndInitialize = async () => {
// 			const token = await getToken();
// 			setToken(token || "");
// 		};

// 		fetchDataAndInitialize();
// 	}, []);

// 	const { toast } = useToast();

// 	function handleChange(e: any) {
// 		setName(e.target.value);
// 	}

// 	const onFormSubmit = (e: any) => {
// 		e.preventDefault();
// 		if (name == "") {
// 			setError("Please Enter Name");
// 			setTimeout(() => {
// 				setError("");
// 			}, 2000);
// 		}
// 		if (/^[a-zA-Z]/.test(name)) {
// 			POST_Function();
// 		} else {
// 			setError("Please Enter a valid Name");
// 			setTimeout(() => {
// 				setError("");
// 			}, 2000);
// 		}
// 	};

// 	const POST_Function = async () => {
// 		setLoading(true);
// 		const data = await create_workplace(name);
// 		if (data.message == "User is already an owner of another workspace") {
// 			setLoading(false);

// 			toast({
// 				description: (
// 					<div className="flex gap-2 items-center">
// 						<CheckedCirlceIcon />
// 						<p>User is already a member of another workspace</p>
// 					</div>
// 				),
// 				variant: "destructive",
// 			});
// 			pushRouter.push('/checkWorkplace')
// 		} else if (data.statusCode == "400") {
// 			setLoading(false);
// 			toast({
// 				description: (
// 					<div className="flex gap-2 items-center">
// 						<CheckedCirlceIcon />
// 						<p>Error Creating Workspace</p>
// 					</div>
// 				),
// 				variant: "destructive",
// 			});
// 		} else {
// 			setLoading(false);
// 			pushRouter.push(`/invitePeople`);
// 		}
// 		setLoading(false);
// 		console.log(data);
// 	};
// 	// if (loading) return <RippleLoader />;
// 	return (
// 		<>
// 			{loading && <RippleLoader />}
// 			<div className="absolute right-0 top-0 h-lvh -z-20">
// 				<Image
// 					className="relative h-lvh w-full "
// 					src={background} // replace with your image path
// 					alt="Description of the image"
// 				/>
// 			</div>

// 			<div className="flex flex-col h-fit z-20 relative items-center  max-w-3xl my-10 mx-auto gap-1 justify-center ">
// 				<div className="flex justify-start w-full items-center">
// 					<CrossIcon className="inline mr-2 -ml-2 " />
// 					<h3 className="text-xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-3xl font-bold">
// 						{" "}
// 						Create your workspace
// 					</h3>
// 				</div>
// 				<div className="flex flex-col w-full bg-white border border-gray-300 rounded-md px-8 pt-4 pb-8 items-center h-fit my-3 gap-5">
// 					<form
// 						className="flex flex-col  items-center z-10 w-full px-0 rounded-md  "
// 						onSubmit={onFormSubmit}
// 					>
// 						<div className="mb-5 w-full pt-4 ">
// 							<label htmlFor="name" className="text-sm">
// 								Name of Company/Team
// 							</label>
// 							<input
// 								type="text"
// 								id="name"
// 								value={name}
// 								onChange={handleChange}
// 								placeholder="Ex. InterviewGod Team"
// 								className="bg-transparent mt-4 border border-gray-400  text-gray-900 text-sm rounded-lg  block w-full p-2.5"
// 							/>
// 							{error && (
// 								<p className="text-red-500 text-sm py-1 italic">
// 									{error}
// 								</p>
// 							)}
// 						</div>
// 						<div className="relative group inline-block w-full">
// 						<Button
// 						type="submit"
//                             variant="cubic"
//                             className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  w-full active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
//                           >
//                             <span className="absolute inset-0 overflow-hidden">
//                               <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
//                             </span>
// 							{
// 								loading
// 								?  <div className="h-[18px] flex justify-center items-center">
// 									<CustomSpinner/>
// 								</div>
// 								: <p>Create Workspace</p>
// 							}
// 						</Button>
// 						<button
//         className="absolute inset-0 peer-active:bg-white h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
//         id="shadow-button"
//       ></button>
// 	  </div>
// 					</form>
// 				</div>
// 			</div>
// 		</>
// 	);
// };

// export default Page;


"use client";
import Button from "@/components/Button/Button";
import SignupLeft from "@/app/components/SignupLeft";

import React, { useEffect, useState } from "react";
import { check_workplace, signout } from "@/services/authentication";

import { getToken } from "@/services/getToken";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { CheckedCirlceIcon, CustomLoader, CustomSpinner } from "@/svg";
import { create_workplace } from "@/services/authentication";
import { RippleLoader } from "@/svg";

const Page = () => {

  //const [showComponentA, setShowComponentA] = useState<boolean>(true);

  const pushRouter = useRouter();
  const [name, setName] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchDataAndInitialize = async () => {
      const token = await getToken();
      setToken(token || "");
    };

    fetchDataAndInitialize();
  }, []);

  const { toast } = useToast();

  function handleChange(e: any) {
    setName(e.target.value);
  }

  const onFormSubmit = (e: any) => {
    e.preventDefault();
    if (name == "") {
      setError("Please Enter Name");
      setTimeout(() => {
        setError("");
      }, 2000);
    }
    if (/^[a-zA-Z]/.test(name)) {
      POST_Function();
    } else {
      setError("Please Enter a valid Name");
      setTimeout(() => {
        setError("");
      }, 2000);
    }
  };

  const POST_Function = async () => {
    setLoading(true);
    const data = await create_workplace(name);
    if (data.message == "User is already an owner of another workspace") {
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
    } else if (data.statusCode == "400") {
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
    } else {
      setLoading(false);
      pushRouter.push(`/invitePeople`);
    }
    setLoading(false);
    console.log(data);
  };

  const handledifferentEmail = async () => {
    setLoading(true);
    await signout();
    pushRouter.push("/login");
    setLoading(false);
  };

  return (
	<>
		{loading && <RippleLoader />}
		<div className="flex justify-center items-center relative">
			<div className="w-full md:w-1/2 h-screen max-h-[1024px] hidden md:block relative bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></div>
			<div className="w-full md:w-1/2 h-screen max-h-[800px]"></div>

			<div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">
				<div className="w-full md:w-1/2 h-screen hidden md:block">
				<SignupLeft />
				</div>

				<div className="w-full md:w-1/2 flex items-center justify-center">
				<div className="flex flex-col w-140 rounded-md px-4 pt-2 pb-8 items-center min-h-screen mt-0 justify-center max-w-md m-auto gap-5">
	
					<form
					className="flex flex-col items-left z-10 w-full px-0 rounded-md"
					onSubmit={onFormSubmit}
					>
					<h3 className="font-bold text-3xl text-nowrap">
						Create a workspace
					</h3>
					<div className="mb-5 w-full pt-4">
						<input
						autoComplete="off"
						type="text"
						id="base-input"
						onChange={handleChange}
						placeholder="Your workspace name"
						className="bg-transparent mt-4 border border-[#E1E2E5] text-gray-900 text-sm rounded-lg block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
						/>
						{error && (
						<p className="text-red-500 text-sm py-1 italic">{error}</p>
						)}
					</div>
					<div className="relative w-full inline-block group">
						<Button
						type="submit"
						variant="cubic"
						className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white border w-full py-3.5 border-slate-800 text-sm font-medium leading-tight bg-black"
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

					<div className="flex flex-col w-full mt-4 items-left text-left">
					<h3 className="font-bold text-[16px] text-left text-nowrap text-[#596171]">
						Is your team already on InterviewGod?
					</h3>
					<span className="text-[11px] text-[#818793]">
						We couldn’t find any existing workspaces for email address
						hello@banao.tech
					</span>
					<div className="relative w-full inline-block group mt-4">
						<Button
						type="submit"
						variant="cubic"
						onClick={handledifferentEmail}
						className=" relative before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-black border w-full py-3.5 border-slate-800 text-sm font-medium leading-tight bg-white"
						>
						{loading ? (
							<div className="h-[18px] flex justify-center items-center">
							<CustomSpinner />
							</div>
						) : (
							"Try different email"
						)}
						</Button>
						<button
						className="absolute inset-0 h-9 w-full bg-black border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
						id="shadow-button"
						></button>
					</div>
					</div>
				</div>
				</div>
			</div>
		</div>
	</>

  );
};

export default Page;
