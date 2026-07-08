import React, { useState } from 'react';

export default function DataKeuangan() {
  const [dataSpp, setDataSpp] = useState([
    { nis: '202501001', nama: 'Muhammad Al-Fatih', bulan: 'Juli 2026', nominal: 350000, status: 'Lunas' },
    { nis: '202501002', nama: 'Zaid bin Tsabit', bulan: 'Juli 2026', nominal: 350000, status: 'Belum Bayar' }
  ]);

  const [modalBuka, setModalBuka] = useState(false);
  const [terpilih, setTerpilih] = useState(null);

  const konfirmasiBayar = (nis) => {
    setDataSpp(dataSpp.map(item => 
      item.nis === nis ? { ...item, status: 'Lunas' } : item
    ));
    setModalBuka(false);
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Dana Masuk</span>
            <div className="text-2xl font-bold text-emerald-600 mt-1">Rp 350.000</div>
          </div>
          <div className="text-xl bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center">📈</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Tunggakan SPP</span>
            <div className="text-2xl font-bold text-rose-600 mt-1">Rp 350.000</div>
          </div>
          <div className="text-xl bg-rose-50 text-rose-600 w-12 h-12 rounded-xl flex items-center justify-center">📉</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-base font-bold text-slate-900">Loket Pembayaran SPP Bulanan</h2>
          <p className="text-xs text-slate-400 mt-0.5">Otoritas Input & Update Data Transaksi Bendahara Pesantren.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6">NIS</th>
                <th className="py-4 px-6">Nama Santri</th>
                <th className="py-4 px-6">Periode</th>
                <th className="py-4 px-6">Nominal</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Aksi Bendahara</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {dataSpp.map((item) => (
                <tr key={item.nis} className="hover:bg-slate-50/60 transition-all">
                  <td className="py-4 px-6 font-semibold text-slate-900">{item.nis}</td>
                  <td className="py-4 px-6 font-medium text-slate-900">{item.nama}</td>
                  <td className="py-4 px-6 text-slate-500">{item.bulan}</td>
                  <td className="py-4 px-6 font-bold text-slate-700">Rp 350.000</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-xs border inline-flex items-center gap-1 ${
                      item.status === 'Lunas' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
                    }`}>
                      {item.status === 'Lunas' ? '🟢 Lunas' : '🔴 Belum Bayar'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    {item.status === 'Belum Bayar' ? (
                      <button 
                        onClick={() => { setTerpilih(item); setModalBuka(true); }}
                        className="px-3 py-1.5 text-xs bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
                      >
                        🪙 Terima Bayar
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium">Selesai ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalBuka && terpilih && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl p-6 border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-1">Konfirmasi Pembayaran SPP</h3>
            <p className="text-xs text-slate-400 mb-4">Apakah Anda memvalidasi pembayaran dari <strong>{terpilih.nama}</strong>?</p>
            <div className="flex gap-2">
              <button onClick={() => setModalBuka(false)} className="flex-1 py-2 bg-slate-100 text-slate-500 font-semibold text-sm rounded-xl">Batal</button>
              <button onClick={() => konfirmasiBayar(terpilih.nis)} className="flex-1 py-2 bg-emerald-600 text-white font-semibold text-sm rounded-xl hover:bg-emerald-700">Ya, Konfirmasi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
