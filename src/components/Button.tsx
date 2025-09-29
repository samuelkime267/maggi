import React from "react";
import { cn } from "@/utils";
import { Arrow } from "./icons";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  btnType?: "primary" | "secondary";
}

export default function Button({
  className,
  children,
  btnType,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "cursor-pointer",
        {
          "bg-black text-white py-3 px-3 pl-5 rounded-full flex items-center justify-center gap-2":
            btnType === "primary",
          "bg-black text-white py-3 px-6 rounded-full flex items-center justify-center gap-2":
            btnType === "secondary",
        },
        className
      )}
      {...props}
    >
      {children}

      {btnType === "primary" && (
        <div className="bg-ter p-3 rounded-full">
          <Arrow className="size-4 text-black" />
        </div>
      )}
    </button>
  );
}
