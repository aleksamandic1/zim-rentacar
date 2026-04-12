"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronDown, Search, ShieldCheck, PhoneCall, FileCheck } from "lucide-react";

const timeSlots = [
  "06:00", "06:30", "07:00", "07:30", "08:00", "08:30",
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30", "22:00",
];

function formatTime(t: string) {
  const [h, m] = t.split(":");
  const hour = parseInt(h);
  return `${hour.toString().padStart(2, "0")}:${m}`;
}

function formatDateDisplay(dateStr: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  const day = d.getDate();
  const months = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"];
  const days = ["ned", "pon", "uto", "sre", "čet", "pet", "sub"];
  return `${days[d.getDay()]}, ${day}. ${months[d.getMonth()]}`;
}

function TimeDropdown({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (open && listRef.current && value) {
      const index = timeSlots.indexOf(value);
      if (index > -1) {
        listRef.current.scrollTop = index * 40 - 80;
      }
    }
  }, [open, value]);

  return (
    <div ref={ref} className="relative h-16 flex flex-col justify-center px-5">
      <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest leading-none mb-1.5">
        {label}
      </span>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 bg-transparent focus:outline-none cursor-pointer"
      >
        <span className={`text-sm font-medium leading-none ${value ? "text-zinc-900" : "text-zinc-400"}`}>
          {value || "Vreme"}
        </span>
        <ChevronDown className={`h-3.5 w-3.5 text-zinc-300 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50">
          <div
            ref={listRef}
            className="bg-white rounded-2xl shadow-xl border border-zinc-200/80 max-h-[240px] overflow-y-auto py-2"
          >
            {timeSlots.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  onChange(t);
                  setOpen(false);
                }}
                className={`w-full px-5 py-2.5 text-left text-sm transition-colors ${
                  t === value
                    ? "bg-[#E7302F]/10 text-[#E7302F] font-semibold"
                    : "text-zinc-700 hover:bg-zinc-50 font-medium"
                }`}
              >
                {formatTime(t)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DateField({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className="relative h-16 flex flex-col justify-center px-5 cursor-pointer"
      onClick={() => inputRef.current?.showPicker?.()}
    >
      <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest leading-none mb-1.5">
        {label}
      </span>
      <div className="flex items-center gap-1">
        <span className={`text-sm font-medium leading-none ${value ? "text-zinc-900" : "text-zinc-400"}`}>
          {value ? formatDateDisplay(value) : "Izaberite datum"}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-zinc-300" />
      </div>
      <input
        ref={inputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
    </div>
  );
}

export function HeroBooking() {
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("09:00");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("09:00");

  return (
    <section className="relative">
      <div className="relative h-[340px] md:h-[400px] bg-gradient-to-br from-sky-200 via-sky-100 to-white overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center h-full text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-3"
          >
            Vaš automobil već čeka u Beogradu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg text-zinc-500 max-w-xl"
          >
            Prerezervisanje traje 2 minuta. Cena već od 2.596 RSD/dan uključuje kasko, kilometražu i zeleni karton. Bez skrivenih troškova.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-full shadow-xl shadow-zinc-200/60 border border-zinc-200/60 flex flex-col md:flex-row md:items-center overflow-visible"
        >
          {/* Location */}
          <div className="relative flex-1 min-w-0 border-b md:border-b-0 md:border-r border-zinc-100 h-16 flex flex-col justify-center px-5">
            <span className="text-[10px] font-semibold text-[#E7302F] uppercase tracking-widest leading-none mb-1.5">
              Lokacija
            </span>
            <div className="relative">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent text-sm text-zinc-900 font-medium leading-none appearance-none focus:outline-none cursor-pointer truncate pr-6"
              >
                <option value="">Izaberite lokaciju</option>
                <option value="aerodrom">Aerodrom Nikola Tesla</option>
                <option value="kancelarija">ZIM kancelarija</option>
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-300 pointer-events-none" />
            </div>
          </div>

          {/* Pickup date */}
          <div className="flex-1 min-w-0 border-b md:border-b-0 md:border-r border-zinc-100">
            <DateField
              value={pickupDate}
              onChange={setPickupDate}
              label="Datum preuzimanja"
            />
          </div>

          {/* Pickup time */}
          <div className="w-full md:w-[120px] border-b md:border-b-0 md:border-r border-zinc-100">
            <TimeDropdown
              value={pickupTime}
              onChange={setPickupTime}
              label="Vreme preuzimanja"
            />
          </div>

          {/* Return date */}
          <div className="flex-1 min-w-0 border-b md:border-b-0 md:border-r border-zinc-100">
            <DateField
              value={returnDate}
              onChange={setReturnDate}
              label="Datum vraćanja"
            />
          </div>

          {/* Return time */}
          <div className="w-full md:w-[120px] border-b md:border-b-0 border-zinc-100">
            <TimeDropdown
              value={returnTime}
              onChange={setReturnTime}
              label="Vreme vraćanja"
            />
          </div>

          {/* Search button */}
          <div className="p-2 flex items-center justify-center">
            <button className="h-12 w-12 rounded-full bg-[#E7302F] hover:bg-[#d12b2a] flex items-center justify-center shadow-lg shadow-[#E7302F]/25 hover:shadow-[#E7302F]/35 transition-all shrink-0 cursor-pointer">
              <Search className="h-5 w-5 text-white" aria-label="Prerezervisanje" />
            </button>
          </div>
        </motion.div>
      </div>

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
