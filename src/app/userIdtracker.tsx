"use client";

import { useEffect } from "react";

export default function UserIdTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const email = localStorage.getItem("user_id");

      if (email) {
        // Use type assertion to bypass TypeScript error for window.dataLayer
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({
          event: "login",
          user_id: email,
        });
      }
    }
  }, []);

  return null;
}
