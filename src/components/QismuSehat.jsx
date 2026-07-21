import React from 'react';

export default function QismuSehat({ data, updateSantri }) {
  const santriSakit = data.filter(s => s.sakit);

  const toggleSakit = (id) => {
    const santri = data.find(s => s.id === id);
    updateSantri({ ...santri, sakit: !santri.sakit });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Kamar Sehat (Kesehatan)</h2>
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">Input Santri Sakit (NIS/Nama)</label>
        <div className="flex gap-2">
          <input type="text" className="flex-1 px-4 py-2 border rounded-xl" placeholder="Cari santri..." />
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl">Tambah</button>
        </div>
      </div>
      
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
          <tr>
            <th className="p-4">Nama</th>
            <th className="p-4">Kelas</th>
            <th className="p-4">Status</th>
            <th className="p-4">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {santriSakit.map(s => (
            <tr key={s.id} className="border-b border-slate-50">
              <td className="p-4 font-medium">{s.nama}</td>
              <td className="p-4 text-slate-500">{s.kelasFull}</td>
              <td className="p-4"><span className="bg-rose-100 text-rose-600 px-2 py-1 rounded-md text-[11px] font-bold">DIRAWAT</span></td>
              <td className="p-4">
                <button onClick={() => toggleSakit(s.id)} className="text-emerald-600 hover:underline">Sembuh</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
