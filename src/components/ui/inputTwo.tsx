import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

const InputTwo = React.forwardRef<HTMLTextAreaElement, InputProps>(
  ({ className, error = "", ...props }, ref) => {
    return (
      <>
        <textarea
          className={cn(
            "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="absolute -bottom-5 text-red-500 text-[11px]">{error}</p>
        )}
      </>
    );
  }
);
InputTwo.displayName = "Input";

export { InputTwo };
