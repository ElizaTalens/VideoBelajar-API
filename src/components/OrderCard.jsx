import React from "react";
import Badge from "./_StatusBadge";

export default function OrderCard({ order, formatIDR, onEdit, onDelete }) {
  const borderTone =
    order.status === "success" ? "border-[#CDEFD7]" :
    order.status === "failed"  ? "border-[#F7D5D8]" :
    order.status === "unpaid"  ? "border-[#FBE7B6]" :
                                 "border-brand-border";

  return (
    <div className={`overflow-hidden rounded-xl border ${borderTone} bg-white`}>
      <div className="flex items-start justify-between gap-4 p-4">
        <div className="text-xs text-slate-500">
          No. Invoice: <a className="text-rose-600 underline" href="#">{order.id}</a>
          <span className="ml-3">Waktu Pembayaran: {order.paidAt}</span>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge status={order.status} />
          <div className="flex gap-2">
            <button onClick={onEdit} className="rounded-lg border border-brand-border px-3 py-1 text-sm hover:bg-slate-50">Edit</button>
            <button onClick={onDelete} className="rounded-lg border border-brand-border px-3 py-1 text-sm text-rose-600 hover:bg-rose-50">Hapus</button>
          </div>
        </div>
      </div>

      <div className="px-4 pb-3">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-slate-200" />
          <div className="flex-1">
            <div className="font-medium"> {order.title} </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Harga</div>
            <div className="font-semibold">{formatIDR(order.price)}</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-brand-border bg-[#F6FAF7] px-4 py-2 text-sm">
        <div className="text-slate-600">Total Pembayaran</div>
        <div className="font-semibold text-emerald-600">{formatIDR(order.price)}</div>
      </div>
    </div>
  );
}
