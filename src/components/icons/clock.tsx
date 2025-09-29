import React from "react";

export default function Clock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M8.66675 14.3789C11.9805 14.3789 14.6667 11.6926 14.6667 8.37891C14.6667 5.0652 11.9805 2.37891 8.66675 2.37891C5.35304 2.37891 2.66675 5.0652 2.66675 8.37891C2.66675 11.6926 5.35304 14.3789 8.66675 14.3789Z"
        stroke="currentColor"
        strokeWidth="0.666667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 5.71191V9.04525H11.3333"
        stroke="currentColor"
        strokeWidth="0.666667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
