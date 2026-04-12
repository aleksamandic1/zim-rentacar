import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Image
              src="/zim-logo.svg"
              alt="ZIM Rent a Car"
              width={110}
              height={46}
              className="brightness-0 invert opacity-80 mb-5"
            />
            <p className="text-sm leading-relaxed text-zinc-500 max-w-xs">
              Srpska rent a car agencija, osnovana u Beogradu 2002. godine.
              Više od 24 godine uspešno iznajmljujemo automobile.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.facebook.com/ZimRentACar"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <img src="/icons/facebook.svg" alt="Facebook" className="h-5 w-5 brightness-0 invert opacity-50 hover:opacity-80" />
              </a>
              <a
                href="https://www.instagram.com/rentacar_beograd_zim/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <img src="/icons/instagram.svg" alt="Instagram" className="h-5 w-5 brightness-0 invert opacity-50 hover:opacity-80" />
              </a>
              <a
                href="https://www.youtube.com/channel/UC0PDjLIF36SgLlOLf5KgxNQ"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <img src="/icons/youtube.svg" alt="YouTube" className="h-5 w-5 brightness-0 invert opacity-50 hover:opacity-80" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">
              Kontakt
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="tel:+381659872651"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-zinc-600" />
                  +381 65 987 26 51
                </a>
              </li>
              <li>
                <a
                  href="tel:+381113036500"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-zinc-600" />
                  +381 11 303 65 00
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5 text-zinc-600" />
                Pjarona De Mondezira 28, Beograd
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 flex-shrink-0 mt-0.5 text-zinc-600" />
                Pon-Pet 08-18h, Sub 08-15h
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">
              Stranice
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/vozila", label: "Vozila" },
                { href: "/cene/automobili", label: "Cene" },
                { href: "/uslovi-najma", label: "Uslovi najma" },
                { href: "/osiguranje", label: "Osiguranje" },
                { href: "/faq", label: "Najčešća pitanja" },
                { href: "/kontakt", label: "Kontakt" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-px bg-zinc-800/50 my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <span>&copy; 2026 ZIM Rent a Car Beograd</span>
          <Link href="/privatnost" className="hover:text-zinc-400 transition-colors">
            Pravilnik o privatnosti
          </Link>
        </div>
      </div>
    </footer>
  );
}
