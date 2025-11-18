import Image from "next/image";
import { FC } from "react";
import left_gallery_new from "@/assets/stack/images/left_gallery_new.svg";
import right_gallery_new from "@/assets/stack/images/right_gallery_new.svg";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";

interface pageProps {
}

const Page: FC<pageProps> = () => {
    const pushRouter = useRouter();


    return (
        <div className="w-fit h-[663px] flex flex-col justify-center items-center gap-16 font-inter text-black mx-auto">

            <div className="w-full flex gap-[25px]">

                <Image src={left_gallery_new} alt="gallery" />

                <div className="w-fit h-full flex justify-center items-center">
                    <div className="w-[476px] h-[252px] flex flex-col justify-center items-center">
                        <p className="text-[40px] font-bold text-center">Streamline Your Recruitment Process</p>
                        <p className="mt-3 text-center">Helping <span className="text-blue-500 font-bold">1,000+</span> recruiters identify top talent faster with AI-powered assessments, real-time analytics, and unbiased performance evaluations.</p>
                        <div className="flex gap-4 mt-6">

                            <div className="relative z-0">
                                <div className="relative inline-block group w-full">
                                    <Button
                                        variant="gradient_cubic"
                                        onClick={() =>
                                            window.open(
                                                "https://meetings.hubspot.com/hello-interviewgodai",
                                                "_blank"
                                            )
                                        }
                                        className="relative active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white  border border-purple-700"
                                        gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
                                    >
                                        <span className="absolute inset-0 overflow-hidden">
                                            <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                                        </span>
                                        Book a Demo
                                    </Button>
                                    <button
                                        className="absolute inset-0 h-9 w-full bg-gradient-to-r from-purple-700 to-cyan-500  -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                                        id="shadow-button"
                                    ></button>
                                </div>
                            </div>

                            <div className="relative z-0">
                                <div className="relative inline-block group w-full">
                                    <Button
                                        variant="gradient_cubic"
                                        onClick={() => pushRouter.push("/signup")}
                                        className="relative active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white  border border-purple-700"
                                        gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
                                    >
                                        <span className="absolute inset-0 overflow-hidden">
                                            <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                                        </span>
                                        Get started for free
                                    </Button>
                                    <button
                                        className="absolute inset-0 h-9 w-full bg-gradient-to-r from-purple-700 to-cyan-500  -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem] opacity-[0.2]"
                                        id="shadow-button"
                                    ></button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <Image src={right_gallery_new} alt="gallery" />

            </div>

        </div>
    );

};

export default Page;
