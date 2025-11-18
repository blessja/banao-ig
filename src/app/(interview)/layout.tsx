import { FC } from "react";
import InterviewLayout from "@/components/layouts/InterviewLayout";

interface layoutProps {
  children: React.ReactNode;
}

const layout: FC<layoutProps> = ({ children }) => {
  return (
    <InterviewLayout>
      {children}
    </InterviewLayout>
  );
};

export default layout;
