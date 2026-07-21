// src/data/dummyData.js

const jenjangs = ['Sanawiyah', 'Aliyah'];
const kelases = ['1', '2', '3'];
const roles = ['Pimpinan', 'Bendahara', 'Wali Kelas', 'Guru Pengajar', 'Qismu Sehat', 'Qismu Keamanan'];

// Generate 100 santri
export const santriData = Array.from({ length: 100 }, (_, i) => {
  const id = i + 1;
  const jenjang = jenjangs[Math.floor(Math.random() * jenjangs.length)];
  const kelas = kelases[Math.floor(Math.random() * kelases.length)];
  
  // Penentuan SPP sesuai permintaan: 20 gratis, 30 250rb, 50 550rb
  let sppAmount = 550000;
  let sppStatus = 'Reguler';
  if (i < 20) {
    sppAmount = 0;
    sppStatus = 'Gratis';
  } else if (i < 50) {
    sppAmount = 250000;
    sppStatus = 'Potongan';
  }

  return {
    id,
    nis: `2024${String(id).padStart(3, '0')}`,
    nama: `Santri ${id}`,
    jenjang,
    kelas,
    kelasFull: `${jenjang} - ${kelas}`,
    sppAmount,
    sppStatus,
    statusPembayaran: Math.random() > 0.3 ? 'Lunas' : 'Belum Lunas',
    absensi: {
      jam1: 'Hadir',
      jam2: 'Hadir',
      jam3: 'Hadir',
      jam4: 'Hadir',
    },
    sakit: false,
    izin: false,
    izinUntil: null,
  };
});

// Akun Database untuk Login
export const users = [
  { user: 'pimpinan', pass: 'pimpinan123', role: 'Pimpinan', nama: 'Ustadz Aqsha' },
  { user: 'bendahara', pass: 'bendahara123', role: 'Bendahara', nama: 'Ustazah Siti' },
  // 20 Wali Kelas yang juga Guru Pengajar
  ...Array.from({ length: 20 }, (_, i) => ({
    user: `guru${i + 1}`,
    pass: `guru123`,
    role: 'Wali Kelas', // Sesuai permintaan, mereka wali kelas & pengajar
    nama: `Ustadz Guru ${i + 1}`,
    kelasAmpuan: `${jenjangs[i % 2]} - ${kelases[Math.floor(i / 2) % 3]}`,
    jadwalMengajar: [
      { jam: 1, kelas: 'Sanawiyah - 1' },
      { jam: 2, kelas: 'Aliyah - 2' },
    ]
  })),
  { user: 'sehat', pass: 'sehat123', role: 'Qismu Sehat', nama: 'Petugas Kesehatan' },
  { user: 'keamanan', pass: 'keamanan123', role: 'Qismu Keamanan', nama: 'Petugas Keamanan' },
];
