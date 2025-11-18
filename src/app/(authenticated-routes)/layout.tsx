import HRNavbar from "@/components/Navbar/HRNavbar";
import { FC } from "react";

interface layoutProps {
  children: React.ReactNode;
}

const layout: FC<layoutProps> = ({ children }) => {
  return (
    <main>
      <HRNavbar />
      <div className="">
      {children}
      </div>
    </main>
  );
};

export default layout;
