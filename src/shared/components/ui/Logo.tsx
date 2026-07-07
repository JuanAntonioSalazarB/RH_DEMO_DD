import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  variant?: "default" | "light";
};

export default function Logo({ className, variant = "default" }: Props) {
  const isLight = variant === "light";
  const hasHeight = className && className.split(" ").some(c => c.includes("h-"));

  return (
    <div className={cn("inline-flex items-center select-none", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/sisrega-logo.png"
        alt="SISREGA - Sistema de Registro de Horas"
        className={cn(
          "w-auto object-contain transition-all",
          hasHeight ? "h-full" : "h-12 lg:h-44"
        )}
        style={isLight ? { filter: "brightness(0) invert(1)" } : undefined}
      />
    </div>
  );
}

