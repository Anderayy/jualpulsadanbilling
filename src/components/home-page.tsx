"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { ArrowRight, BadgeCheck, BellRing, ClipboardList, Headphones, ReceiptText, ShieldCheck, Store, WalletCards } from "lucide-react";
import { chartData, liveOrders, products, promos } from "@/lib/data";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { QuickOrderForm } from "@/components/quick-order-form";
import { SiteHeader } from "@/components/site-header";
import { rupiah } from "@/lib/utils";

const stats = [
  { label: "Invoice hari ini", value: "1.284", icon: BellRing },
  { label: "Sukses diproses", value: "98.7%", icon: BadgeCheck },
  { label: "Volume loket", value: "Rp 42.8M", icon: WalletCards },
];

export function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f1e4] text-[#14233b]">
      <SiteHeader />

      <section className="desk-grid border-b border-slate-200">
        <div className="mx-auto max-w-[1320px] px-5 py-10">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_460px]">
            <div className="relative overflow-hidden rounded-[36px] bg-[#fffaf2] p-7 shadow-xl shadow-slate-200 md:p-10">
              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-black text-teal-700">
                  <Store size={16} /> Loket PPOB & Billing
                </span>
                <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight md:text-6xl">
                  Jual pulsa, data, dan tagihan dari satu meja kasir digital.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                  Dibuat untuk agen yang butuh input cepat, invoice jelas, produk lengkap, dan tampilan loket yang rapi.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="#transaksi" className="inline-flex items-center gap-2 rounded-[18px] bg-teal-600 px-7 py-4 font-black text-white shadow-xl shadow-teal-100">
                    Mulai Transaksi <ArrowRight size={18} />
                  </Link>
                  <Link href="/transaction-tracking" className="rounded-[18px] border border-slate-200 bg-white px-7 py-4 font-black text-[#14233b] shadow-sm">
                    Cek Invoice
                  </Link>
                </div>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="rounded-[22px] border border-slate-200 bg-white p-5">
                      <Icon className="mb-3 text-amber-700" />
                      <strong className="block text-2xl">{stat.value}</strong>
                      <span className="text-sm font-bold text-slate-500">{stat.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative min-h-[420px] overflow-hidden rounded-[36px] bg-[#14233b] shadow-xl shadow-slate-300">
              <Image src="/images/billing-counter-hero.png" alt="Counter pembayaran pulsa dan billing" fill priority sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14233b]/92 via-[#14233b]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-amber-200">Dashboard Loket</p>
                <h2 className="mt-2 text-3xl font-black">Produk, invoice, dan status dalam satu alur.</h2>
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-[24px] bg-[#14233b] py-3 text-white">
            <div className="ticket-marquee flex min-w-max gap-3 px-5">
              {[...liveOrders, ...liveOrders, ...liveOrders].map((order, index) => (
                <span key={`${order.name}-${index}`} className="flex shrink-0 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <BadgeCheck size={18} className="text-amber-300" />
                  <strong>{order.name}</strong>
                  <span className="text-white/65">{order.product}</span>
                  <span className="font-black text-amber-200">{order.amount}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="transaksi" className="mx-auto max-w-[1320px] px-5 py-10">
        <div className="mb-5">
          <SectionTitle eyebrow="Transaksi" title="Input cepat untuk kasir" copy="Kategori, nomor tujuan, produk, dan invoice dibuat dalam satu panel besar supaya tidak kepotong." />
        </div>
        <QuickOrderForm />
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-6 px-5 py-8 lg:grid-cols-[1fr_390px]">
        <div className="rounded-[34px] bg-white p-6 shadow-xl shadow-slate-200">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <SectionTitle eyebrow="Rekap" title="Arus transaksi loket" copy="Simulasi omzet harian dari transaksi pelanggan." />
            <span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-black text-teal-700">7 Hari</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => rupiah(Number(value))} />
                <Bar dataKey="value" fill="#0f766e" radius={[18, 18, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside className="rounded-[34px] bg-[#14233b] p-6 text-white shadow-xl shadow-slate-300">
          <h2 className="mb-5 flex items-center gap-2 text-2xl font-black"><ClipboardList /> Antrian Provider</h2>
          <div className="grid gap-3">
            {liveOrders.map((order, index) => (
              <div key={`${order.name}-${order.product}`} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-300 text-sm font-black text-[#14233b]">{index + 1}</span>
                <span className="min-w-0 flex-1">
                  <strong className="block truncate">{order.product}</strong>
                  <span className="text-sm text-white/60">{order.name} - {order.city}</span>
                </span>
                <span className="text-sm font-black text-teal-200">OK</span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <SectionTitle eyebrow="Katalog" title="Produk siap jual" copy="Logo operator dan merchant ditampilkan jelas, bukan kartu teks polos." />
          <Link href="/pulsa" className="hidden rounded-2xl bg-[#14233b] px-5 py-3 font-black text-white md:block">Lihat katalog</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-10">
        <SectionTitle eyebrow="Promo" title="Banner campaign" copy="Promo dibuat visual dan tidak lagi berbentuk kartu kosong." />
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {promos.map((promo) => (
            <Link key={promo.title} href="/promotions" className="group relative min-h-[300px] overflow-hidden rounded-[34px] p-6 text-white shadow-xl shadow-slate-200">
              <Image src={promo.image} alt={promo.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14233b] via-[#14233b]/45 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end">
                <span className="mb-3 w-fit rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-[#14233b]">PROMO</span>
                <h3 className="text-2xl font-black">{promo.title}</h3>
                <p className="mt-2 text-white/80">{promo.copy}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-5 px-5 py-10 md:grid-cols-3">
        <Info icon={ReceiptText} title="Invoice jelas" text="Nomor invoice, produk, admin fee, total, dan status pembayaran terlihat rapi." />
        <Info icon={ShieldCheck} title="Siap operasional" text="Admin, audit log, provider log, refund, dan laporan sudah disiapkan sebagai mock." />
        <Info icon={Store} title="Cocok untuk loket" text="Alurnya dibuat untuk agen yang melayani pembeli berulang sepanjang hari." />
      </section>

      <Link href="https://wa.me/6281234567890" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-teal-600 text-white shadow-xl" aria-label="WhatsApp customer service"><Headphones /></Link>
      <LiveToast />
      <Footer />
    </main>
  );
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <div><p className="text-sm font-black uppercase tracking-[0.2em] text-amber-700">{eyebrow}</p><h2 className="mt-2 text-3xl font-black md:text-4xl">{title}</h2><p className="mt-2 max-w-2xl text-slate-500">{copy}</p></div>;
}

function Info({ icon: Icon, title, text }: { icon: typeof ReceiptText; title: string; text: string }) {
  return <div className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm"><Icon className="mb-4 text-teal-700" /><h3 className="text-xl font-black">{title}</h3><p className="mt-2 leading-7 text-slate-500">{text}</p></div>;
}

function LiveToast() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % liveOrders.length), 3200);
    return () => window.clearInterval(timer);
  }, []);
  const order = liveOrders[index];
  return (
    <div className="fixed bottom-24 left-5 z-40 hidden max-w-[370px] items-center gap-3 rounded-[24px] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200 md:flex">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-100 text-teal-700"><BadgeCheck size={19} /></span>
      <div className="min-w-0"><p className="truncate text-sm font-bold">{order.name} dari {order.city} membeli {order.product}</p><p className="text-xs text-slate-500">invoice berhasil - {order.amount}</p></div>
    </div>
  );
}
