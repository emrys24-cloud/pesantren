import React, { useState } from 'react';
import DetailSantri from './DetailSantri';

export default function DataKelas({ data, userRole, userName, updateSantri }) {
  const [halamanDetail, setHalamanDetail] = useState(false);
  const [selectedSantri, setSelectedSantri] = useState(null);

  const toggleAbsensi = (id, status) => {
    const santri = data.find(s => s.id === id);
    if (!santri) return;
    const currentAbsen = santri.absensi.jam1 === status ? 'Hadir' : status;
    updateSantri({
      ...santri,
      absensi: {
        ...santri.absensi,
        jam1: currentAbsen
      }
    });
  };

  if (halamanDetail && selectedSantri) {
    return <DetailSantri santri={selectedSantri} isOtoritasPenuh={true} onKembali={() => setHalamanDetail(false)} />;
  }

  return (
    <div className="w-full space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Halaman Wali Kelas: {userName}</h2>
        <p className="text-sm text-slate-500 mt-1">Kelola absensi santri asuhan serta input nilai raport & evaluasi SPP.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 w-28">NIS</th>
                <th className="py-4 px-6">Nama Lengkap</th>
                <th className="py-4 px-6">Sakit / Izin</th>
                <th className="py-4 px-4 text-center">Absen Jam 1</th>
                <th className="py-4 px-6 text-center">Rapor / SPP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {data.slice(0, 20).map((santri) => (
                <tr key={santri.id} className="hover:bg-slate-50/60 transition-all">
                  <td className="py-4 px-6 font-semibold text-slate-900">{santri.nis}</td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => { setSelectedSantri(santri); setHalamanDetail(true); }}
                      className="text-slate-900 font-medium hover:text-emerald-600 hover:underline"
                    >
                      {santri.nama}
                    </button>
                  </td>
                  <td className="py-4 px-6">
                    {santri.sakit ? (
                      <span className="text-xs bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md font-bold">🤒 KAMAR SEHAT</span>
                    ) : santri.izin ? (
                      <span className="text-xs bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md font-bold">🚗 IZIN KELUAR</span>
                    ) : (
                      <span className="text-xs text-slate-400">Normal</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => toggleAbsensi(santri.id, 'Alpa')}
                        className={`px-3 py-1 text-xs rounded-lg font-bold ${santri.absensi.jam1 === 'Alpa' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                      >
                        Alpa
                      </button>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button
                      onClick={() => { setSelectedSantri(santri); setHalamanDetail(true); }}
                      className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-all"
                    >
                      📝 Rapor & SPP
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
