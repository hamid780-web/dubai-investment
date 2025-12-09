import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

function Input({ className, type, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "w-full px-5 h-[50px] xl:h-[66px] bg-[#f4f1fa] focus:outline-none rounded-tl-[30px] rounded-bl-[30px] rounded-tr-[30px] text-[14px] sm:text-[18px] md:text-[14px] lg:text-[16px] xl:text-[18px] 2xl:text-[21.45px] font-mulish",
        className
      )}
      {...props}
    />
  );
}

export { Input };
