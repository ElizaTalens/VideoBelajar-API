import React from "react";

export default function Badge({ status }) {
  const map = {
    success: { text: "Berhasil",    cn: "bg-[#E7F8ED] text-emerald-700" },
    failed:  { text: "Gagal",       cn: "bg-[#FFE4E6] text-brand-red" },
    unpaid:  { text: "Belum Bayar", cn: "bg-[#FFF1C6] text-amber-700" },
    pending: { text: "Menunggu",    cn: "bg-slate-100 text-slate-700" },
  };
  const item = map[status] || { text: status, cn: "bg-slate-100 text-slate-700" };
  return <span className={`rounded-full px-2 py-0.5 text-xs ${item.cn}`}>{item.text}</span>;
}
