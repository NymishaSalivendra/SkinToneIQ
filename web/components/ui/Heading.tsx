import { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
  className?: string;
}

export default function Heading({
  children,
  className = "",
}: HeadingProps) {
  return (
    <h2
      className={`text-4xl font-bold tracking-tight text-[#2C2623] lg:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}