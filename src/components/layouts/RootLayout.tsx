import React, { FC } from "react";
import { Providers } from "@/store/provider";

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => {
  return <Providers>{children}</Providers>;
};

export default RootLayout;
