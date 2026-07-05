"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calculator, ScanLine } from "lucide-react";
import { categories, products } from "@/lib/data";
import { rupiah } from "@/lib/utils";

export function QuickOrderForm() {
  const router = useRouter();
  const [category, setCategory] = useState("Pulsa");
  const [target, setTarget] = useState("");
  const [selected, setSelected] = useState(products[0].id);
  const filtered = useMemo(() => products.filter((product) => product.category === category).slice(0, 4), [category]);
  const product = products.find((item) => item.id === selected) ?? filtered[0] ?? products[0];

  function submit() {
    const params = new URLSearchParams({ product: product.id, target: target || "0812-7788-1100" });
    router.push(`/checkout?${params.toString()}`);
  }

  return (
    <section className="terminal-panel overflow-hidden rounded-[30px]">
      <div className="grid gap-0 lg:grid-cols-[210px_minmax(0,1fr)]">
        <aside className="border-b border-slate-200 bg-[#14233b] p-4 lg:border-b-0 lg:border-r lg:border-white/10">
          <div className="mb-4 flex items-center gap-2 text-amber-200">
            <Calculator size={18} />
            <span className="text-xs font-black uppercase tracking-[0.24em]">Mode Kasir</span>
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {categories.map((item) => {
              const Icon = item.icon;
              const active = item.name === category;
              return (
                <button key={item.slug} onClick={() => { setCategory(item.name); setSelected(products.find((entry) => entry.category === item.name)?.id ?? products[0].id); }} className={`flex items-center gap-2 rounded-2xl px-3 py-3 text-left text-sm font-black transition ${active ? "bg-amber-300 text-[#14233b]" : "bg-white/7 text-white hover:bg-white/14"}`} type="button">
                  <Icon size={17} /> {item.name}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="grid gap-5 p-5 md:p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_auto]">
            <label className="grid gap-2 text-sm font-black text-slate-600">
              Nomor / ID Pelanggan
              <span className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4">
                <ScanLine size={18} className="text-teal-700" />
                <input value={target} onChange={(event) => setTarget(event.target.value)} className="w-full bg-transparent outline-none" placeholder="0812xxxx / ID meter / ID game" />
              </span>
            </label>
            <div className="rounded-2xl bg-amber-50 px-5 py-4">
              <span className="block text-xs font-black uppercase tracking-[0.18em] text-amber-700">Total Estimasi</span>
              <strong className="text-2xl text-[#14233b]">{rupiah(product.price + product.adminFee)}</strong>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((item) => (
              <button key={item.id} onClick={() => setSelected(item.id)} className={`relative overflow-hidden rounded-[22px] border bg-white p-4 text-left transition hover:-translate-y-1 ${selected === item.id ? "border-teal-500 shadow-xl shadow-teal-100" : "border-slate-200"}`} type="button">
                <span className="absolute right-0 top-0 h-20 w-20 rounded-bl-[44px] bg-amber-100" />
                <span className="relative flex items-center gap-3">
                  <span className="grid h-14 w-24 place-items-center rounded-2xl bg-slate-50 p-2 shadow-sm">
                    <Image src={item.logo} alt={`Logo ${item.provider}`} width={86} height={36} className="max-h-9 w-auto object-contain" />
                  </span>
                  <span>
                    <strong className="block text-[#14233b]">{item.name}</strong>
                    <span className="text-sm text-slate-500">{item.sold.toLocaleString("id-ID")} order</span>
                  </span>
                </span>
                <span className="relative mt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500">{item.provider}</span>
                  <strong className="text-teal-700">{rupiah(item.price + item.adminFee)}</strong>
                </span>
              </button>
            ))}
          </div>

          <button onClick={submit} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-teal-600 px-8 font-black text-white shadow-xl shadow-teal-100 transition hover:bg-[#14233b]" type="button">
            Buat Invoice Sekarang <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
