import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="68"
      height="13"
      viewBox="0 0 68 13"
      fill="none"
      className={className}
      {...props}
    >
      <g clip-path="url(#clip0_1150_3089)">
        <path
          d="M-12 9.72742C6.16667 5.89409 52.5 -0.372577 92.5 5.22742"
          stroke="url(#paint0_linear_1150_3089)"
          stroke-width="4"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_1150_3089"
          x1="-12"
          y1="6.36371"
          x2="92.5"
          y2="6.36371"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6F0CD3" />
          <stop offset="1" stop-color="#39B4BF" />
        </linearGradient>
        <clipPath id="clip0_1150_3089">
          <rect width="68" height="13" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Icon;
