import React, { useState } from 'react';
import DetailSantri from './DetailSantri';

export default function DataKelas({ userRole, userName }) {
  const kelasWali = userName === 'Ustadz Ahmad' ? 'Kelas X - MA' : 'Semua Kelas';
  const [selectedKelas, setSelectedKelas] = useState('Kelas X - MA');
  const [halamanDetail, setHalamanDetail] = useState(false);
  const [selectedSantri, setSelectedSantri] = useState(null);

  const [daftarSantri, setDaftarSantri] = useState([
    { nis: '202501001', nama: 'Muhammad Al-Fatih', kelas: 'Kelas X - MA', absen: 'Belum Absen', nilai: 85 },
    { nis: '202501002', nama: 'Zaid bin Tsabit', kelas: 'Kelas X - MA', absen: 'Belum Absen', nilai: 90 },
    { nis: '202501003', nama: 'Ali bin Abi Thalib', kelas: 'Kelas X - MA', absen: 'Belum Absen', nilai: 88 },
    { nis: '202501004', nama: 'Umar bin Khattab', kelas: 'Kelas X - MA', absen: 'Belum Absen', nilai: 92 },
    { nis: '202501005', nama: 'Hamzah bin Abdul Muthalib', kelas: 'Kelas X - MA', absen: 'Belum Absen', nilai: 87 },
    { nis: '202501006', nama: 'Bilal bin Rabah', kelas: 'Kelas X - MA', absen: 'Belum Absen', nilai: 84 }
  ]);

  const isOtoritasPenuh = userRole === 'Pimpinan' || selectedKelas === kelasWali;
  const santriTerfilter = daftarSantri.filter(s => s.kelas === selectedKelas);

  const setStatusKetidakhadiran = (nis, statusBaru) => {
    setDaftarSantri(prev => {
      const updated = prev.map(s => s.nis === nis ? { ...s, absen: s.absen === statusBaru ? 'Belum Absen' : statusBaru } : s);
      const adaAbsen = updated.some(s => s.kelas === selectedKelas && ['Alpa', 'Izin', 'Sakit'].includes(s.absen));
      return adaAbsen ? updated.map(s => s.kelas === selectedKelas && s.absen === 'Belum Absen' ? { ...s, absen: 'Hadir' } : s) : updated;
    });
  };

  if (halamanDetail && selectedSantri) {
    return <DetailSantri santri={selectedSantri} isOtoritasPenuh={isOtoritasPenuh} onKembali={() => setHalamanDetail(false)} />;
  }

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Manajemen Kelas & Akademik</h2>
            <p className="text-xs text-slate-400 mt-1">Kelas Binaan: <span className="text-emerald-600 font-semibold">{kelasWali}</span></p>
            <p className="text-xs font-semibold text-slate-500 mt-1.5 flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-lg w-fit">📅 Tanggal: Senin, 6 Juli 2026</p>
          </div>
          <select value={selectedKelas} onChange={(e) => setSelectedKelas(e.target.value)} className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none shadow-sm cursor-pointer">
            <option value="Kelas X - MA">Kelas X - MA</option>
            <option value="Kelas XI - MA">Kelas XI - MA</option>
            <option value="Kelas XII - MA">Kelas XII - MA</option>
          </select>
        </div>
        {isOtoritasPenuh && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="text-xs text-slate-500">💡 <span className="font-semibold text-slate-700">Tips:</span> Centang anak absen, lalu klik Set Sisa Hadir.</div>
            <div className="flex gap-3 w-full sm:w-auto items-center">
              <button type="button" onClick={() => setDaftarSantri(daftarSantri.map(s => s.kelas === selectedKelas ? { ...s, absen: 'Belum Absen' } : s))} className="px-5 py-2.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-xl cursor-pointer">🔄 Reset</button>
              <button type="button" onClick={() => setDaftarSantri(daftarSantri.map(s => s.kelas === selectedKelas && (s.absen === 'Belum Absen' || s.absen === 'Belum Diabsen') ? { ...s, absen: 'Hadir' } : s))} className="px-6 py-2.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl cursor-pointer shadow-sm flex items-center gap-2"><span className="bg-white/20 w-5 h-5 rounded-md flex items-center justify-center text-[10px]">✓</span>Set Sisa/Semua Hadir</button>
            </div>
          </div>
        )}
      </div>
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 w-28">NIS</th>
                <th className="py-4 px-6 w-56">Nama Lengkap</th>
                <th className="py-4 px-4 text-center w-24">🔴 Alpa</th>
                <th className="py-4 px-4 text-center w-24">🟡 Izin</th>
                <th className="py-4 px-4 text-center w-24">🔵 Sakit</th>
                <th className="py-4 px-6 text-center w-36">Status Akhir</th>
                <th className="py-4 px-6 text-center w-24">Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {santriTerfilter.map((santri) => (
                <tr key={santri.nis} className="hover:bg-slate-50/60 transition-all">
                  <td className="py-4 px-6 font-semibold text-slate-900">{santri.nis}</td>
                                    {/* NAMA MURID SEKARANG BISA DIKLIK UNTUK BUKA DETAIL */}
                  <td className="py-4 px-6 font-medium">
                    <button
                      type="button"
                      onClick={() => { setSelectedSantri(santri); setHalamanDetail(true); }}
                      className="text-slate-900 hover:text-emerald-600 hover:underline text-left font-medium cursor-pointer transition-colors focus:outline-none"
                    >
                      {santri.nama}
                    </button>
                  </td>

                  <td className="py-4 px-6 text-center"><input type="checkbox" disabled={!isOtoritasPenuh} checked={santri.absen === 'Alpa'} onChange={() => setStatusKetidakhadiran(santri.nis, 'Alpa')} className="w-4 h-4 text-rose-600 rounded cursor-pointer" /></td>
                  <td className="py-4 px-6 text-center"><input type="checkbox" disabled={!isOtoritasPenuh} checked={santri.absen === 'Izin'} onChange={() => setStatusKetidakhadiran(santri.nis, 'Izin')} className="w-4 h-4 text-amber-500 rounded cursor-pointer" /></td>
                  <td className="py-4 px-6 text-center"><input type="checkbox" disabled={!isOtoritasPenuh} checked={santri.absen === 'Sakit'} onChange={() => setStatusKetidakhadiran(santri.nis, 'Sakit')} className="w-4 h-4 text-blue-500 rounded cursor-pointer" /></td>
                  <td className="py-4 px-6 text-center"><span className={`px-2.5 py-0.5 rounded-full font-bold text-xs border ${santri.absen === 'Hadir' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : santri.absen === 'Belum Absen' ? 'bg-slate-50 text-slate-400 border-slate-200' : santri.absen === 'Izin' ? 'bg-amber-50 text-amber-700 border-amber-100' : santri.absen === 'Sakit' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>{santri.absen === 'Hadir' ? '🟢' : santri.absen === 'Belum Absen' ? '⚪' : '🔴'} {santri.absen}</span></td>
                  <td className="py-4 px-6 text-center"><button type="button" onClick={() => { setSelectedSantri(santri); setHalamanDetail(true); }} className="text-xs bg-slate-50 text-slate-600 hover:text-emerald-600 border border-slate-200 px-2 py-1 rounded-md font-semibold cursor-pointer">⭐ {isOtoritasPenuh ? (santri.nilai || '-') : 'Lihat'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
