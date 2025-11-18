import { FC, MouseEventHandler } from "react";
import { cn } from "@/utils/cn";

interface ConicSpinnerProps {
  onClick?: MouseEventHandler<HTMLDivElement>;
  size?: number;      
  thickness?: number;
  className?: string;
}

const ConicSpinner: FC<ConicSpinnerProps> = ({
  onClick,
  size = 24,
  thickness = 4,
  className = "",
}) => {
  const outer = {
    width: size,
    height: size,
    background: "conic-gradient(from 180deg at 50% 50%, #1E31CA 0deg, rgba(30,49,202,0) 360deg)",  // the blue→transparent tail :contentReference[oaicite:0]{index=0}
  };
  const innerSize = size - thickness * 2;

  return (
    <div
      role="status"
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center",
        "rounded-full",
        "animate-spin‑slow",  
        "cursor-pointer",
        className
      )}
      style={outer}
    >
      <div
        className="rounded-full"
        style={{
          width: innerSize,
          height: innerSize,
          background: "white",  
        }}
      />
      <span className="sr-only">Loading…</span>
    </div>
  );
};

export default ConicSpinner;
