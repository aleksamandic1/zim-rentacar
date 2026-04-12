"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Banknote, Clock, Plane } from "lucide-react";

const reasons = [
  {
    icon: Banknote,
    title: "Sve uključeno u cenu",
    description: "Kasko, PDV, neograničena kilometraža, zeleni karton i navigacija — bez skrivenih troškova.",
  },
  {
    icon: ShieldCheck,
    title: "24 godine poverenja",
    description: "Od 2002. godine iznajmljujemo vozila poslovnim i turističkim putnicima u Srbiji.",
  },
  {
    icon: Plane,
    title: "Aerodrom Nikola Tesla",
    description: "Čekamo vas sa tablom na aerodromu. Brzo preuzimanje, vozilo parkirano u glavnoj garaži.",
  },
  {
    icon: Clock,
    title: "Bez komplikacija",
    description: "Minimalan depozit, mogućnost bez depozita uz Cardoo. Prerezervisanje za 2 minuta.",
  },
];

export function WhyZimSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-[#E7302F] uppercase tracking-widest mb-3">
            Zašto ZIM
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
            Jednostavno. Pouzdano. Povoljno.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-[#E7302F]/10 mb-5">
                <Icon className="h-6 w-6 text-[#E7302F]" />
              </div>
              <h3 className="font-bold text-zinc-900 mb-2">{title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
