import Link from "next/link";
import { Logo } from "./Logo";
import { SALON } from "@/lib/salon";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo invert size={48} />
          <p className="salon-address mt-5 max-w-sm text-sm leading-relaxed text-white/55 no-underline">
            Salon de coiffure
            <br />
            {SALON.fullAddress}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/70">
          <a href={`tel:${SALON.phoneTel}`} className="hover:text-white">
            {SALON.phone}
          </a>
          <p>{SALON.hours.label}</p>
          <p>Propriétaire · {SALON.owner}</p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <Link href="/reserver" className="text-[var(--blue-bright)] hover:underline">
            Réserver en ligne
          </Link>
          <a href="/#avis" className="text-white/70 hover:text-white">
            Laisser un avis
          </a>
          <Link href="/tablette" className="text-white/40 hover:text-white/70">
            Accès tablette salon
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/35">
        © {new Date().getFullYear()} {SALON.fullName}
      </div>
    </footer>
  );
}
