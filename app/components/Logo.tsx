import Image from "next/image";

interface LogoProps {
  variant?: "default" | "white" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function Logo({ variant = "default", size = "md", className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "h-8 w-auto",
    md: "h-12 w-auto",
    lg: "h-16 w-auto",
    xl: "h-24 w-auto",
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <Image
        src="/images/lma-pmu-logo.jpeg"
        alt="Liberia Marketing Association - Project Management Unit"
        width={200}
        height={200}
        className="h-full w-auto object-contain"
        priority
      />
    </div>
  );
}
