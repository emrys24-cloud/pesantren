import React, { useState } from 'react';

export default function DataKeuangan({ data, userRole, updateSantri }) {
  const [filterSpp, setFilterSpp] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredData = data.filter(s => {
    if (filterSpp === 'Semua') return true;
    return s.sppStatus === filterSpp;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const toggleStatusPembayaran = (id, action) => {
    const s = data.find(item => item.id === id);
    if (!s) return;
    const updatedStatus = action === 'lunas' ? 'Lunas' : 'Belum Lunas';
    updateSantri({
      ...s,
      statusPembayaran: updatedStatus
    });
  };

  return (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Lunas</span>
          <div className="text-2xl font-bold text-emerald-600 mt-1">
            {data.filter(s => s.statusPembayaran === 'Lunas' || s.sppStatus === 'Gratis').length} Santri
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Belum Bayar</span>
          <div className="text-2xl font-bold text-rose-600 mt-1">
            {data.filter(s => s.statusPembayaran !== 'Lunas' && s.sppStatus !== 'Gratis').length} Santri
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Estimasi Dana Masuk</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">Rp 45.000.000</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Daftar Pembayaran SPP</h2>
            <p className="text-xs text-slate-400 mt-0.5">Filter berdasarkan kategori SPP Santri (Gratis otomatis lunas).</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
             <select 
               value={filterSpp}
               onChange={(e) => { setFilterSpp(e.target.value); setCurrentPage(1); }}
               className="text-xs border rounded-lg px-3 py-2 bg-white cursor-pointer focus:outline-none"
             >
                <option value="Semua">Semua Kategori</option>
                <option value="Gratis">Gratis (Rp 0)</option>
                <option value="Potongan">Potongan (Rp 250k)</option>
                <option value="Reguler">Reguler (Rp 550k)</option>
             </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6">NIS</th>
                <th className="py-4 px-6">Nama Santri</th>
                <th className="py-4 px-6">Kategori</th>
                <th className="py-4 px-6">Tagihan</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center">Aksi Bendahara</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {currentItems.map((item) => {
                const isGratis = item.sppStatus === 'Gratis';
                const currentStatus = isGratis ? 'Lunas' : item.statusPembayaran;
                const displayAmount = isGratis ? 0 : item.sppAmount;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-all">
                    <td className="py-4 px-6 font-mono text-xs">{item.nis}</td>
                    <td className="py-4 px-6 font-medium text-slate-900">{item.nama}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.sppStatus === 'Gratis' ? 'bg-indigo-50 text-indigo-600' :
                        item.sppStatus === 'Potongan' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {item.sppStatus}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-700">Rp {displayAmount.toLocaleString('id-ID')}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-xs border inline-flex items-center gap-1 ${
                        currentStatus === 'Lunas' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
                      }`}>
                        {currentStatus === 'Lunas' ? '🟢 Lunas' : '🔴 Belum Bayar'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      {isGratis ? (
                        <span className="text-xs text-slate-400 font-medium">Lunas Otomatis ✓</span>
                      ) : (
                        <div className="flex justify-center gap-1.5">
                          <button 
                            onClick={() => toggleStatusPembayaran(item.id, 'lunas')}
                            className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm transition-all ${
                              currentStatus === 'Lunas' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                            }`}
                            title="Terima Pembayaran / Set Lunas"
                          >
                            ✓
                          </button>
                          <button 
                            onClick={() => toggleStatusPembayaran(item.id, 'batal')}
                            className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm transition-all ${
                              currentStatus !== 'Lunas' ? 'bg-rose-600 text-white' : 'bg-rose-50 hover:bg-rose-100 text-rose-600'
                            }`}
                            title="Batalkan / Set Belum Bayar"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* PAGINATION CONTROL */}
        <div className="p-4 bg-slate-50 border-t border-slate-150 flex items-center justify-between text-xs text-slate-500">
          <span>Menampilkan {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, filteredData.length)} dari {filteredData.length} santri</span>
          <div className="flex gap-1">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="px-3 py-1.5 bg-white border rounded-lg hover:bg-slate-50 disabled:opacity-55 cursor-pointer"
            >
              Sebelumnya
            </button>
            <button 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="px-3 py-1.5 bg-white border rounded-lg hover:bg-slate-50 disabled:opacity-55 cursor-pointer"
            >
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
