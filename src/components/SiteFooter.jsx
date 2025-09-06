import React from "react";
import Logo from "./Logo";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

function IconCircle({ title, href = "#", Icon }) {
  return (
    <a
      href={href}
      aria-label={title}
      className="grid size-8 place-items-center rounded-full border border-slate-300 text-slate-600 transition
                 hover:border-rose-400 hover:text-rose-500"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* top area */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-5">
          {/* left brand + address */}
          <div className="sm:col-span-2">
            <Logo className="h-6 w-auto" />
            <p className="mt-3 text-slate-600">
              Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
            </p>
            <div className="mt-4 space-y-1 text-sm text-slate-600">
              <p>Jl. Usman Effendi No. 50 Lowokwaru, Malang</p>
              <p>+62-877-7123-1234</p>
            </div>
          </div>

          {/* Kategori */}
          <div>
            <h4 className="font-semibold">Kategori</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Digital & Teknologi</li>
              <li>Pemasaran</li>
              <li>Manajemen Bisnis</li>
              <li>Pengembangan Diri</li>
              <li>Desain</li>
            </ul>
          </div>

          {/* Perusahaan */}
          <div>
            <h4 className="font-semibold">Perusahaan</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Tentang Kami</li>
              <li>FAQ</li>
              <li>Kebijakan Privasi</li>
              <li>Ketentuan Layanan</li>
              <li>Bantuan</li>
            </ul>
          </div>

          {/* Komunitas */}
          <div>
            <h4 className="font-semibold">Komunitas</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Tips Sukses</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex items-center justify-between border-t pt-6 text-xs text-slate-500">
          <p>©2023 Gerobok Sayur All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <IconCircle title="LinkedIn"  Icon={FaLinkedinIn} />
            <IconCircle title="Instagram" Icon={FaInstagram} />
            <IconCircle title="Facebook"  Icon={FaFacebookF} />
            <IconCircle title="Twitter"   Icon={FaTwitter} />
          </div>
        </div>
      </div>
    </footer>
  );
}
