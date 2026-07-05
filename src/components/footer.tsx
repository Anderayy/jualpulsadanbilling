import Link from "next/link";
import { Mail, MessageCircle, ReceiptText, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f7f1e6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-black text-[#132238]"><ReceiptText /> JualPulsaBilling</h2>
          <p className="text-sm leading-7 text-slate-600">Loket digital untuk jual pulsa, token listrik, bayar tagihan, top up e-wallet, dan voucher digital.</p>
          <div className="mt-5 flex gap-3 text-teal-700"><Send /><MessageCircle /><Mail /></div>
        </div>
        <FooterGroup title="Produk" items={["Pulsa", "Paket Data", "Token PLN", "E-Wallet"]} />
        <FooterGroup title="Loket" items={["Cek Transaksi", "Agen Billing", "API Dokumentasi", "Promo"]} />
        <FooterGroup title="Bantuan" items={["Pusat Bantuan", "Blog", "Syarat Layanan", "Privasi"]} />
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">© 2026 jualpulsadanbilling.com · Loket Pembayaran Digital.</div>
    </footer>
  );
}

function FooterGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 font-bold uppercase tracking-wide text-[#132238]">{title}</h3>
      <div className="grid gap-3 text-sm text-slate-600">
        {items.map((item) => (
          <Link key={item} href={`/${item.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-teal-700">
            {item}
          </Link>
        ))}
      </div>
    </div>
  );
}
