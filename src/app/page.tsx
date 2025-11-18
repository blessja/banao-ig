"use client";

import Navbar from "./components/navbar";
import Header from "./components/header";
import Section1 from "./components/section1";
import Section2 from "./components/section2";
import SupportsContainer from "./components/supportsContainer";
import Footer from "./components/footer";
import ContactModal from "./components/ContactModal";
import WishlistModal from "./components/WishlistModal";
import { useEffect, useState } from "react";
import Head from "next/head";
import { setGlobalRouter } from "@/services/routerServices";
import { useRouter } from "next/navigation";
import { Metadata } from "next";
import { BookDemo } from "@/components/PopUp/BookDemo";
import Challenges from "@/app/components/challenges";
import Features from "@/app/components/features";
import TrydemoBottom from "@/app/components/trrydemoBottom";
import Testimonilas from "@/app/components/testimonilas";
import Results from "@/app/components/results";
import bg from "@/assets/homepage/heroBg.png";
import mbg from "@/assets/homepage/mobile-bg.png"

const Page = () => {
  const [modals, setModals] = useState({ wishlist: false, contact: false });
  const closeWishlist = () =>
    setModals((prev) => ({ ...prev, wishlist: false }));
  const openWishlist = () => setModals((prev) => ({ ...prev, wishlist: true }));
  const closeContact = () => setModals((prev) => ({ ...prev, contact: false }));
  const openContact = () => setModals((prev) => ({ ...prev, contact: true }));
  const router = useRouter();

  useEffect(() => {
    document.title = "InterviewGod - AI-Powered Recruitment | Bias-Free Hiring";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Revolutionize your hiring process with Interview God. Leverage AI-powered interviews to ensure bias-free recruitment and streamline candidate assessment. Empower your HR with cutting-edge technology today!"
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Revolutionize your hiring process with Interview God. Leverage AI-powered interviews to ensure bias-free recruitment and streamline candidate assessment. Empower your HR with cutting-edge technology today!";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "InterviewGod - AI-Powered Recruitment | Bias-Free Hiring"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - AI-Powered Recruitment | Bias-Free Hiring";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Revolutionize your hiring process with Interview God. Leverage AI-powered interviews to ensure bias-free recruitment and streamline candidate assessment. Empower your HR with cutting-edge technology today!"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Revolutionize your hiring process with Interview God. Leverage AI-powered interviews to ensure bias-free recruitment and streamline candidate assessment. Empower your HR with cutting-edge technology today!";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <>
      <Head>
        <title>InterviewGod - AI-Powered Recruitment | Bias-Free Hiring</title>
        <meta
          name="description"
          content=" Revolutionize your hiring process with Interview God. Leverage AI-powered interviews to ensure bias-free recruitment and streamline candidate assessment. Empower your HR with cutting-edge technology today!"
        ></meta>
      </Head>

      <div className="w-full overflow-hidden">
        {modals.contact && <ContactModal closeFunc={closeContact} />}
        {modals.wishlist && <WishlistModal closeFunc={closeWishlist} />}
        <Navbar openContact={openContact} openWishlist={openWishlist} />

        {/* this is for mobile screens  */}
        <div
         className="sm:hidden"
          style={{
    
            backgroundImage: `url('${mbg.src}')`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Header openWishlist={openWishlist} />
          {/* <Section1 /> */}
          {/* <Section2 /> */}

          <Challenges />
        </div>

       {/* this is for desktop screens  */}
        <div
        className="hidden sm:block"
          style={{
           
            backgroundImage: `url('${bg.src}')`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Header openWishlist={openWishlist} />
          {/* <Section1 /> */}
          {/* <Section2 /> */}

          <Challenges />
        </div>
    
        <Features />
        <Results />
        <Testimonilas />
        <TrydemoBottom />

        {/* <SupportsContainer /> */}
        <Footer />
        <BookDemo />
      </div>
    </>
  );
};

export default Page;
