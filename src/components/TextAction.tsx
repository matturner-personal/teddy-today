import type { ButtonHTMLAttributes, ReactNode } from "react";

interface TextActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function TextAction({ children, className = "", ...props }: TextActionProps) {
  return (
    <button className={`text-action ${className}`.trim()} type="button" {...props}>
      {children}
    </button>
  );
}
