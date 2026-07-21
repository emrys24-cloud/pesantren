import React from 'react';

export default function Sidebar({ isOpen, toggleSidebar, activePage, setActivePage, userRole, onLogout }) {
  
  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-100 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col justify-between`}>
      
      <div>
        {/* Header Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-50">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-600/20">
            RM
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-800 leading-tight">Raudhatul Musthafa</h1>
            <span className="text-[11px] text-emerald-600 font-semibold uppercase tracking-wider">{userRole}</span>
          </div>
        </div>

        {/* Menu Navigasi */}
        <div className="p-4 space-y-6">
          {/* Kelompok Menu Utama */}
          <div>
            <span className="px-3 text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">Utama</span>
            <div className="space-y-1">
              
              {/* Menu Dashboard: Hanya muncul untuk Pimpinan (Super Admin) */}
              {userRole === 'Pimpinan' && (
                <button
                  onClick={() => setActivePage('dashboard')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activePage === 'dashboard' 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>📊</span> Dashboard
                </button>
              )}

              {/* Menu Keuangan: Hanya muncul untuk Bendahara & Pimpinan */}
              {(userRole === 'Bendahara' || userRole === 'Pimpinan') && (
                <button
                  onClick={() => setActivePage('keuangan')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activePage === 'keuangan' 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>💰</span> Keuangan / SPP
                </button>
              )}

                            {/* Menu Jadwal/Guru: Wali Kelas (yang juga guru) & Pimpinan */}
              {(userRole === 'Wali Kelas' || userRole === 'Pimpinan') && (
                <button
                  onClick={() => setActivePage('jadwal')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activePage === 'jadwal' 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>⏰</span> Jadwal Mengajar
                </button>
              )}

              {/* Menu Kesehatan */}
              {(userRole === 'Qismu Sehat' || userRole === 'Pimpinan') && (
                <button
                  onClick={() => setActivePage('kesehatan')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activePage === 'kesehatan' 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>🤒</span> Kamar Sehat
                </button>
              )}

              {/* Menu Keamanan */}
              {(userRole === 'Qismu Keamanan' || userRole === 'Pimpinan') && (
                <button
                  onClick={() => setActivePage('keamanan')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activePage === 'keamanan' 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>🛡️</span> Perizinan
                </button>
              )}


            </div>
          </div>

          {/* Kelompok Menu Akademik (Contoh Menu untuk Pimpinan) */}
          {userRole === 'Pimpinan' && (
            <div>
              <span className="px-3 text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">Akademik & Santri</span>
              <div className="space-y-1">
                <button
                  onClick={() => setActivePage('santri')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activePage === 'santri' 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>👥</span> Data Santri
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bagian Bawah: Tombol Keluar Akun */}
      <div className="p-4 border-t border-slate-50">
        <button
          onClick={onLogout} // 👈 MENYAMBUNGKAN FUNGSI LOGOUT DARI APP.JSX
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
        >
          <span>🚪</span> Keluar Akun
        </button>
      </div>

    </aside>
  );
}
