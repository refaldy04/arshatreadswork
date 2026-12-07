"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { navigation } from "@/data/business";

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
    };
    const closeOnWideScreen = () => { if (window.innerWidth >= 900) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnWideScreen);
    return () => { document.removeEventListener("keydown", closeOnEscape); window.removeEventListener("resize", closeOnWideScreen); };
  }, [open]);

  return <header className="site-header">
    <div className="container header-inner">
      <Brand />
      <nav aria-label="Navigasi utama" className="desktop-nav">{navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <Link href="/#penawaran" className="button button-small header-cta">Minta penawaran <ArrowUpRight size={16} /></Link>
      <button ref={buttonRef} type="button" className="menu-toggle" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-navigation" aria-label="Navigasi seluler" className="mobile-nav" hidden={!open}>
      {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={18} /></Link>)}
      <Link href="/#penawaran" onClick={() => setOpen(false)}>Minta penawaran<ArrowUpRight size={18} /></Link>
    </nav>
  </header>;
}
