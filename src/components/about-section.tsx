"use client";

import { motion } from "framer-motion";
import { Calendar, Hotel, Globe, Headphones } from "lucide-react";

const stats = [
  { icon: Calendar, value: "24+", label: "Godina iskustva" },
  { icon: Hotel, value: "160+", label: "Hotela za isporuku" },
  { icon: Globe, value: "4", label: "Jezika podrške" },
  { icon: Headphones, value: "24/7", label: "Pomoć na putu" },
];

export function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-semibold text-[#E7302F] uppercase tracking-widest mb-3">
              O nama
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-6 leading-tight">
              Vaš pouzdan partner za
              <br />
              iznajmljivanje automobila
            </h2>
            <div className="space-y-4 text-zinc-500 leading-relaxed">
              <p>
                Kad iznajmite auto u gradu koji ne poznajete, bitno vam je jedno
                — da sve prođe bez problema. Zato ZIM postoji od 2002. Dvadeset
                četiri godine iskustva znači da znamo šta vam treba pre nego što
                pitate.
              </p>
              <p>
                Donosimo vozilo na aerodrom Nikola Tesla, u vaš hotel ili
                apartman — bilo gde u Beogradu. Isporučujemo u više od 160
                lokacija. Bez čekanja, bez komplikacija.
              </p>
              <p>
                Kasko, PDV, neograničena kilometraža i zeleni karton su uvek
                uključeni. Putujete u Crnu Goru, Grčku ili Mađarsku? Nema
                dodatnih troškova. Cena koju vidite je cena koju plaćate.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid grid-cols-2 gap-5">
              {stats.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-zinc-50 rounded-3xl p-6 md:p-8"
                >
                  <div className="h-11 w-11 rounded-2xl bg-[#E7302F]/10 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-[#E7302F]" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-zinc-900 mb-1">
                    {value}
                  </div>
                  <div className="text-sm text-zinc-500">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
