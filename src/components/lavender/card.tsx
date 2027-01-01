import { cn } from "cn";

interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

export default function PageCard({ children, className = "" }: CardProps) {
  return (
    <div
      className={cn(
        "border-2 border-main-border rounded-md bg-main",
        className,
      )}
    >
      {children}
    </div>
  );
}
