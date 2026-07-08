import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DataSantri from './components/DataSantri';
import DataKelas from './components/DataKelas';
import DataKeuangan from './components/DataKeuangan';
import Login from './components/Login';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  
  // State untuk menyimpan data user yang sedang login
  const [userLogin, setUserLogin] = useState(null); 

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Fungsi saat Login Berhasil
  const handleLoginSuccess = (userData) => {
    setUserLogin(userData);
    
    // REDIRECT OTOMATIS BERDASARKAN ROLE (Sesuai Flowchart)
    if (userData.role === 'Pimpinan') {
      setActivePage('dashboard');
    } else if (userData.role === 'Bendahara') {
      setActivePage('keuangan');
    } else if (userData.role === 'Wali Kelas') {
      setActivePage('kelas');
    }
  };

  // Fungsi Logout
  const handleLogout = () => {
    setUserLogin(null);
    setActivePage('dashboard');
  };

  // 1. JIKA BELUM LOGIN -> TAMPILKAN HALAMAN FORM LOGIN & VALIDASI
  if (!userLogin) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // 2. JIKA SUDAH LOGIN -> TAMPILKAN DASHBOARD UTAMA SESUAI ROLE
  return (
    <div className="flex flex-row min-h-screen w-screen bg-slate-50 text-slate-800 antialiased overflow-x-hidden">
      
      {/* Memanggil Komponen Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
        activePage={activePage} 
        setActivePage={setActivePage}
        userRole={userLogin.role}
        onLogout={handleLogout}
      />

      {/* Sisi Konten Bagian Kanan */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto w-full">
        {/* Memanggil Komponen Header */}
        <Header 
          toggleSidebar={toggleSidebar} 
          title={
            activePage === 'dashboard' ? 'Dashboard Utama' : 
            activePage === 'keuangan' ? 'Halaman Keuangan' : 
            activePage === 'kelas' ? 'Halaman Kelas' : 'Manajemen Data Santri'
          } 
        />

        {/* ─── ROLE PIMPINAN: AKSES DASHBOARD UTAMA & SEMUA MENU ─── */}
        {activePage === 'dashboard' && userLogin.role === 'Pimpinan' && (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Total Santri</span>
                  <div className="text-3xl font-bold text-slate-900 mt-1">442</div>
                </div>
                <div className="text-2xl bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center text-slate-600 shadow-inner">👥</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Santri Aktif</span>
                  <div className="text-3xl font-bold text-emerald-600 mt-1">365</div>
                </div>
                <div className="text-xl bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">🟢</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Tidak Aktif</span>
                  <div className="text-3xl font-bold text-rose-600 mt-1">77</div>
                </div>
                <div className="text-xl bg-rose-50 text-rose-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">🔴</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Catatan Konseling</span>
                  <div className="text-3xl font-bold text-amber-600 mt-1">102</div>
                </div>
                <div className="text-xl bg-amber-50 text-amber-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">📝</div>
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 mb-4">📈 Status Transisi Akademik</h3>
                <div className="divide-y divide-slate-100">
                  <div className="flex justify-between py-3.5 text-sm text-slate-600"><span>Naik Kelas</span><strong className="text-slate-900">0 Santri</strong></div>
                  <div className="flex justify-between py-3.5 text-sm text-slate-600"><span>Tidak Naik Kelas</span><strong className="text-slate-900">0 Santri</strong></div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* MENU DATA SANTRI (Bisa diakses Pimpinan) */}
        {activePage === 'santri' && userLogin.role === 'Pimpinan' && (
          <DataSantri />
        )}

        {/* ─── ROLE BENDAHARA & PIMPINAN: HALAMAN KEUANGAN ─── */}
        {activePage === 'keuangan' && (userLogin.role === 'Bendahara' || userLogin.role === 'Pimpinan') && (
          <DataKeuangan userRole={userLogin.role} />
        )}

        {/* ─── ROLE WALI KELAS & PIMPINAN: HALAMAN KELAS ─── */}
        {activePage === 'kelas' && (userLogin.role === 'Wali Kelas' || userLogin.role === 'Pimpinan') && (
          <DataKelas userRole={userLogin.role} userName={userLogin.nama} />
        )}

        {/* PROTEKSI: JIKA USER MENCOBA AKSES DASHBOARD TAPI BUKAN PIMPINAN */}
        {activePage === 'dashboard' && userLogin.role !== 'Pimpinan' && (
          <div className="p-6 bg-rose-50 text-rose-700 rounded-2xl border border-rose-100 text-sm font-medium">
            🔒 Maaf, menu Dashboard Utama hanya dapat diakses oleh akun dengan Role Pimpinan.
          </div>
        )}

      </main>
    </div>
  );
}
