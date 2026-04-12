"use client";

import { motion } from "framer-motion";

export function VideoSection() {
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
            Video
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Pogledajte ko stoji iza ZIM-a
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Kratko, konkretno — ko smo, šta radimo i zašto nam se klijenti vraćaju od 2002.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl shadow-zinc-300/50 ring-1 ring-zinc-200/50">
            <iframe
              src="https://www.youtube.com/embed/TmT4svLiUM8"
              title="ZIM Rent a Car Belgrade promo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
