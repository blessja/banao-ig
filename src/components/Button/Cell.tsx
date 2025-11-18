import { cn } from "@/utils/cn";
import { FC } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const styles = {
  zinc: {
    bg: "bg-zinc-50 border-zinc-500",
    text: "text-zinc-500",
  },
  blue: {
    bg: "bg-blue-50 border-blue-600",
    text: "text-blue-600",
  },
  green: {
    bg: "bg-green-50 border-lime-700",
    text: "text-lime-700",
  },
  red: {
    bg: "bg-red-50 border-red-900",
    text: "text-red-900",
  },
};

interface CellProps {
  text: string;
  variant?: keyof typeof styles;
  onCrossClick?: () => void | Promise<void>;
}

const Cell: FC<CellProps> = ({ text, variant = "zinc", onCrossClick }) => {
  return (
    <div
      className={cn(
        "w-min h-6 px-3 py-2.5 rounded-[2rem] shadow border justify-start items-center gap-1 inline-flex",
        styles[variant].bg
      )}
    >
      <div
        className={cn(
          "text-[0.6875rem] font-normal font-inter leading-3 w-max",
          styles[variant].text
        )}
      >
        {text}
      </div>
      <button onClick={onCrossClick}>
        <XMarkIcon className={cn("w-4 h-4 relative", styles[variant].text)} />
      </button>
    </div>
  );
};

export default Cell;
