// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { cn } from "@/lib/utils";

interface CardIconProps {
  src: string;
  className?: string;
  alt?: string;
}

export function CardIcon({ src, className, alt }: CardIconProps) {
  if (src.endsWith(".svg")) {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn("inline-block bg-current", className ?? "size-3.5")}
        style={{
          maskImage: `url(${src})`,
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
        }}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt ?? ""}
      width={28}
      height={28}
      className={cn("object-contain", className ?? "size-3.5")}
    />
  );
}
