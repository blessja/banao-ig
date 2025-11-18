import { cn } from "@/utils/cn";
import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" className={cn('size 4',className)} {...props}>
  <path d="M2.5 13.5V10.5M2.5 13.5H5.5M2.5 13.5L6 10M13.5 2.5L10.5 2.5M13.5 2.5V5.5M13.5 2.5L10 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  );
};

export default Icon;
