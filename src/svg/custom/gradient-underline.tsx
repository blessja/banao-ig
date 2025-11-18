import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="280"
      height="13"
      viewBox="0 0 280 13"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M1 10.9998C49.3285 7.01118 172.589 -1.5094 279 4.3175"
        stroke="url(#paint0_linear_1150_3092)"
        stroke-width="4"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1150_3092"
          x1="1"
          y1="6.67008"
          x2="279"
          y2="6.67008"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6F0CD3" />
          <stop offset="1" stop-color="#39B4BF" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Icon;
