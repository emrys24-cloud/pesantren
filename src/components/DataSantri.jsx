import React, { useState } from 'react';

export default function DataSantri({ data, setData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const [inputNis, setInputNis] = useState('');
  const [inputNama, setInputNama] = useState('');
  const [inputJenjang, setInputJenjang] = useState('Sanawiyah');
  const [inputKelas, setInputKelas] = useState('1');
  const [inputSpp, setInputSpp] = useState('Reguler');

  const handleSimpan = (e) => {
    e.preventDefault();
    if (!inputNis || !inputNama) {
      alert('Mohon isi NIS dan Nama Lengkap!');
      return;
    }

    let sppAmount = 550000;
    if (inputSpp === 'Gratis') sppAmount = 0;
    else if (inputSpp === 'Potongan') sppAmount = 250000;

    const santriBaru = {
      id: Date.now(),
      nis: inputNis,
      nama: inputNama,
      jenjang: inputJenjang,
      kelas: inputKelas,
      kelasFull: `${inputJenjang} - ${inputKelas}`,
      sppAmount,
      sppStatus: inputSpp,
      statusPembayaran: 'Belum Lunas',
      absensi: { jam1: 'Hadir', jam2: 'Hadir', jam3: 'Hadir', jam4: 'Hadir' },
      sakit: false,
      izin: false,
    };

    setData([santriBaru, ...data]);
    setInputNis('');
    setInputNama('');
    setIsOpen(false);
  };

  const filteredData = data.filter(s => 
    s.nama.toLowerCase().includes(search.toLowerCase()) || 
    s.nis.includes(search)
  );

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-80">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 w-32">NIS</th>
                <th className="py-4 px-6">Nama Lengkap</th>
                <th className="py-4 px-6 w-48">Kelas / Jenjang</th>
                <th className="py-4 px-6">Skema SPP</th>
                <th className="py-4 px-6 w-32 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {filteredData.slice(0, 30).map((santri) => (
                <tr key={santri.id} className="hover:bg-slate-50/60 transition-all">
                  <td className="py-4 px-6 font-semibold text-slate-900">{santri.nis}</td>
                  <td className="py-4 px-6 font-medium text-slate-900">{santri.nama}</td>
                  <td className="py-4 px-6 text-slate-500">{santri.kelasFull}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-xs border inline-flex items-center gap-1 ${
                      santri.sppStatus === 'Gratis' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                      santri.sppStatus === 'Potongan' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                      'bg-slate-50 text-slate-700 border-slate-150'
                    }`}>
                      {santri.sppStatus} (Rp {santri.sppAmount.toLocaleString('id-ID')})
                    </span>
                  </td>
                  <td className="py-4 px-6 flex justify-center gap-2">
                    <button className="p-2 bg-slate-50 hover:bg-amber-50 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-200/60 transition-colors">✏️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden transform transition-all">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-base font-bold text-slate-900">Tambah Santri Baru</h2>
                <p className="text-xs text-slate-400 mt-0.5">Tentukan nominal SPP (Gratis, Potongan, Reguler) di sini.</p>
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
                  placeholder="Contoh: 2024101" 
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 shadow-sm"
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
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Jenjang</label>
                  <select 
                    value={inputJenjang}
                    onChange={(e) => setInputJenjang(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl shadow-sm cursor-pointer"
                  >
                    <option value="Sanawiyah">Sanawiyah</option>
                    <option value="Aliyah">Aliyah</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Kelas</label>
                  <select 
                    value={inputKelas}
                    onChange={(e) => setInputKelas(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl shadow-sm cursor-pointer"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Skema SPP</label>
                <select 
                  value={inputSpp}
                  onChange={(e) => setInputSpp(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl shadow-sm cursor-pointer"
                >
                  <option value="Gratis">Gratis (Rp 0)</option>
                  <option value="Potongan">Potongan (Rp 250.000)</option>
                  <option value="Reguler">Reguler (Rp 550.000)</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl text-sm font-semibold bg-emerald-600 text-white shadow-sm">Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
