import { cn } from "@/utils/cn";
import { FC, SVGProps } from "react";

interface RadioButtonProps extends SVGProps<SVGSVGElement> {
  checked?: boolean;
}

const RadioButton: FC<RadioButtonProps> = ({ className, checked = false, ...props }) => {
  return (
    <div role="radio" aria-checked={checked}>
      <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        viewBox="0 0 24 24"
        width="24px"
        height="24px"
        className={cn('radio-button cursor-pointer', className)}
        {...props}
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        {checked && (
          <circle
            cx="12"
            cy="12"
            r="6"
            fill="currentColor"
          />
        )}
      </svg>

      <span className="sr-only">{checked ? 'Selected' : 'Not selected'}</span>
    </div>
  );
};

export default RadioButton;
