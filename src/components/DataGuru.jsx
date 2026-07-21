import React, { useState } from 'react';

export default function DataGuru({ user, santriData, updateSantri }) {
  const [selectedKelas, setSelectedKelas] = useState('Sanawiyah - 1');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const listSantri = santriData.filter(s => s.kelasFull === selectedKelas);

  // Pagination
  const totalPages = Math.ceil(listSantri.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = listSantri.slice(indexOfFirstItem, indexOfLastItem);

  const handleAbsenClick = (id, jam, status) => {
    const santri = santriData.find(s => s.id === id);
    if (!santri) return;
    
    // Toggle status jika diklik ulang
    const newStatus = santri.absensi[jam] === status ? 'Hadir' : status;
    updateSantri({
      ...santri,
      absensi: {
        ...santri.absensi,
        [jam]: newStatus
      }
    });
  };

  return (
    <div className="w-full space-y-6">
      {/* HEADER DAN PEMILIH KELAS JADWAL */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Presensi Mengajar: {user.nama}</h2>
          <p className="text-xs text-slate-400 mt-1">Silakan lakukan absensi kehadiran santri berdasarkan Jam Pelajaran.</p>
        </div>
        <select 
          value={selectedKelas} 
          onChange={(e) => { setSelectedKelas(e.target.value); setCurrentPage(1); }}
          className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none shadow-sm cursor-pointer font-medium"
        >
          <option value="Sanawiyah - 1">Sanawiyah - Kelas 1</option>
          <option value="Sanawiyah - 2">Sanawiyah - Kelas 2</option>
          <option value="Sanawiyah - 3">Sanawiyah - Kelas 3</option>
          <option value="Aliyah - 1">Aliyah - Kelas 1</option>
          <option value="Aliyah - 2">Aliyah - Kelas 2</option>
          <option value="Aliyah - 3">Aliyah - Kelas 3</option>
        </select>
      </div>

      {/* TABEL PRESENSI MENGAJAR */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                <th className="py-4 px-6 w-24">NIS</th>
                <th className="py-4 px-6">Nama Lengkap</th>
                <th className="py-4 px-4 text-center">Jam 1</th>
                <th className="py-4 px-4 text-center">Jam 2</th>
                <th className="py-4 px-4 text-center">Jam 3</th>
                <th className="py-4 px-4 text-center">Jam 4</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {currentItems.map((santri) => (
                <tr key={santri.id} className="hover:bg-slate-50/60 transition-all">
                  <td className="py-4 px-6 font-semibold text-slate-900">{santri.nis}</td>
                  <td className="py-4 px-6 font-medium text-slate-900">{santri.nama}</td>
                  
                  {/* Jam 1 */}
                  <td className="py-4 px-4 text-center">
                    {santri.sakit ? (
                      <span className="text-[10px] bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md font-bold italic">Sakit (Kmr)</span>
                    ) : santri.izin ? (
                      <span className="text-[10px] bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md font-bold italic">Izin Keluar</span>
                    ) : (
                      <div className="flex justify-center gap-1">
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam1', 'Alpa')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam1 === 'Alpa' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          A
                        </button>
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam1', 'Hadir')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam1 === 'Hadir' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          H
                        </button>
                      </div>
                    )}
                  </td>

                  {/* Jam 2 */}
                  <td className="py-4 px-4 text-center">
                    {santri.sakit ? (
                      <span className="text-[10px] bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md font-bold italic">Sakit (Kmr)</span>
                    ) : santri.izin ? (
                      <span className="text-[10px] bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md font-bold italic">Izin Keluar</span>
                    ) : (
                      <div className="flex justify-center gap-1">
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam2', 'Alpa')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam2 === 'Alpa' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          A
                        </button>
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam2', 'Hadir')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam2 === 'Hadir' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          H
                        </button>
                      </div>
                    )}
                  </td>

                  {/* Jam 3 */}
                  <td className="py-4 px-4 text-center">
                    {santri.sakit ? (
                      <span className="text-[10px] bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md font-bold italic">Sakit (Kmr)</span>
                    ) : santri.izin ? (
                      <span className="text-[10px] bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md font-bold italic">Izin Keluar</span>
                    ) : (
                      <div className="flex justify-center gap-1">
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam3', 'Alpa')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam3 === 'Alpa' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          A
                        </button>
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam3', 'Hadir')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam3 === 'Hadir' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          H
                        </button>
                      </div>
                    )}
                  </td>

                  {/* Jam 4 */}
                  <td className="py-4 px-4 text-center">
                    {santri.sakit ? (
                      <span className="text-[10px] bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md font-bold italic">Sakit (Kmr)</span>
                    ) : santri.izin ? (
                      <span className="text-[10px] bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md font-bold italic">Izin Keluar</span>
                    ) : (
                      <div className="flex justify-center gap-1">
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam4', 'Alpa')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam4 === 'Alpa' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          A
                        </button>
                        <button 
                          onClick={() => handleAbsenClick(santri.id, 'jam4', 'Hadir')}
                          className={`px-2 py-1 text-xs font-bold rounded-lg ${santri.absensi.jam4 === 'Hadir' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                        >
                          H
                        </button>
                      </div>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION CONTROL */}
        <div className="p-4 bg-slate-50 border-t border-slate-150 flex items-center justify-between text-xs text-slate-500">
          <span>Menampilkan {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, listSantri.length)} dari {listSantri.length} santri</span>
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
