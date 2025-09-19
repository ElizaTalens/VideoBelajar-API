import React, { useMemo, useState, useEffect } from "react";
import Logo from "../components/Logo";
import StatusTabs from "../components/StatusTabs";
import SearchBox from "../components/SearchBox";
import OrderCard from "../components/OrderCard";
import Pagination from "../components/Pagination";
import Modal from "../components/Modal";
import OrderForm from "../components/OrderForm";
import { formatIDR } from "../utils/format";
import SiteFooter from "../components/SiteFooter";
import { ordersApi } from "../services/api/crud";

const STATUSES = ["all", "pending", "success", "failed", "unpaid"]; 

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeStatus, setActiveStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const pageSize = 4;

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await ordersApi.list();
        setOrders(data);
      } catch (e) {
        setError(e?.message || "Gagal memuat data");
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const base = activeStatus === "all" ? orders : orders.filter(o => o.status === activeStatus);
    const q = query.trim().toLowerCase();
    return q
      ? base.filter(o =>
          o.title?.toLowerCase().includes(q) || String(o.id).toLowerCase().includes(q)
        )
      : base;
  }, [orders, activeStatus, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  async function addOrder(data) {
    const created = await ordersApi.create({
      ...data,
      paidAt: data?.paidAt ?? new Date().toISOString(),
    });
    setOrders(prev => [created, ...prev]);
    setPage(1);
  }

  async function updateOrder(id, patch) {
    const updated = await ordersApi.update(id, patch);
    setOrders(prev => prev.map(o => (String(o.id) === String(id) ? updated : o)));
  }

  async function deleteOrder(id) {
    await ordersApi.remove(id);
    setOrders(prev => prev.filter(o => String(o.id) !== String(id)));
  }

  return (
    <div className="min-h-screen bg-[#fbfbfb] text-slate-800">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Logo className="h-6 w-auto" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Kategori</span>
            <div className="size-8 rounded-full bg-slate-200" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6 grid grid-cols-12 gap-6">
        <aside className="col-span-12 md:col-span-3">
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Daftar Pesanan</div>
            <p className="text-sm text-slate-500">Informasi terperinci mengenai pembelian</p>
            <nav className="mt-4 space-y-2">
              <button className="w-full rounded-xl border px-3 py-2 text-left hover:bg-slate-50">Profil Saya</button>
              <button className="w-full rounded-xl border px-3 py-2 text-left hover:bg-slate-50">Kelas Saya</button>
              <button className="w-full rounded-xl border bg-amber-100 px-3 py-2 text-left">Pesanan Saya</button>
            </nav>
          </div>
        </aside>

        <section className="col-span-12 md:col-span-9">
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <StatusTabs
              active={activeStatus}
              statuses={STATUSES}
              onChange={(key) => { setActiveStatus(key); setPage(1); }}
            />

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex w-full items-center gap-2 sm:w-auto">
                <SearchBox value={query} onChange={setQuery} placeholder="Cari Kelas" />
                <div className="relative">
                  <select className="appearance-none rounded-xl border bg-white px-3 py-2 pr-8 text-sm">
                    <option>Urutkan</option>
                    <option>Terbaru</option>
                    <option>Terlama</option>
                  </select>
                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500">▾</span>
                </div>
              </div>

              <button
                onClick={() => { setEditTarget(null); setShowForm(true); }}
                className="self-end rounded-xl bg-rose-500 px-4 py-2 text-white shadow hover:shadow-md sm:self-auto"
              >
                Tambah Pesanan
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {loading && <div>Memuat…</div>}
              {error && <div className="text-red-600">Error: {error}</div>}
              {!loading && !error && pageItems.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  formatIDR={formatIDR}
                  onEdit={() => { setEditTarget(order); setShowForm(true); }}
                  onDelete={() => deleteOrder(order.id)}
                />
              ))}
              {!loading && !error && pageItems.length === 0 && (
                <div className="rounded-xl border border-dashed p-8 text-center text-slate-500">
                  Tidak ada data.
                </div>
              )}
            </div>

            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </section>
      </main>

      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <OrderForm
            initial={editTarget}
            onCancel={() => setShowForm(false)}
            onSubmit={(payload) => {
              if (editTarget) updateOrder(editTarget.id, payload);
              else addOrder(payload);
              setShowForm(false);
            }}
          />
        </Modal>
      )}

      <SiteFooter />
    </div>
  );
}
