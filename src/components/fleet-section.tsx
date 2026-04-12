"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Fuel, Settings2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

type Vehicle = {
  name: string;
  category: string;
  group: "car" | "suv" | "van";
  seats: number;
  luggage: string;
  fuel: string;
  transmission: string;
  priceRsd: number | null;
  slug: string;
  image: string | null;
};

const vehicles: Vehicle[] = [
  { name: "Ford Fiesta / Škoda Fabia", category: "C kat.", group: "car", seats: 4, luggage: "2", fuel: "Benzin", transmission: "Manual", priceRsd: 2596, slug: "ford-fiesta-skoda-fabia", image: "/cars/skoda-scala.jpg" },
  { name: "Peugeot 208 1.6 diesel", category: "C kat.", group: "car", seats: 4, luggage: "2", fuel: "Dizel", transmission: "Manual", priceRsd: 2596, slug: "peugeot-208-diesel", image: "/cars/peugeot-308.jpg" },
  { name: "Renault Clio 90T Grand Tour", category: "Karavan CSW", group: "car", seats: 4, luggage: "3", fuel: "Dizel", transmission: "Manual", priceRsd: 2596, slug: "renault-clio-grand-tour-diesel", image: "/cars/renault-clio-grand-tour.jpg" },
  { name: "Renault Clio", category: "C kat.", group: "car", seats: 4, luggage: "2", fuel: "Benzin", transmission: "Manual", priceRsd: 2714, slug: "renault-clio", image: "/cars/renault-clio.jpg" },
  { name: "Fiat Tipo 1.4", category: "Srednji D", group: "car", seats: 5, luggage: "3", fuel: "Benzin", transmission: "Manual", priceRsd: 3068, slug: "fiat-tipo", image: null },
  { name: "Peugeot 308 diesel", category: "Srednji D", group: "car", seats: 5, luggage: "3", fuel: "Dizel", transmission: "Manual", priceRsd: 3186, slug: "peugeot-308-diesel", image: "/cars/peugeot-308.jpg" },
  { name: "Peugeot 308 automatic", category: "Srednji DA", group: "car", seats: 5, luggage: "3", fuel: "Dizel", transmission: "Automatic", priceRsd: 3186, slug: "peugeot-308-automatic", image: "/cars/peugeot-308.jpg" },
  { name: "Opel Astra J 1.4 Turbo", category: "Srednji F", group: "car", seats: 5, luggage: "3", fuel: "Benzin", transmission: "Manual", priceRsd: 3422, slug: "opel-astra-turbo-sedan", image: null },
  { name: "Opel Astra 1.6 automatic", category: "Srednji FA", group: "car", seats: 5, luggage: "3", fuel: "Benzin", transmission: "Automatic", priceRsd: 3422, slug: "opel-astra-automatic", image: null },
  { name: "Škoda Scala", category: "CA kat.", group: "car", seats: 4, luggage: "3", fuel: "Benzin", transmission: "Manual", priceRsd: 3422, slug: "skoda-scala", image: "/cars/skoda-scala.jpg" },
  { name: "Škoda Scala automatic DSG", category: "Srednji DA", group: "car", seats: 5, luggage: "3", fuel: "Benzin", transmission: "Automatic", priceRsd: 3658, slug: "skoda-scala-automatic", image: "/cars/skoda-scala-2.jpg" },
  { name: "Renault Megane SW", category: "Karavan FASW", group: "car", seats: 5, luggage: "4", fuel: "Dizel", transmission: "Automatic", priceRsd: 3422, slug: "renault-megane-sw-automatic", image: null },
  { name: "VW Golf Wagon automatic", category: "Karavan FASW", group: "car", seats: 5, luggage: "4", fuel: "Dizel", transmission: "Automatic", priceRsd: 4130, slug: "vw-golf-wagon-automatic", image: null },
  { name: "Opel Insignia", category: "Limuzina G", group: "car", seats: 5, luggage: "4", fuel: "Dizel", transmission: "Manual", priceRsd: 4602, slug: "opel-insignia", image: null },
  { name: "Fiat 500X SUV diesel", category: "SUV", group: "suv", seats: 5, luggage: "2+1", fuel: "Dizel", transmission: "Manual", priceRsd: 3422, slug: "fiat-500x-suv-diesel", image: "/cars/fiat-500x.jpg" },
  { name: "Škoda Kamiq SUV automatic", category: "SUV automatik", group: "suv", seats: 5, luggage: "3", fuel: "Benzin", transmission: "Automatic", priceRsd: 3894, slug: "skoda-kamiq-suv-automatic", image: "/cars/skoda-kamiq.jpg" },
  { name: "Dacia Duster SUV 4x4", category: "SUV 4X4", group: "suv", seats: 5, luggage: "4", fuel: "Dizel", transmission: "Manual", priceRsd: 4130, slug: "dacia-duster-4x4", image: null },
  { name: "Renault Kadjar SUV diesel", category: "SUV", group: "suv", seats: 5, luggage: "4", fuel: "Dizel", transmission: "Manual", priceRsd: 4248, slug: "renault-kadjar-suv-diesel", image: null },
  { name: "Renault Kadjar automatic", category: "SUV automatik", group: "suv", seats: 5, luggage: "4", fuel: "Dizel", transmission: "Automatic", priceRsd: 4484, slug: "renault-kadjar-suv-automatic", image: null },
  { name: "Opel Vivaro 8+1 kombi", category: "Kombi", group: "van", seats: 9, luggage: "6", fuel: "Dizel", transmission: "Manual", priceRsd: null, slug: "opel-vivaro-kombi", image: "/cars/opel-vivaro.jpg" },
  { name: "Opel Vivaro automatik 8+1", category: "Kombi", group: "van", seats: 8, luggage: "6", fuel: "Dizel", transmission: "Automatic", priceRsd: null, slug: "opel-vivaro-automatic-kombi", image: "/cars/opel-vivaro.jpg" },
  { name: "Citroen Jumpy automatic 8+1", category: "Kombi", group: "van", seats: 8, luggage: "6", fuel: "Dizel", transmission: "Automatic", priceRsd: null, slug: "citroen-jumpy-automatic-kombi", image: null },
];

const filters = [
  { key: "all", label: "Sva vozila" },
  { key: "car", label: "Automobili" },
  { key: "suv", label: "SUV" },
  { key: "van", label: "Kombiji" },
] as const;

export function FleetSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeFilter === "all"
      ? vehicles
      : vehicles.filter((v) => v.group === activeFilter);

  const displayed = showAll || activeFilter !== "all" ? filtered : filtered.slice(0, 8);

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
            Flota
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            Koji automobil vam odgovara?
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Od gradskog hatchbacka do SUV-a sa 4x4 pogonom. Sve cene su konačne — kasko i kilometraža uključeni.
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-full bg-white border border-zinc-200/80 p-1.5 shadow-sm">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeFilter === f.key
                    ? "bg-zinc-900 text-white shadow-sm"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayed.map((vehicle, i) => (
            <motion.div
              key={vehicle.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/vozila/${vehicle.slug}`}>
                <div className="group bg-white rounded-3xl border border-zinc-100 hover:border-zinc-200 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 overflow-hidden h-full">
                  <div className="aspect-[16/10] bg-gradient-to-br from-zinc-100 to-zinc-50 flex items-center justify-center overflow-hidden">
                    {vehicle.image ? (
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <Car className="h-12 w-12 text-zinc-200 group-hover:text-zinc-300 transition-colors" />
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-zinc-900 text-[15px] leading-snug group-hover:text-[#E7302F] transition-colors">
                        {vehicle.name}
                      </h3>
                      {vehicle.transmission === "Automatic" && (
                        <Badge className="rounded-lg text-[10px] px-2 py-0.5 bg-zinc-100 text-zinc-600 hover:bg-zinc-100 font-semibold shrink-0">
                          AT
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-zinc-400 font-medium">
                      {vehicle.category}
                    </span>

                    <div className="flex items-center gap-4 mt-4 text-xs text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        {vehicle.seats}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5" />
                        {vehicle.luggage}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Fuel className="h-3.5 w-3.5" />
                        {vehicle.fuel}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Settings2 className="h-3.5 w-3.5" />
                        {vehicle.transmission === "Automatic" ? "AT" : "MT"}
                      </span>
                    </div>

                    <div className="mt-5 pt-4 border-t border-zinc-50 flex items-end justify-between">
                      {vehicle.priceRsd ? (
                        <div>
                          <span className="text-2xl font-bold text-zinc-900">
                            {vehicle.priceRsd.toLocaleString("sr-RS")}
                          </span>
                          <span className="text-xs text-zinc-400 ml-1">
                            RSD/dan
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm font-medium text-zinc-400">
                          Na upit
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#E7302F] opacity-0 group-hover:opacity-100 transition-opacity">
                        Pogledajte →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {activeFilter === "all" && !showAll && filtered.length > 8 && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 h-12 px-8 rounded-full border border-zinc-200 text-zinc-700 font-semibold hover:bg-zinc-50 transition-all"
            >
              Pogledajte sva vozila ({filtered.length})
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Car(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-2-2.2-3.3C13 5.6 11.7 5 10.5 5H5.5c-1 0-2 .5-2.6 1.3L1 9.6C.4 10.4 0 11.4 0 12.4V16c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}
