import { cn } from "@/utils/cn";
import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
    <div role="status">
      <svg
        version="1.1"
        id="L2"
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        viewBox="0 0 100 100"
        enable-background="new 0 0 100 100"
        xmlSpace="preserve"
        width="16px"
        height="16px"
        className={cn("size-8", className)}
        {...props}
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          stroke="currentColor"
          stroke-width="12"
          stroke-linecap="round"
          fill="none"
          stroke-dasharray="210,70"
          stroke-dashoffset="0"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 50 50"
            to="360 50 50"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-280"
            dur="1.5s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Icon;
