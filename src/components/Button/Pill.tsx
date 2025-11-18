import { cn } from "@/utils/cn";
import { FC } from "react";

const styles = {
    zinc:{
        ball:"bg-zinc-500",
        bg:"bg-zinc-100",
        text:"text-zinc-500"
    },
    blue:{
        ball:"bg-gradient-to-r from-blue-600 to-blue-700",
        bg:"bg-blue-100",
        text:"text-blue-600"
    },
    green:{
        ball:"bg-lime-700",
        bg:"bg-green-200",
        text:"text-lime-700"
    },
    red:{
        ball:"bg-red-900",
        bg:"bg-red-200",
        text:"text-red-900"
    },
};

interface PillProps {
    text?:string;
    variant?: keyof typeof styles;
}

const Pill: FC<PillProps> = ({variant='zinc',text}) => {
  return (
    <div className={cn("px-3 py-1 rounded-2xl justify-start items-center gap-1 flex",styles[variant].bg)}>
      <div className={cn("w-2 h-2 rounded-full",styles[variant].ball)} />
      <p className={cn("text-xs font-medium font-inter leading-[0.8125rem]",styles[variant].text)}>
        {text}
      </p>
    </div>
  );
};

export default Pill;
