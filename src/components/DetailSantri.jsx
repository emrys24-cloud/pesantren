import React, { useState } from 'react';
import SppSantri from './SppSantri';

export default function DetailSantri({ santri, onKembali, isOtoritasPenuh }) {
  const [bulanTerpilih, setBulanTerpilih] = useState('Juli');
  
  const profilLengkap = {
    ttl: 'Jakarta, 12 April 2010', 
    ayah: 'H. Ahmad Syarifuddin', 
    hp: '0812-3456-7890', 
    alamat: 'Jl. Pesantren No. 45, Bandung',
    asrama: 'Kamar Al-Khawarizmi (Gedung B)'
  };

  const dbPresensi = {
    Juli: { hadir: 94, izin: 4, sakit: 2, alpa: 0 }, Agustus: { hadir: 88, izin: 6, sakit: 4, alpa: 2 },
    September: { hadir: 96, izin: 2, sakit: 2, alpa: 0 }, Oktober: { hadir: 90, izin: 4, sakit: 4, alpa: 2 },
    November: { hadir: 92, izin: 4, sakit: 2, alpa: 2 }, Desember: { hadir: 98, izin: 0, sakit: 2, alpa: 0 },
    SemesterGanjil: { hadir: 93, izin: 3, sakit: 3, alpa: 1 }
  };

  const dataBulan = dbPresensi[bulanTerpilih];
  const dataSemester = dbPresensi['SemesterGanjil'];

  const [nilaiMapel, setNilaiMapel] = useState({
    'Al-Qur\'an Hadits': santri.nilai || 85, 'Fiqih': 80, 'Aqidah Akhlak': 88, 'Bahasa Arab': 78, 'Tahfidz Qur\'an': 90
  });

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 p-6 animate-fadeIn">
      {/* HEADER ATAS */}
      <div className="flex justify-between items-center border-b pb-4 mb-6">
        <button onClick={onKembali} className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-xl cursor-pointer">⬅ Kembali</button>
        <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold">Rapor & Data Rekap Santri</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COLOM KIRI: PROFIL LINGKARAN BESAR & BIODATA LENGKAP */}
        <div className="lg:col-span-1 space-y-5">
          {/* 👤 KEMBALI HADIR: PROFIL LINGKARAN BESAR MEWAH */}
          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 text-center">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center text-3xl mx-auto mb-3 shadow-inner select-none">👤</div>
            <h3 className="text-base font-bold text-slate-900">{santri.nama}</h3>
            <p className="text-xs text-slate-400 mt-0.5">NIS: {santri.nis} | {santri.kelas}</p>
            <span className="mt-3 inline-block bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider">🟢 Santri Aktif</span>
          </div>

          {/* Biodata Teks */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 text-xs text-left">
            <h4 className="font-bold text-slate-400 uppercase tracking-wider border-b pb-2">📋 Biodata Lengkap</h4>
            <div><span className="text-slate-400 block mb-0.5">Tempat Tanggal Lahir:</span><strong className="text-slate-700">{profilLengkap.ttl}</strong></div>
            <div><span className="text-slate-400 block mb-0.5">Orang Tua / Wali:</span><strong className="text-slate-700">{profilLengkap.ayah}</strong></div>
            <div><span className="text-slate-400 block mb-0.5">No. HP Wali:</span><strong className="text-slate-700">{profilLengkap.hp}</strong></div>
            <div><span className="text-slate-400 block mb-0.5">Kamar Asrama:</span><strong className="text-slate-600 block leading-relaxed">{profilLengkap.asrama}</strong></div>
            <div><span className="text-slate-400 block mb-0.5">Alamat Asal:</span><strong className="text-slate-600 block leading-relaxed">{profilLengkap.alamat}</strong></div>
          </div>

          {/* 💳 Memanggil Riwayat SPP 3 Warna dari Komponen SppSantri */}
          <SppSantri nis={santri.nis} />
        </div>

        {/* COLOM KANAN: CHART ABSENSI KEMBAR BULANAN & TRANSKRIP NILAI */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 📊 KEMBALI HADIR: GRAFIK PERSENTASE KEMBAR (BULANAN + SEMESTER) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b pb-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">📈 Grafik Persentase Kehadiran</h4>
              <select value={bulanTerpilih} onChange={(e) => setBulanTerpilih(e.target.value)} className="px-2 py-0.5 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-md focus:outline-none cursor-pointer">
                <option value="Juli">Juli</option><option value="Agustus">Agustus</option><option value="September">September</option><option value="Oktober">Oktober</option><option value="November">November</option><option value="Desember">Desember</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Grafik Dinamis Pilihan Bulan */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md block w-fit">Bulan {bulanTerpilih}</span>
                <div className="flex justify-between text-[11px] text-slate-500 font-medium"><span>Hadir</span><strong>{dataBulan.hadir}%</strong></div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full rounded-full transition-all duration-300" style={{ width: `${dataBulan.hadir}%` }}></div></div>
                <div className="grid grid-cols-3 gap-1 text-[10px] text-slate-400 font-bold pt-1">
                  <div>🟡 I: {dataBulan.izin}%</div><div>🔵 S: {dataBulan.sakit}%</div><div>🔴 A: {dataBulan.alpa}%</div>
                </div>
              </div>

              {/* Grafik Komulatif Semester */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md block w-fit">Total Semester Ganjil</span>
                <div className="flex justify-between text-[11px] text-slate-500 font-medium"><span>Hadir Akumulasi</span><strong>{dataSemester.hadir}%</strong></div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden"><div className="bg-slate-500 h-full rounded-full transition-all duration-300" style={{ width: `${dataSemester.hadir}%` }}></div></div>
                <div className="grid grid-cols-3 gap-1 text-[10px] text-slate-400 font-bold pt-1">
                  <div>🟡 I: {dataSemester.izin}%</div><div>🔵 S: {dataSemester.sakit}%</div><div>🔴 A: {dataSemester.alpa}%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Transkrip Nilai Akademik */}
          <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white h-fit shadow-sm">
            <div className="bg-slate-50 p-4 border-b"><h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">✍ Transkrip Nilai Akademik</h4></div>
            <div className="p-6 space-y-3">
              {Object.keys(nilaiMapel).map((mapel) => (
                <div key={mapel} className="flex justify-between items-center py-1.5 border-b border-slate-50 gap-4">
                  <span className="text-xs font-medium text-slate-700">{mapel}</span>
                  <input type="number" min="0" max="100" disabled={!isOtoritasPenuh} value={nilaiMapel[mapel]} onChange={(e) => setNilaiMapel({ ...nilaiMapel, [mapel]: Number(e.target.value) })} className="w-20 px-2 py-1 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl text-center disabled:bg-slate-100" />
                </div>
              ))}
              {isOtoritasPenuh && (
                <div className="flex justify-end pt-2"><button onClick={() => { alert('✓ Nilai berhasil disimpan!'); onKembali(); }} className="px-5 py-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm">💾 Simpan Nilai</button></div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
