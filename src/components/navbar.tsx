"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "/vozila", label: "Vozila" },
  { href: "/cene/automobili", label: "Cene" },
  { href: "/specijalna-ponuda", label: "Ponuda" },
  { href: "/o-nama", label: "O nama" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-zinc-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/zim-logo.svg"
              alt="ZIM Rent a Car"
              width={110}
              height={46}
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100/80 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+381659872651"
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-900 transition-colors"
            >
              <Phone className="h-4 w-4" />
              +381 65 987 2651
            </a>
            <Link
              href="/vozila"
              className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-[#E7302F] text-white text-sm font-semibold hover:bg-[#d12b2a] shadow-md shadow-[#E7302F]/20 hover:shadow-[#E7302F]/30 transition-all"
            >
              Prerezervisanje
            </Link>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-2xl hover:bg-zinc-100 transition-colors">
              <Menu className="h-5 w-5 text-zinc-700" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 rounded-l-3xl">
              <div className="flex flex-col gap-2 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium text-zinc-900 px-4 py-3 rounded-2xl hover:bg-zinc-100 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="h-px bg-zinc-100 my-4" />
                <a
                  href="tel:+381659872651"
                  className="flex items-center gap-3 text-lg font-medium text-zinc-900 px-4 py-3 rounded-2xl hover:bg-zinc-100 transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  +381 65 987 2651
                </a>
                <Link
                  href="/vozila"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center h-12 px-6 rounded-2xl bg-[#E7302F] text-white font-semibold hover:bg-[#d12b2a] shadow-lg shadow-[#E7302F]/20 transition-all mt-4"
                >
                  Prerezervisanje
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
