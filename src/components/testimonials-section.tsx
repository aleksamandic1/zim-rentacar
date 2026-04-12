"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marko S.",
    location: "Beograd",
    text: "Odlična usluga od početka do kraja. Preuzeo sam auto na aerodromu za 5 minuta, sve je bilo spremno. Cene su fer i nema skrivenih troškova.",
    rating: 5,
  },
  {
    name: "Elena K.",
    location: "Moskva, Rusija",
    text: "Koristim ZIM svaki put kad dolazim u Beograd. Profesionalni su, pouzdani i uvek imaju čist, dobro održavan automobil spreman za mene.",
    rating: 5,
  },
  {
    name: "Thomas W.",
    location: "Berlin, Nemačka",
    text: "Najbolji rent a car u Beogradu. Bez depozita sa Cardoo, full kasko uključen, zeleni karton za putovanje po regionu. Sve jednostavno.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-zinc-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-[#E7302F] uppercase tracking-widest mb-3">
            Utisci
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Ne verujte nama — verujte njima
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-3xl p-7 border border-zinc-100 hover:shadow-lg hover:shadow-zinc-200/50 transition-all"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-zinc-600 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-zinc-900 text-sm">{t.name}</p>
                <p className="text-xs text-zinc-400">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
