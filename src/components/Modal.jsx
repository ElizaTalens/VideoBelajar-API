import React from "react";

export default function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="font-semibold">Form Pesanan</div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100">✕</button>
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}
