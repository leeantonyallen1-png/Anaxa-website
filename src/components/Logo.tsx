import Image from "next/image";

type LogoProps = {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
};

export function Logo({ tone = "dark", compact = false, className }: LogoProps) {
  if (compact) {
    return (
      <Image
        className={["logo-icon", className].filter(Boolean).join(" ")}
        src="/brand/concept-1-icon.svg"
        alt=""
        width={32}
        height={32}
        unoptimized
      />
    );
  }

  const src = tone === "dark" ? "/brand/apex-lockup-dark.svg" : "/brand/apex-lockup.svg";

  return (
    <Image
      className={["logo-lockup", className].filter(Boolean).join(" ")}
      src={src}
      alt="Anaxa"
      width={264}
      height={80}
      unoptimized
      priority
    />
  );
}
