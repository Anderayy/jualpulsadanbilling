import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/data";
import { rupiah } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/checkout?product=${product.id}`} className="group block overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200">
      <div className="relative h-24 bg-[#14233b] p-4 text-white">
        <div className={`absolute inset-0 bg-gradient-to-br ${product.tone} opacity-80`} />
        <span className="relative inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-black uppercase tracking-[0.14em]">{product.category}</span>
        <span className="absolute bottom-[-26px] left-4 grid h-16 w-28 place-items-center rounded-2xl border border-slate-200 bg-white p-3 shadow-lg">
          <Image src={product.logo} alt={`Logo ${product.provider}`} width={96} height={40} className="max-h-10 w-auto object-contain" />
        </span>
      </div>
      <div className="px-4 pb-4 pt-10">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-black text-[#14233b]">{product.name}</h3>
            <p className="text-sm text-slate-500">{product.provider}</p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-800 transition group-hover:bg-teal-600 group-hover:text-white">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="mt-3 min-h-10 text-sm leading-5 text-slate-500">{product.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Harga jual</span>
          <strong className="text-lg text-teal-700">{product.price ? rupiah(product.price) : "Cek tagihan"}</strong>
        </div>
      </div>
    </Link>
  );
}
