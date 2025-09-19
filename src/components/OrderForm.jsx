import React, { useMemo, useState, useEffect } from "react";
export default function OrderForm({ initial, onSubmit, onCancel }) {
  const [title, setTitle]   = useState(initial?.title ?? "");
  const [price, setPrice]   = useState(initial?.price ?? 0);
  const [paidAt, setPaidAt] = useState(initial?.paidAt ?? "");
  const [status, setStatus] = useState(initial?.status ?? "pending");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ title, price: Number(price), paidAt, status });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="text-sm">Judul Kelas</label>
        <input value={title} onChange={(e)=>setTitle(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" required />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm">Harga</label>
          <input type="number" value={price} onChange={(e)=>setPrice(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" required />
        </div>
        <div>
          <label className="text-sm">Waktu Pembayaran</label>
          <input value={paidAt} onChange={(e)=>setPaidAt(e.target.value)} placeholder="10 Juni 2023, 14.17" className="mt-1 w-full rounded-xl border px-3 py-2" />
        </div>
      </div>
      <div>
        <label className="text-sm">Status</label>
        <select value={status} onChange={(e)=>setStatus(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2">
          <option value="pending">Menunggu</option>
          <option value="success">Berhasil</option>
          <option value="failed">Gagal</option>
          <option value="unpaid">Belum Bayar</option>
        </select>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="rounded-xl border px-4 py-2">Batal</button>
        <button type="submit" className="rounded-xl bg-rose-500 px-4 py-2 text-white">{initial ? "Simpan" : "Tambah"}</button>
      </div>
    </form>
  );
}
