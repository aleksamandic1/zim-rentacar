"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-14 md:px-16 md:py-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#E7302F]/20 via-transparent to-transparent" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ne čekajte da vam neko drugi iznajmi baš taj auto
            </h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-8 leading-relaxed">
              Prerezervisanje traje 2 minuta i ništa vas ne obavezuje. Izaberite vozilo, mi potvrđujemo — plaćate tek kad preuzmete ključ.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/vozila"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-[#E7302F] text-white font-semibold hover:bg-[#d12b2a] shadow-lg shadow-[#E7302F]/25 transition-all"
              >
                Izaberite vozilo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+381659872651"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full border border-zinc-700 text-zinc-300 font-medium hover:bg-zinc-800 transition-all"
              >
                Pozovite nas
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
