"use client";

import Navbar from "@/app/components/navbar";
import Head from "next/head";
import React, { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    document.title = "InterviewGod | Privacy Policy";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Learn how Interview God handles your data. We prioritize transparency, security, and compliance to protect your privacy"
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Learn how Interview God handles your data. We prioritize transparency, security, and compliance to protect your privacy";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod | Privacy Policy");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod | Privacy Policy";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Learn how Interview God handles your data. We prioritize transparency, security, and compliance to protect your privacy"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Learn how Interview God handles your data. We prioritize transparency, security, and compliance to protect your privacy";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <>
      <div>
        <div className="top-0">
          <Navbar />
        </div>
        <div className="flex justify-center items-center mt-30">
          <h1 className="font-bold text-4xl">Privacy Policy</h1>
        </div>
        <div>
          <div className="max-w-screen-lg mx-auto">
            <div className="flex mt-16">
              <div>
                <h1>
                  <b>Effective Date:</b>
                </h1>
              </div>
              <div>
                <p className="ms-2">October 4, 2024</p>
              </div>
            </div>

            <div className="mt-3">
              At InterviewGod.Ai, your privacy is a priority. This Privacy
              Policy outlines how we collect, use, and protect your personal
              data when you interact with our platform. By using our services,
              you consent to the practices described in this policy.
            </div>
          </div>

          <div className="max-w-screen-lg mx-auto justify-center">
            <div>
              <div className="text-2xl font-semibold mt-6">
                1. Data Collection
              </div>
              <div className="mt-5 mb-2 ">
                We collect the following personal data from users:
              </div>
              <div className="ml-7">
                <li>
                  <b>User Data:</b> Name, email, company name, and hiring
                  requirements.
                </li>
                <li>
                  <b> Candidate Data: </b> Candidate&apos;s name, email, phone
                  number, resume, which may include gender, age, skills, and
                  previous employment history.
                </li>
                <li>
                  <b> Payment Information:</b> Transaction reference ID and
                  amount. We use a third-party payment aggregator (Razorpay) and
                  do not store any sensitive payment details such as credit card
                  numbers.
                </li>
                <li>
                  <b> Authorization:</b> We use LocalStorage to facilitate
                  seamless user authorization.
                </li>
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                1. Purpose of Data Collection
              </div>
              <div className="mt-5 mb-2">We collect this data to:</div>
              <div className="ml-7">
                <li>
                  Provide users with our core services, including interview
                  scheduling and candidate management.
                </li>
                <li>
                  Ensure accurate matching of hiring requirements with candidate
                  profiles.
                </li>
                <li>
                  Enable employers to access candidate data solely for
                  interviews to which the candidate has been invited.
                </li>
              </div>
              <div className="mt-2">
                We do not share user data with third parties for marketing or
                advertising purposes.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">3. Data Sharing</div>
              <div className="mt-5 mb-2">
                We do not share any personally identifiable information with
                third parties, except where necessary for service delivery:
              </div>
              <div className="ml-7">
                <li>
                  <b>Payment Aggregator:</b> We use Razorpay for payments, which
                  only receives a temporary transaction ID and amount. Users can
                  review Razorpay&apos;s privacy policy directly on the payment
                  page.
                </li>
                <li>
                  <b> Third-Party Services: </b> We use OpenAI for AI content
                  generation and AWS for cloud services, both of which have
                  their own privacy policies that apply to data processed
                  through their platforms.
                </li>
              </div>
              <div className="mt-2">
                All data stored on the cloud is encrypted.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                4. Third-Party Services
              </div>
              <div className="mt-5 mb-2">
                We utilize the following services:
              </div>
              <div className="ml-7">
                <li>
                  <b>Razorpay </b>for payment processing.
                </li>
                <li>
                  <b>OpenAI </b> for AI content generation.
                </li>
                <li>
                  <b>AWS </b>
                  as our cloud hosting provider.
                </li>
              </div>
              <div className="mt-2">
                Each of these third-party providers has its own privacy policy
                that governs their handling of data.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">5. User Rights</div>
              <div className="mt-5 mb-2">Users have the right to:</div>
              <div className="ml-7">
                <li>
                  <b>Access and Delete Data: </b>You may contact us at any time
                  to request access to or deletion of your personal data.
                </li>
              </div>
              <div className="mt-2">
                However, to use our services, the data we collect is required,
                and opting out of data collection may limit your ability to use
                our platform.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                6. Data Retention
              </div>
              <div className="ml-7 mt-5 mb-2">
                <li> We retain personal data indefinitely for active users.</li>
                <li>For inactive users, we retain data for five years.</li>
                <li>
                  If you wish to delete your account, please contact us directly
                  at hello@interviewgod.ai, and we will process your request.
                </li>
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                7. Data Security
              </div>
              <div className="mt-5 mb-2">
                We prioritize data security through:
              </div>
              <div className="ml-7">
                <li>
                  <b>SSL Encryption: </b>All data transfers are encrypted using
                  SSL.
                </li>
                <li>
                  <b>Encrypted Servers: </b>Our servers and databases are
                  encrypted and protected with access controls.
                </li>
              </div>
              <div className="mt-2">
                We currently do not have any specific security certifications.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                8. International Users
              </div>
              <div>
                We serve users globally. All data is transferred securely via
                HTTPS, and our servers are located in India.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                9. Children&apos;s Privacy
              </div>
              <div>
                Our services are not directed at or accessible to children under
                the age of 18. We do not knowingly collect data from minors.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">
                10. Updates to This Policy
              </div>
              <div>
                If we make any changes to this Privacy Policy, we will notify
                all registered users via email. Your continued use of the
                platform constitutes acceptance of the updated policy.
              </div>
            </div>

            <div>
              <div className="text-2xl font-semibold mt-6">11. Contact Us</div>
              <div>
                If you have any questions or concerns regarding this Privacy
                Policy, please contact us at:
                <div className="mt-2">
                  <b>Email:</b> hello@interviewgod.ai
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
