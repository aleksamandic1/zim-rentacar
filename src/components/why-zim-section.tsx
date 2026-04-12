"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Banknote, Clock, Plane } from "lucide-react";

const reasons = [
  {
    icon: Banknote,
    title: "Cena koju vidite je cena koju plaćate",
    description: "Kasko, PDV, kilometraža, zeleni karton i navigacija su već uračunati. Nema dodataka na kraju.",
  },
  {
    icon: ShieldCheck,
    title: "24 godine — isti vlasnik, ista posvećenost",
    description: "Porodična firma od 2002. Naši klijenti se vraćaju jer znaju šta ih čeka: ispravan auto i fer odnos.",
  },
  {
    icon: Plane,
    title: "Čekamo vas na aerodromu sa tablom",
    description: "Sletite, preuzmite auto u garaži, krenite. Bez čekanja u redovima, bez transfera do kancelarije.",
  },
  {
    icon: Clock,
    title: "Prerezervisanje za 2 minuta, bez obaveza",
    description: "Izaberite auto i termin — mi potvrđujemo. Bez kreditne kartice unapred, otkazivanje je besplatno.",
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
            Zašto 160+ hotela u Beogradu preporučuje ZIM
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
