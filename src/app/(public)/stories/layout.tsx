import Navbar from "@/app/components/navbar";
import { FC } from "react";

interface layoutProps {
  children: React.ReactNode;
  params: {
    company: string;
  };
}

const layout: FC<layoutProps> = ({ children }) => {
  return (
    <main>
      <Navbar />
      <div>
        {children}
      </div>
    </main>
  );
};

export default layout;
