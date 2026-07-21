import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DataSantri from './components/DataSantri';
import DataKelas from './components/DataKelas';
import DataKeuangan from './components/DataKeuangan';
import Login from './components/Login';
import DataGuru from './components/DataGuru';
import QismuSehat from './components/QismuSehat';
import QismuKeamanan from './components/QismuKeamanan';
import { santriData as initialSantriData } from './data/dummyData';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [santriData, setSantriData] = useState(initialSantriData);
  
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
    } else if (userData.role === 'Guru Pengajar') {
      setActivePage('jadwal');
    } else if (userData.role === 'Qismu Sehat') {
      setActivePage('kesehatan');
    } else if (userData.role === 'Qismu Keamanan') {
      setActivePage('keamanan');
    }
  };

  // Fungsi Logout
  const handleLogout = () => {
    setUserLogin(null);
    setActivePage('dashboard');
  };

  // Update Santri Data (untuk absensi/kesehatan/keamanan)
  const updateSantri = (updatedSantri) => {
    setSantriData(prev => prev.map(s => s.id === updatedSantri.id ? updatedSantri : s));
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
            activePage === 'keuangan' ? 'Manajemen Keuangan' : 
            activePage === 'kelas' ? 'Wali Kelas' : 
            activePage === 'jadwal' ? 'Jadwal Mengajar' :
            activePage === 'kesehatan' ? 'Kamar Sehat' :
            activePage === 'keamanan' ? 'Perizinan Keamanan' : 'Data Master'
          } 
        />

        {/* DASHBOARD PIMPINAN */}
        {activePage === 'dashboard' && userLogin.role === 'Pimpinan' && (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Total Santri</span>
                  <div className="text-3xl font-bold text-slate-900 mt-1">{santriData.length}</div>
                </div>
                <div className="text-2xl bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center text-slate-600 shadow-inner">👥</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Santri Sakit</span>
                  <div className="text-3xl font-bold text-rose-600 mt-1">
                    {santriData.filter(s => s.sakit).length}
                  </div>
                </div>
                <div className="text-xl bg-rose-50 text-rose-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">🤒</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Izin Keluar</span>
                  <div className="text-3xl font-bold text-amber-600 mt-1">
                    {santriData.filter(s => s.izin).length}
                  </div>
                </div>
                <div className="text-xl bg-amber-50 text-amber-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">🚗</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center transition-all hover:shadow-md">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">SPP Lunas (Bln Ini)</span>
                  <div className="text-3xl font-bold text-emerald-600 mt-1">
                    {santriData.filter(s => s.statusPembayaran === 'Lunas').length}
                  </div>
                </div>
                <div className="text-xl bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">💰</div>
              </div>
            </section>
          </>
        )}

        {/* HALAMAN-HALAMAN BERDASARKAN ROLE */}
        {activePage === 'santri' && userLogin.role === 'Pimpinan' && (
          <DataSantri data={santriData} setData={setSantriData} />
        )}

                {activePage === 'keuangan' && (userLogin.role === 'Bendahara' || userLogin.role === 'Pimpinan') && (
          <DataKeuangan data={santriData} userRole={userLogin.role} updateSantri={updateSantri} />
        )}


        {activePage === 'kelas' && (userLogin.role === 'Wali Kelas' || userLogin.role === 'Pimpinan') && (
          <DataKelas 
            data={santriData.filter(s => s.kelasFull === userLogin.kelasAmpuan || userLogin.role === 'Pimpinan')} 
            userRole={userLogin.role} 
            userName={userLogin.nama} 
            updateSantri={updateSantri}
          />
        )}

        {activePage === 'jadwal' && (userLogin.role === 'Wali Kelas' || userLogin.role === 'Pimpinan') && (
          <DataGuru 
            user={userLogin} 
            santriData={santriData} 
            updateSantri={updateSantri}
          />
        )}

        {activePage === 'kesehatan' && (userLogin.role === 'Qismu Sehat' || userLogin.role === 'Pimpinan') && (
          <QismuSehat data={santriData} updateSantri={updateSantri} />
        )}

        {activePage === 'keamanan' && (userLogin.role === 'Qismu Keamanan' || userLogin.role === 'Pimpinan') && (
          <QismuKeamanan data={santriData} updateSantri={updateSantri} />
        )}

        {/* PROTEKSI AKSES */}
        {activePage === 'dashboard' && userLogin.role !== 'Pimpinan' && (
          <div className="p-6 bg-rose-50 text-rose-700 rounded-2xl border border-rose-100 text-sm font-medium">
            🔒 Maaf, menu Dashboard Utama hanya dapat diakses oleh Pimpinan.
          </div>
        )}

      </main>
    </div>
  );
}

