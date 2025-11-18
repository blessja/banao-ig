"use client";

import Head from "next/head";
import React, { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    document.title = "Interview God - About | Redefining Recruitment with AI";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Interview God is your trusted AI-powered platform for HR interviews and candidate evaluation. Join us in reshaping recruitment with fairness, speed, and innovation."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Interview God is your trusted AI-powered platform for HR interviews and candidate evaluation. Join us in reshaping recruitment with fairness, speed, and innovation.";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Interview God - About | Redefining Recruitment with AI"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "Interview God - About | Redefining Recruitment with AI";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Interview God is your trusted AI-powered platform for HR interviews and candidate evaluation. Join us in reshaping recruitment with fairness, speed, and innovation."
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Interview God is your trusted AI-powered platform for HR interviews and candidate evaluation. Join us in reshaping recruitment with fairness, speed, and innovation.";
      document.head.appendChild(meta);
    }
  }, []);
  return (
    <>
      <div>about</div>
    </>
  );
}
