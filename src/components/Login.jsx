import React, { useState } from 'react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  // State baru untuk mengontrol visibilitas password
  const [showPassword, setShowPassword] = useState(false);

  // Simulasi Akun Database Berdasarkan Role dari Flowchart Anda
  const akunDatabase = [
    { user: 'pimpinan', pass: 'pimpinan123', role: 'Pimpinan', nama: 'Ustadz Aqsha' },
    { user: 'bendahara', pass: 'bendahara123', role: 'Bendahara', nama: 'Ustazah Siti' },
    { user: 'walikelas', pass: 'walikelas123', role: 'Wali Kelas', nama: 'Ustadz Ahmad' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // 1. VALIDASI DATABASE SIMULASI
    const userValid = akunDatabase.find(
      (akun) => akun.user === username && akun.pass === password
    );

    if (userValid) {
      // 2. JIKA BENAR -> OPER DATA USER & ROLE KE APP.JSX
      onLoginSuccess(userValid);
    } else {
      // 3. JIKA SALAH -> MUNCULKAN ALERT/PESAN SALAH
      setErrorMsg('❌ Username atau password salah! Silakan coba lagi.');
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-slate-100 p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 w-full max-w-md">
        
        {/* Header Form */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl text-3xl flex items-center justify-center mx-auto shadow-inner text-emerald-600 mb-3">🕌</div>
          <h2 className="text-2xl font-bold text-slate-900">Sistem Informasi Pesantren</h2>
          <p className="text-sm text-slate-400 mt-1">Silakan masuk menggunakan akun Anda</p>
        </div>

        {/* Alert Pesan Eror */}
        {errorMsg && (
          <div className="mb-4 p-3.5 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold rounded-xl animate-shake">
            {errorMsg}
          </div>
        )}

        {/* Form Login */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="pimpinan / bendahara / walikelas" 
              className="w-full px-4 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-1.5">Password</label>
            <div className="relative">
              <input 
                // Mengubah tipe input secara dinamis berdasarkan state showPassword
                type={showPassword ? 'text' : 'password'} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full pl-4 pr-12 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm"
              />
              
              {/* Tombol Tanda Mata */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none text-sm transition-colors cursor-pointer select-none p-1 rounded-md hover:bg-slate-100"
              >
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-emerald-600/10 transition-all cursor-pointer mt-2"
          >
            Masuk Aplikasi
          </button>
        </form>

        {/* Petunjuk Akun untuk Pengetesan */}
        <div className="mt-8 pt-4 border-t border-slate-100 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-500 block mb-1">💡 Akun Demo Tes (User & Pass sama):</strong>
          • Pimpinan: <span className="font-mono text-slate-600 bg-slate-50 px-1 rounded">pimpinan</span> / <span className="font-mono text-slate-600 bg-slate-50 px-1 rounded">pimpinan123</span><br/>
          • Bendahara: <span className="font-mono text-slate-600 bg-slate-50 px-1 rounded">bendahara</span> / <span className="font-mono text-slate-600 bg-slate-50 px-1 rounded">bendahara123</span><br/>
          • Wali Kelas: <span className="font-mono text-slate-600 bg-slate-50 px-1 rounded">walikelas</span> / <span className="font-mono text-slate-600 bg-slate-50 px-1 rounded">walikelas123</span>
        </div>

      </div>
    </div>
  );
}
