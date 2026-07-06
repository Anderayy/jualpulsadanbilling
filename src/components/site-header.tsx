"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, ReceiptText, Search, X } from "lucide-react";
import { mainMenu } from "@/lib/data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#1f2f46]/10 bg-[#fffaf2]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center gap-4 px-4 py-3 lg:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[18px] bg-[#14233b] text-amber-300 shadow-lg shadow-slate-300">
              <ReceiptText size={24} />
            </span>
            <span className="leading-none">
              <span className="block text-xl font-black tracking-tight text-[#14233b] md:text-2xl">JualPulsa</span>
              <span className="block text-xs font-black uppercase tracking-[0.32em] text-amber-700">Billing</span>
            </span>
          </Link>

          <nav className="ml-4 hidden items-center gap-2 rounded-[22px] border border-slate-200 bg-white p-2 text-sm font-black text-slate-600 shadow-sm xl:flex">
            {mainMenu.slice(1, 8).map(([label, href]) => (
              <Link key={href} href={href} className="rounded-2xl px-4 py-3 transition hover:bg-[#14233b] hover:text-white">
                {label}
              </Link>
            ))}
          </nav>

          <label className="ml-auto hidden h-12 min-w-[270px] items-center gap-3 rounded-[18px] border border-slate-200 bg-white px-4 text-sm text-slate-500 shadow-sm lg:flex">
            <Search size={18} />
            <input className="w-full bg-transparent outline-none" placeholder="Cari invoice, produk, nomor..." />
          </label>

          <Link href="/transaction-tracking" className="hidden rounded-[18px] bg-amber-100 px-5 py-3 text-sm font-black text-amber-800 md:block">
            Track
          </Link>
          <Link href="/login" className="hidden font-black text-[#14233b] md:block">Login</Link>
          <Link href="/reseller" className="hidden font-black text-[#14233b] md:block">Reseller</Link>
          <Link href="/admin/login" className="hidden font-black text-[#14233b] md:block">Admin CMS</Link>
          <Link href="/register" className="hidden rounded-[18px] bg-teal-600 px-5 py-3 font-black text-white shadow-lg shadow-teal-100 md:block">
            Daftar
          </Link>
          <button className="ml-auto grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-sm xl:hidden" onClick={() => setOpen(true)} aria-label="Open menu" type="button">
            <Menu />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[#fffaf2] p-5 xl:hidden">
          <div className="mb-6 flex items-center justify-between">
            <span className="flex items-center gap-3 text-2xl font-black text-[#14233b]"><ReceiptText /> JualPulsaBilling</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" type="button"><X /></button>
          </div>
          <div className="grid gap-2">
            {mainMenu.map(([label, href]) => (
              <Link onClick={() => setOpen(false)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700" key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link onClick={() => setOpen(false)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700" href="/admin/login">Admin CMS</Link>
          </div>
        </div>
      )}
    </>
  );
}
