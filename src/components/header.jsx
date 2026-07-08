import React from 'react';
import { Menu } from 'lucide-react';

export default function Header({ toggleSidebar, title }) {
  return (
    <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8 w-full">
      <div className="flex items-center gap-3">
        {/* Tombol Menu khusus HP */}
        <button className="p-2 text-slate-600 border border-slate-200 rounded-xl md:hidden hover:bg-slate-50 shadow-sm cursor-pointer" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">Selamat datang kembali, <span className="font-semibold text-slate-700">Ustadz Aqsha</span>.</p>
        </div>
      </div>
      <div>
        <select className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-sm w-full sm:w-auto">
          <option>T.A 2025/2026 - Ganjil</option>
          <option>T.A 2025/2026 - Genap</option>
        </select>
      </div>
    </header>
  );
}
