import { cn } from "cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageCard({ children, className = "" }: CardProps) {
  return (
    <div
      className={cn(
        "border-2 border-[#1C1917] rounded-md bg-[#0C0A09]",
        className,
      )}
    >
      {children}
    </div>
  );
}
