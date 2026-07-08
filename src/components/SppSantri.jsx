import React from 'react';

export default function SppSantri({ nis }) {
  // Aturan 3 Warna SPP pesanan Anda
  const riwayatSpp = nis === '202501001' 
    ? [
        { bulan: 'Mei 2026', status: 'Lunas', tgl: '12 Mei 2026' },
        { bulan: 'Juni 2026', status: 'Lunas', tgl: '19 Juni 2026' },
        { bulan: 'Juli 2026', status: 'Lunas', tgl: '03 Juli 2026' }
      ]
    : [
        { bulan: 'Mei 2026', status: 'Tunggakan', tgl: '-' },  // 🔴 MERAH
        { bulan: 'Juni 2026', status: 'Tunggakan', tgl: '-' }, // 🔴 MERAH
        { bulan: 'Juli 2026', status: 'Terlambat', tgl: '-' }  // 🟠 ORANYE
      ];

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b pb-2">💳 Riwayat SPP Bulanan</h4>
      <div className="space-y-2">
        {riwayatSpp.map((spp, i) => (
          <div key={i} className="p-2.5 bg-slate-50/50 border border-slate-100 rounded-xl flex items-center justify-between">
            <div className="text-left">
              <strong className="text-xs text-slate-700 block">{spp.bulan}</strong>
              <span className="text-[10px] text-slate-400">{spp.status === 'Lunas' ? `⏱ Tgl: ${spp.tgl}` : '❌ Belum Bayar'}</span>
            </div>
            <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase ${
              spp.status === 'Lunas' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
              spp.status === 'Terlambat' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}>
              {spp.status === 'Lunas' ? '🟢 Lunas' : spp.status === 'Terlambat' ? '🟠 Terlambat' : '🔴 Tunggakan'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
