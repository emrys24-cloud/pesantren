import React from 'react';

export default function QismuKeamanan({ data, updateSantri }) {
  const santriIzin = data.filter(s => s.izin);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Perizinan (Keamanan)</h2>
      
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input type="text" className="px-4 py-2 border rounded-xl" placeholder="Nama/NIS..." />
        <input type="number" className="px-4 py-2 border rounded-xl" placeholder="Lama Izin (Hari)" />
        <button className="bg-amber-600 text-white px-4 py-2 rounded-xl font-bold">Input Izin Keluar</button>
      </div>

      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
          <tr>
            <th className="p-4">Nama</th>
            <th className="p-4">Tgl Kembali</th>
            <th className="p-4">Status</th>
            <th className="p-4">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {santriIzin.length === 0 ? (
            <tr><td colSpan="4" className="p-8 text-center text-slate-400 italic">Belum ada data santri izin keluar</td></tr>
          ) : (
            santriIzin.map(s => (
              <tr key={s.id} className="border-b border-slate-50">
                <td className="p-4 font-medium">{s.nama}</td>
                <td className="p-4">3 Hari Lagi</td>
                <td className="p-4"><span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-md text-[11px] font-bold tracking-tight">IZIN KELUAR</span></td>
                <td className="p-4"><button className="text-emerald-600 font-bold">Kembali</button></td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
