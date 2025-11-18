"use client";
import { IconProps } from "@/svg";
import { cn } from "@/utils/cn";
import { ButtonHTMLAttributes, FC, useState, MouseEventHandler } from "react";

const styles = {
  primary:
    "px-12 py-3 rounded-lg border border-blue-600 justify-center items-center gap-2 inline-flex transition-all duration-300 hover:shadow-2xl shadow-blue-500 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75",
  secondary:
    "w-fit h-[52px] px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg justify-center items-center gap-2 inline-flex hover:shadow-lg shadow-blue-500 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75",
  cubic:
    "w-full h-9 px-10 py-2 flex justify-center items-center gap-2 bg-gradient-to-r bg-slate-800 text-white rounded-lg relative group ",
  gradient_cubic:
    "w-full h-9 px-10 py-2 flex justify-center items-center gap-2 rounded-lg relative group",
  simple:
    "px-10 py-2 bg-neutral-100 rounded-lg justify-center items-center gap-2 inline-flex hover:brightness-95 transition-all duration-200 active:brightness-90 relative",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof styles;
  Icon?: FC<IconProps>;
  IconClass?: string;
  gradientBGClass?: string;
}

const Button: FC<ButtonProps> = ({
  variant = "primary",
  className,
  Icon,
  IconClass,
  children,
  gradientBGClass,
  onClick,
  ...rest
}) => {
  const [isActive, setIsActive] = useState(false);

  const handleButtonClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    setIsActive(!isActive);
    if (onClick) {
      onClick(event);
    }
  };

  const variantClasses = styles[variant];

  return (
    <button
      className={cn(`${variantClasses}`, className)}
      onClick={handleButtonClick}
      {...rest}
    >
      {Icon && <Icon className={IconClass} />}
      {children}
      {/* {variant === "cubic" && (
        <div
          className="absolute z-[-1] w-[calc(100%+0.125rem)] h-[calc(100%+0.125rem)] left-[0.25rem] top-[0.25rem] bg-gradient-to-r bg-inherit  active: transition-all duration-300 p-[0.0625rem] rounded-[0.625rem] group-hover:left-[0.313rem] group-hover:top-[0.313rem]" 
        >
          <div className="bg-current w-full h-full rounded-[0.625rem] transition-all duration-300" />
        </div>
      )}
      {variant === "gradient_cubic" && (
    <div
    className={cn(
      "absolute z-[-1] w-[calc(100%+0.125rem)] h-[calc(100%+0.125rem)] left-[0.25rem] top-[0.25rem] bg-gradient-to-r bg-inherit group-hover:left-[0.313rem] group-hover:top-[0.313rem] transition-all duration-300 p-[0.0625rem] rounded-[0.625rem]",
      gradientBGClass,
    )}
  >
          <div className="bg-gradient-to-r bg-inherit w-full h-full rounded-[0.625rem] transition-all duration-300" />
        </div>
      )}*/}
    </button>
  );
};

export default Button;