import Navbar from "./components/navbar";
import Backgroundimg from "../assets/LandingPageBackgrounds2.png";
import Image from "next/image";
import Button from "@/components/Button/Button";
import Link from "next/link";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { isLoggedIn } from "@/services/checkLoggedIn";

export async function getServerSideProps() {
  const checkLogin = await isLoggedIn();
  return {
    props: { login: checkLogin || false },
  };
}

interface IndexProps {
  login: boolean;
}

export default function Index({ login }: IndexProps) {
  return (
    <div className="flex justify-center items-center">
      <section className="flex flex-col items-center">
        <Image
          className="z-[-1] md:-top-32 min-w-[30rem] md:min-w-[auto]"
          src={Backgroundimg}
          alt="Description of the image"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute flex items-center justify-center bg-white flex-col gap-y-4 max-w-[54rem] md:max-w-[36rem] p-6 md:p-10 rounded-lg top-1/2 transform -translate-y-1/2">
          <h2
            className="text-2xl md:text-4xl font-bold text-center"
            style={{ color: "#003566" }}
          >
            404: Page Not Found
          </h2>
          <p
            className="text-lg md:text-xl text-center"
            style={{ color: "#4C5054" }}
          >
            Oops! The page you are looking for doesn&apos;t exist.
          </p>
          <div className="relative group inline-block">
            <Link href="/" passHref>
              <Button
                variant="cubic"
                className="relative active:bg-[#5F6B7A] active:left-[0.18rem] w-[20.5rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-[20.5rem] lg:hover:before:translate-x-40 text-white border border-white text-sm font-medium font-helvetica-neue leading-tight bg-slate-800 md:max-w-52 py-3 my-10 px-0 md:w-40"
              >
                <p>Back to Home</p>
              </Button>
            </Link>
            <button
              className="absolute inset-0 h-9 w-full my-10 bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        </div>
      </section>
    </div>
  );
}
