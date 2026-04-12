"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronDown, Search, ShieldCheck, PhoneCall, FileCheck } from "lucide-react";

export function HeroBooking() {
  const [location, setLocation] = useState("");
  const [locationOpen, setLocationOpen] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");

  return (
    <section className="relative">
      {/* Hero banner image */}
      <div className="relative h-[340px] md:h-[400px] bg-gradient-to-br from-sky-100 via-sky-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-car.jpg')] bg-cover bg-center opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center h-full text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-3"
          >
            Iznajmite automobil u Beogradu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg text-zinc-500 max-w-xl"
          >
            Od 22€ dnevno. Neograničena kilometraža, kasko i zeleni karton uključeni.
          </motion.p>
        </div>
      </div>

      {/* Booking bar — single row, overlapping the banner */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-full shadow-xl shadow-zinc-200/60 border border-zinc-200/60 flex flex-col md:flex-row md:items-center overflow-hidden"
        >
          {/* Location */}
          <div className="relative flex-1 min-w-0 border-b md:border-b-0 md:border-r border-zinc-100">
            <label className="absolute left-5 top-2.5 text-[10px] font-semibold text-[#E7302F] uppercase tracking-widest">
              Lokacija
            </label>
            <div className="relative">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-16 pt-5 pb-1 pl-5 pr-10 bg-transparent text-sm text-zinc-900 font-medium appearance-none focus:outline-none cursor-pointer truncate"
              >
                <option value="">Izaberite lokaciju</option>
                <option value="aerodrom">Aerodrom Nikola Tesla</option>
                <option value="kancelarija">ZIM kancelarija</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
            </div>
          </div>

          {/* Pickup date */}
          <div className="relative flex-1 min-w-0 border-b md:border-b-0 md:border-r border-zinc-100">
            <label className="absolute left-5 top-2.5 text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
              Preuzimanje
            </label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full h-16 pt-5 pb-1 px-5 bg-transparent text-sm text-zinc-900 font-medium focus:outline-none"
            />
          </div>

          {/* Pickup time */}
          <div className="relative w-full md:w-28 border-b md:border-b-0 md:border-r border-zinc-100">
            <label className="absolute left-5 top-2.5 text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
              Vreme
            </label>
            <input
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full h-16 pt-5 pb-1 px-5 bg-transparent text-sm text-zinc-900 font-medium focus:outline-none"
            />
          </div>

          {/* Return date */}
          <div className="relative flex-1 min-w-0 border-b md:border-b-0 md:border-r border-zinc-100">
            <label className="absolute left-5 top-2.5 text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
              Vraćanje
            </label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full h-16 pt-5 pb-1 px-5 bg-transparent text-sm text-zinc-900 font-medium focus:outline-none"
            />
          </div>

          {/* Return time */}
          <div className="relative w-full md:w-28 border-b md:border-b-0 border-zinc-100">
            <label className="absolute left-5 top-2.5 text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
              Vreme
            </label>
            <input
              type="time"
              value={returnTime}
              onChange={(e) => setReturnTime(e.target.value)}
              className="w-full h-16 pt-5 pb-1 px-5 bg-transparent text-sm text-zinc-900 font-medium focus:outline-none"
            />
          </div>

          {/* Search button */}
          <div className="p-2 flex items-center justify-center">
            <button className="h-12 w-12 md:h-12 md:w-12 rounded-full bg-[#E7302F] hover:bg-[#d12b2a] flex items-center justify-center shadow-lg shadow-[#E7302F]/25 hover:shadow-[#E7302F]/35 transition-all shrink-0">
              <Search className="h-5 w-5 text-white" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Trust signals */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8 pb-6"
      >
        {[
          { icon: CarIcon, text: "Neograničena kilometraža" },
          { icon: ShieldCheck, text: "Full kasko uključen" },
          { icon: PhoneCall, text: "24h pomoć na putu" },
          { icon: FileCheck, text: "Zeleni karton besplatno" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-zinc-400">
            <Icon className="h-4 w-4 text-zinc-300" />
            <span>{text}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

function CarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-2-2.2-3.3C13 5.6 11.7 5 10.5 5H5.5c-1 0-2 .5-2.6 1.3L1 9.6C.4 10.4 0 11.4 0 12.4V16c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}
