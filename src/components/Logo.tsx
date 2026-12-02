import Image from "next/image";

type LogoProps = {
  size?: number;
  showWordmark?: boolean;
  invert?: boolean;
};

export function Logo({ size = 44, showWordmark = true, invert = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/logo.svg"
        alt="AirMax"
        width={size}
        height={size}
        className={`rounded-xl ${invert ? "brightness-110" : ""}`}
        priority
      />
      {showWordmark && (
        <div className="leading-none">
          <p
            className={`font-[family-name:var(--font-display)] text-xl tracking-[0.18em] ${
              invert ? "text-white" : "text-[var(--navy)]"
            }`}
          >
            AIRMAX
          </p>
          <p
            className={`mt-1 text-[10px] uppercase tracking-[0.28em] ${
              invert ? "text-white/60" : "text-[var(--blue)]"
            }`}
          >
            Coiffure
          </p>
        </div>
      )}
    </div>
  );
}
