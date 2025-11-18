// src/app/(interview)/start-interview/page.tsx
"use client";

import { Suspense, useEffect } from "react";
import Interview from "@/components/Interview/Interview";
import { notFound, usePathname, useSearchParams } from "next/navigation";
import { FC } from "react";
import InterviewTopBar from "@/components/Interview/InterviewTopBar";
import { cn } from "@/lib/utils";

interface InterviewProps {
  searchParams: {
    token: string | null;
    email: string | null;
    name: string | null;
  };
}

const InterviewWrapper: FC<InterviewProps> = ({ searchParams }) => {
  const { token, email, name } = searchParams;

  // You can safely use `useSearchParams` here if needed, but fallback to props when appropriate.
  const searchParamsFromUrl = useSearchParams();
  const urlToken = searchParamsFromUrl.get("token");
  const urlEmail = searchParamsFromUrl.get("email");
  const urlName = searchParamsFromUrl.get("name");

  // Use fallback logic
  const finalToken = urlToken || token;
  const finalEmail = urlEmail || email || "";
  const finalName = urlName || name || "";

  // Handle cases where token is missing (only token is required)
  if (!finalToken) {
    notFound();
  }

  return <Interview token={finalToken} name={finalName} email={finalEmail} />;
};

const Home: FC<InterviewProps> = (props) => {
  const currentPath = usePathname();

  useEffect(() => {
    document.title = "InterviewGod - Interview";

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Interview");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Interview";
      document.head.appendChild(meta);
    }
  }, []);
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <InterviewWrapper {...props} />
    </Suspense>
  );
};

export default Home;
