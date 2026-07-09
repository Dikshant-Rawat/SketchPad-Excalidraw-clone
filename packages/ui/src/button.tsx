"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  appName?: string;
  variant?: string;
  size?: string;
}

export const Button = ({ children, className, appName }: ButtonProps) => {
  return (
    <button
      className={className}
      onClick={() => {
        if (appName) {
          alert(`Hello from your ${appName} app!`);
        }
      }}
    >
      {children}
    </button>
  );
};
