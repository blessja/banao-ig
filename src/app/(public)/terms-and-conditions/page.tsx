"use client";

import Navbar from "@/app/components/navbar";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { MainState } from "@/store/store";
import Head from "next/head";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const Page = () => {
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);

  useEffect(() => {
    document.title = "InterviewGod | Terms & Conditions";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Read the terms and conditions for using Interview God’s AI recruitment platform. Stay informed about our policies and practices."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Read the terms and conditions for using Interview God’s AI recruitment platform. Stay informed about our policies and practices.";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod | Terms & Conditions");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod | Terms & Conditionss";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Read the terms and conditions for using Interview God’s AI recruitment platform. Stay informed about our policies and practices."
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Read the terms and conditions for using Interview God’s AI recruitment platform. Stay informed about our policies and practices.";
      document.head.appendChild(meta);
    }
  }, []);
  return (
    <>
      <div>
        <div className="top-0">{checkLoggedIn ? <HRNavbar /> : <Navbar />}</div>
        <div className="flex justify-center items-center mt-30">
          <h1 className="font-bold text-4xl">Terms and Conditions</h1>
        </div>
        <div>
          <div className="max-w-screen-lg mx-auto justify-center">
            <div className="text-2xl font-bold mt-16">1. Introduction</div>
            <div className="mt-3">
              Welcome to InterviewGod.Ai, a service provided by{" "}
              <b>ATGWorld Networks Private Limited</b>. By accessing and using
              our website at{" "}
              <span className="text-blue-600 underline">
                https://interviewgod.ai
              </span>
              , you agree to comply with and be bound by the following terms and
              conditions. If you do not agree to these terms, you may not use
              our services.
            </div>

            <div className="text-2xl font-bold mt-6">
              2. Account Registration
            </div>
            <div className="mt-3">
              To use our services, users must create an account. During
              registration, we collect your work email, name, and company name.
              You are responsible for maintaining the confidentiality of your
              account information and for all activities that occur under your
              account.
            </div>

            <div className="text-2xl font-bold mt-6">
              3. Subscriptions and Payments
            </div>
            <div className="mt-3">
              We offer subscription-based services, and users can purchase
              additional credits as needed. The details of our pricing plans can
              be found at{" "}
              <span className="text-blue-600 underline">
                https://interviewgod.ai/pricing.
              </span>
              All fees and charges are non-refundable unless otherwise
              specified.
            </div>

            <div className="text-2xl font-bold mt-6">
              4. Ownership of Content
            </div>
            <div className="mt-3">
              The content users create and pay for, including any interviews or
              assessments, remains the property of the users. We do not claim
              ownership of such content. However, users are responsible for the
              use and distribution of their content.
            </div>

            <div className="text-2xl font-bold mt-6">5. Prohibited Conduct</div>
            <div className="mt-3">
              Users must not engage in spamming, scamming, or any other form of
              illegal or inappropriate behavior while using our platform.
              Violation of this policy may result in the immediate termination
              of your account.
            </div>

            <div className="text-2xl font-bold mt-6">6. Liability</div>
            <div className="mt-3">
              InterviewGod.Ai is not responsible for the interactions users have
              through our platform. If a user sends an interview or assessment
              link to others, the user assumes full liability for any
              consequences of those interactions.
            </div>

            <div className="text-2xl font-bold mt-6">7. No Warranties</div>
            <div className="mt-3">
              We provide our services &quot;as is&quot; without any warranties
              of any kind, express or implied. We do not guarantee the accuracy
              or reliability of any content or service provided through our
              platform.
            </div>

            <div className="text-2xl font-bold mt-6">8. Termination</div>
            <div className="mt-3">
              We reserve the right to terminate any user account, with or
              without prior notice, and with or without providing an
              explanation. Termination may occur for violations of these Terms
              and Conditions or for any other reason at our sole discretion.
            </div>

            <div className="text-2xl font-bold mt-6">
              9. Use of Third-Party Services
            </div>
            <div className="mt-3">
              We use third-party services such as payment gateways, audio
              processing tools, AI content generation systems, and cloud
              services. By using our platform, you agree to the terms of service
              of these third-party providers.
            </div>

            <div className="text-2xl font-bold mt-6">10. Governing Law</div>
            <div className="mt-3">
              These Terms and Conditions are governed by and construed in
              accordance with the laws of Karnataka, India. Any disputes arising
              under these terms will be subject to the exclusive jurisdiction of
              the courts in Bengaluru, Karnataka.
            </div>

            <div className="text-2xl font-bold mt-6">
              11. Changes to Terms and Conditions
            </div>
            <div className="mt-3">
              We may update these Terms and Conditions from time to time. Any
              changes will be posted on this page, and your continued use of our
              platform constitutes your acceptance of the modified terms.
            </div>

            <div className="text-2xl font-bold mt-6">
              12. Contact Information
            </div>
            <div className="mt-3 mb-4">
              If you have any questions about these Terms and Conditions, please
              contact us at hello@interviewgod.ai.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
