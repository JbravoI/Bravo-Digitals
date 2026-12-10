"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { headerData } from "./Navigation/menuData";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-[76px] max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {headerData.map((item) => <Link key={item.href} href={item.href} className="text-sm font-bold text-slate-600 transition hover:text-[#126f83]">{item.label}</Link>)}
        </nav>
        <Link href="/speak" className="hidden rounded-full bg-[#10233f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#126f83] sm:block">Share your journey</Link>
        <button className="rounded-lg p-2 text-[#10233f] lg:hidden" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
          <span className="sr-only">Toggle navigation</span><span aria-hidden="true" className="text-2xl">{open ? "×" : "☰"}</span>
        </button>
      </div>
      {open && <nav id="mobile-nav" className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden" aria-label="Mobile navigation"><div className="mx-auto grid max-w-6xl gap-2">
        {headerData.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-bold text-slate-700 hover:bg-slate-100">{item.label}</Link>)}
      </div></nav>}
    </header>
  );
}
