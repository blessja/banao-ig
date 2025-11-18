// src/components/ClientLayout.tsx (Client Component)
"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateCheckLoggedIn } from "@/store/slices/authSlice";
import { MainState } from "@/store/store";

type ClientLayoutProps = {
  children: React.ReactNode;
  token: string | null;
};

export default function ClientLayout({ children, token }: ClientLayoutProps) {
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!token) {
      dispatch(updateCheckLoggedIn(false));
    } else {
      dispatch(updateCheckLoggedIn(true));
    }
  }, [token, dispatch]);

  return <>{children}</>;
}
