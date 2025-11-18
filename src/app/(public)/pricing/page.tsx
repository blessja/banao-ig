"use client";
import Navbar from "@/app/components/navbar";
import PlansPage from "@/app/components/PlansPage";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { isLoggedIn } from "@/services/checkLoggedIn";
import Head from "next/head";
import { useEffect, useState } from "react";

const PlansRoute = () => {
  const [isLoggedInState, setIsLoggedInState] = useState<boolean | null>(null);

  useEffect(() => {
    const checkLogin = async () => {
      const data = await isLoggedIn();
      setIsLoggedInState(data);
    };
    checkLogin();
  }, []);

  useEffect(() => {
    document.title = "Interview God - Affordable AI Recruitment Plans";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Choose a pricing plan that fits your hiring needs. Interview God offers scalable, cost-effective solutions for AI-driven recruitment, tailored for businesses of all sizes."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Choose a pricing plan that fits your hiring needs. Interview God offers scalable, cost-effective solutions for AI-driven recruitment, tailored for businesses of all sizes.";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Interview God - Affordable AI Recruitment Plans"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "Interview God - Affordable AI Recruitment Plans";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Choose a pricing plan that fits your hiring needs. Interview God offers scalable, cost-effective solutions for AI-driven recruitment, tailored for businesses of all sizes."
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Choose a pricing plan that fits your hiring needs. Interview God offers scalable, cost-effective solutions for AI-driven recruitment, tailored for businesses of all sizes.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <>
      <div>
        <div className="top-0">
          {isLoggedInState ? <HRNavbar /> : <Navbar />}
        </div>
        <PlansPage isLoggedIn={isLoggedInState}/>
      </div>
    </>
  );
};

export default PlansRoute;
