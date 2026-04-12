"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Snowflake, Check } from "lucide-react";

type SeasonPricing = {
  car: string;
  summer: string;
  winter: string;
};

const seasonalPrices: SeasonPricing[] = [
  { car: "Ford Fiesta / Škoda Fabia", summer: "2.832 RSD", winter: "2.596 RSD" },
  { car: "Peugeot 208 diesel", summer: "2.832 RSD", winter: "2.596 RSD" },
  { car: "Renault Clio", summer: "2.950 RSD", winter: "2.714 RSD" },
  { car: "Fiat Tipo 1.4", summer: "3.422 RSD", winter: "3.068 RSD" },
  { car: "Peugeot 308 automatic", summer: "3.422 RSD", winter: "3.186 RSD" },
  { car: "Opel Astra automatic", summer: "3.894 RSD", winter: "3.422 RSD" },
  { car: "Škoda Scala automatic", summer: "3.894 RSD", winter: "3.658 RSD" },
  { car: "Škoda Kamiq SUV", summer: "4.130 RSD", winter: "3.894 RSD" },
  { car: "Dacia Duster 4x4", summer: "4.366 RSD", winter: "4.130 RSD" },
];

const benefits = [
  "Cene uključuju kasko, PDV i neograničenu kilometražu",
  "Popust 10% na mesečni najam",
  "Minimalni depozit uz Visa/Master debit karticu",
  "Mogućnost iznajmljivanja bez depozita uz Cardoo",
];

export function SpecialOffer() {
  const [season, setSeason] = useState<"winter" | "summer">("winter");

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E7302F]/10 text-[#E7302F] text-sm font-semibold mb-5">
            Specijalna ponuda 2026
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Cene koje druge agencije ne objavljuju
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Mi ih stavljamo odmah. Sve je uključeno — nema doplata, nema sitna slova.
          </p>
        </motion.div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full bg-zinc-100 p-1.5">
            <button
              onClick={() => setSeason("winter")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                season === "winter"
                  ? "bg-white text-zinc-900 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-700"
              }`}
            >
              <Snowflake className="h-4 w-4" />
              Zima
            </button>
            <button
              onClick={() => setSeason("summer")}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                season === "summer"
                  ? "bg-white text-zinc-900 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-700"
              }`}
            >
              <Sun className="h-4 w-4" />
              Leto
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm">
            <div className="grid grid-cols-2 bg-zinc-900 text-white text-sm font-semibold">
              <div className="px-6 py-4">Vozilo</div>
              <div className="px-6 py-4 text-right">Cena / dan</div>
            </div>
            {seasonalPrices.map((row, i) => (
              <div
                key={row.car}
                className={`grid grid-cols-2 text-sm border-b border-zinc-50 last:border-0 hover:bg-zinc-50/50 transition-colors ${
                  i % 2 === 0 ? "bg-white" : "bg-zinc-50/30"
                }`}
              >
                <div className="px-6 py-4 text-zinc-700 font-medium">{row.car}</div>
                <div className="px-6 py-4 text-right">
                  <span className="font-bold text-zinc-900 text-base">
                    {season === "winter" ? row.winter : row.summer}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-3 text-sm text-zinc-600"
              >
                <div className="flex items-center justify-center h-5 w-5 rounded-full bg-green-50 shrink-0 mt-0.5">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                {benefit}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
            Cene specijalne ponude važe za minimum 5 dana iznajmljivanja (pon-pet).
            Garantujemo samo cene unapred potvrđenih rezervacija.
          </p>
        </div>
      </div>
    </section>
  );
}
