import { ordersApi } from "../services/api/crud"; 
const STATUS_KEYS = ["all", "pending", "success", "failed", "unpaid"];

export const STATUSES = [
  { key: "all",     label: "Semua Pesanan" },
  { key: "pending", label: "Menunggu" },
  { key: "success", label: "Berhasil" },
  { key: "failed",  label: "Gagal" },
  { key: "unpaid",  label: "Belum Dibayar" },
];

export const INITIAL_ORDERS = [
  { id: "HEL/VL/10062023-1", title: "Belajar Microsoft Office dan Google Workspace untuk Pemula", price: 300000, paidAt: "10 Juni 2023, 14.17", status: "success" },
  { id: "HEL/VL/10062023-2", title: "Belajar Microsoft Office dan Google Workspace untuk Pemula", price: 300000, paidAt: "10 Juni 2023, 14.17", status: "failed" },
  { id: "HEL/VL/10062023-3", title: "Belajar Microsoft Office dan Google Workspace untuk Pemula", price: 300000, paidAt: "10 Juni 2023, 14.17", status: "unpaid" },
  { id: "HEL/VL/10062023-4", title: "Belajar Microsoft Office dan Google Workspace untuk Pemula", price: 300000, paidAt: "10 Juni 2023, 14.17", status: "success" },
  { id: "HEL/VL/10062023-5", title: "Belajar Microsoft Office dan Google Workspace untuk Pemula", price: 300000, paidAt: "10 Juni 2023, 14.17", status: "success" },
];
