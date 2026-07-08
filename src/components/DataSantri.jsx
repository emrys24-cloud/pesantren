import React, { useState } from 'react';

export default function DataSantri() {
  const [isOpen, setIsOpen] = useState(false);
  const [daftarSantri, setDaftarSantri] = useState([
    { nis: '202501001', nama: 'Muhammad Al-Fatih', kelas: 'Kelas X - MA', status: 'Aktif' }
  ]);

  const [inputNis, setInputNis] = useState('');
  const [inputNama, setInputNama] = useState('');
  const [inputKelas, setInputKelas] = useState('Kelas X - MA');

  const handleSimpan = (e) => {
    e.preventDefault();
    if (!inputNis || !inputNama) {
      alert('Mohon isi NIS dan Nama Lengkap!');
      return;
    }

    const santriBaru = {
      nis: inputNis,
      nama: inputNama,
      kelas: inputKelas,
      status: 'Aktif'
    };

    setDaftarSantri([...daftarSantri, santriBaru]);
    setInputNis('');
    setInputNama('');
    setInputKelas('Kelas X - MA');
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      {/* FILTER & TOMBOL TAMBAH (Kembali ke Desain Awal) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-80">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input 
              type="text" 
              placeholder="Cari nama atau NIS santri..." 
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm" 
            />
          </div>
          <button 
            onClick={() => setIsOpen(true)}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>➕</span> Tambah Santri Baru
          </button>
        </div>

        {/* TABEL DATA SANTRI (Struktur NIS, Nama, Kelas, Status, Aksi) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 w-32">NIS</th>
                <th className="py-4 px-6">Nama Lengkap</th>
                <th className="py-4 px-6 w-48">Kelas / Jenjang</th>
                <th className="py-4 px-6 w-40">Status</th>
                <th className="py-4 px-6 w-32 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {daftarSantri.map((santri) => (
                <tr key={santri.nis} className="hover:bg-slate-50/60 transition-all">
                  <td className="py-4 px-6 font-semibold text-slate-900">{santri.nis}</td>
                  <td className="py-4 px-6 font-medium text-slate-900">{santri.nama}</td>
                  <td className="py-4 px-6 text-slate-500">{santri.kelas}</td>
                  <td className="py-4 px-6">
                    <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full font-bold text-xs border border-emerald-100/60 inline-flex items-center gap-1">
                      🟢 {santri.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 flex justify-center gap-2">
                    <button className="p-2 bg-slate-50 hover:bg-amber-50 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-200/60 cursor-pointer transition-colors">✏️</button>
                    <button className="p-2 bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-lg border border-slate-200/60 cursor-pointer transition-colors">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* POP-UP MODAL FORM (Desain Hijau Emerald Modern) */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden transform transition-all">
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-base font-bold text-slate-900">Tambah Santri Baru</h2>
                <p className="text-xs text-slate-400 mt-0.5">Lengkapi formulir untuk menambahkan data.</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-sm">✕</button>
            </div>

            <form onSubmit={handleSimpan} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Nomor Induk Santri (NIS)</label>
                <input 
                  type="text" 
                  required
                  value={inputNis}
                  onChange={(e) => setInputNis(e.target.value)}
                  placeholder="Contoh: 202501002" 
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Nama Lengkap</label>
                <input 
                  type="text" 
                  required
                  value={inputNama}
                  onChange={(e) => setInputNama(e.target.value)}
                  placeholder="Masukkan nama lengkap santri" 
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Kelas / Jenjang</label>
                <select 
                  value={inputKelas}
                  onChange={(e) => setInputKelas(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm cursor-pointer"
                >
                  <option value="Kelas X - MA">Kelas X - MA</option>
                  <option value="Kelas XI - MA">Kelas XI - MA</option>
                  <option value="Kelas XII - MA">Kelas XII - MA</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm">Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
