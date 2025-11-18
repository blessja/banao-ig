import { cn } from "@/utils/cn";
import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} {...props}>
  <path d="M2.89837 2.00334C2.67775 1.93926 2.43976 2.00137 2.2786 2.16509C2.11744 2.32882 2.05909 2.56776 2.12665 2.78734L4.15355 9.37476H11.25C11.5952 9.37476 11.875 9.65458 11.875 9.99976C11.875 10.3449 11.5952 10.6248 11.25 10.6248H4.15356L2.12673 17.212C2.05917 17.4315 2.11751 17.6705 2.27868 17.8342C2.43984 17.9979 2.67783 18.06 2.89845 17.9959C8.48061 16.3743 13.6645 13.8176 18.2694 10.507C18.4327 10.3896 18.5296 10.2007 18.5296 9.99955C18.5296 9.79838 18.4327 9.60951 18.2694 9.49208C13.6645 6.18156 8.48054 3.62493 2.89837 2.00334Z" fill="url(#paint0_linear_2151_1572)"/>
  <defs>
    <linearGradient id="paint0_linear_2151_1572" x1="2.099" y1="9.99965" x2="18.5296" y2="9.99965" gradientUnits="userSpaceOnUse">
      <stop stop-color="#6F0CD3"/>
      <stop offset="1" stop-color="#39B4BF"/>
    </linearGradient>
  </defs>
</svg>

  );
};

export default Icon;
