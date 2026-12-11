export interface ProjectCaseStudy {
  id: string
  num: string
  category: string
  cardTitle: string
  modalTitle: string
  shortDesc: string
  cardBgClass: string
  headerColor: string
  tech: string[]
  problem: string
  solution: string
  highlights: string[]
  liveUrl: string
}

export interface ClientDeployment {
  name: string
  type: string
  note: string
  url: string
  featured?: boolean
  cursorLabel: string
  delay: number
}

export const featuredProjects: ProjectCaseStudy[] = [
  {
    id: 'asvielapor',
    num: '#01',
    category: 'FULL-STACK CIVIC TECH',
    cardTitle: 'ASVIELAPOR',
    modalTitle: 'ASVIELAPOR — PLATFORM PENGADUAN DIGITAL',
    shortDesc: 'Platform pelaporan pengaduan sekolah dan komunitas dengan 5 manajemen peran, autentikasi Sanctum, dan isolasi data Supabase PostgreSQL.',
    cardBgClass: 'bg-white',
    headerColor: '#ffffff',
    tech: ['Laravel', 'Vue 3', 'Sanctum API', 'PostgreSQL', 'Supabase RLS'],
    problem: 'Pelaporan aspirasi dan insiden di lingkungan sekolah maupun komunitas sering terhambat birokrasi manual, kurangnya pelacakan status tiket, serta risiko kebocoran identitas pelapor.',
    solution: 'Membangun aplikasi web terpisah (SPA Vue 3 + REST API Laravel) dengan sistem otorisasi 5 peran pengguna (Siswa, Guru, Admin, Petugas, Superadmin) dan keamanan baris data tingkat database.',
    highlights: [
      'Autentikasi berbasis token dengan Laravel Sanctum & role-based access control.',
      'Pelacakan status laporan real-time lengkap dengan bukti lampiran & riwayat tindak lanjut.',
      'Di-deploy secara produksi dan dapat diakses langsung melalui Vercel.'
    ],
    liveUrl: 'https://asvie-lapor-two.vercel.app'
  },
  {
    id: 'mutiarakesehatan',
    num: '#02',
    category: 'HEALTHCARE SAAS',
    cardTitle: 'MUTIARAKESEHATAN',
    modalTitle: 'MUTIARAKESEHATAN — CLINIC SYSTEM',
    shortDesc: 'Sistem informasi klinik terpadu dengan jadwal dokter dinamis, wizard reservasi pasien online, dan asisten jadwal otomatis.',
    cardBgClass: 'bg-cyan',
    headerColor: '#00f0ff',
    tech: ['Laravel', 'Livewire', 'Alpine.js', 'PostgreSQL', 'Tailwind CSS'],
    problem: 'Klinik mengalami antrean pendaftaran manual yang padat dan pasien kesulitan mengecek ketersediaan jadwal praktik dokter secara real-time.',
    solution: 'Mengembangkan portal klinik interaktif dengan wizard pendaftaran multi-langkah tanpa reload halaman menggunakan Livewire & Alpine.js serta asisten jadwal otomatis.',
    highlights: [
      'Alur booking pasien 3 langkah yang meminimalkan kesalahan input jadwal.',
      'Manajemen jadwal dokter dinamis dengan validasi bentrok slot otomatis.',
      'Antarmuka ringan dan responsif untuk akses cepat pasien melalui ponsel.'
    ],
    liveUrl: 'https://michizaru-studio.my.id'
  },
  {
    id: 'iotrfid',
    num: '#03',
    category: 'EMBEDDED & IOT',
    cardTitle: 'IOT RFID ATTENDANCE',
    modalTitle: 'IOT RFID AUTOMATED ATTENDANCE',
    shortDesc: 'Sistem presensi otomatis berbasis mikrokontroler ESP32 dan sensor RFID yang tersinkronisasi real-time dengan dashboard admin web.',
    cardBgClass: 'bg-pink',
    headerColor: '#ff6b9d',
    tech: ['ESP32', 'C++ / Arduino', 'RFID RC522', 'REST API', 'Web Dashboard'],
    problem: 'Pencatatan kehadiran manual memakan waktu jam efektif dan rentan terhadap manipulasi rekapitulasi bulanan.',
    solution: 'Merancang perangkat keras pembaca kartu RFID berbasis mikrokontroler ESP32 yang mengirim payload JSON terenkripsi langsung ke server web dashboard.',
    highlights: [
      'Latensi pemindaian kartu di bawah 500ms dengan indikator umpan balik LED & buzzer.',
      'Sinkronisasi otomatis data log kehadiran ke dashboard admin berbasis web.',
      'Mekanisme retry antrean lokal saat koneksi Wi-Fi terputus sementara.'
    ],
    liveUrl: 'https://michizaru-studio.my.id'
  },
  {
    id: 'ecommerce',
    num: '#04',
    category: 'HEADLESS COMMERCE',
    cardTitle: 'HEADLESS E-COMMERCE',
    modalTitle: 'HEADLESS E-COMMERCE ARCHITECTURE',
    shortDesc: 'Arsitektur e-commerce terpisah berkecepatan tinggi dengan API backend modular, manajemen inventaris, dan storefront SSR.',
    cardBgClass: 'bg-lime',
    headerColor: '#b8ff01',
    tech: ['Django REST Framework', 'Next.js', 'PostgreSQL', 'Tailwind CSS'],
    problem: 'Platform toko online monolitik tradisional sering lambat saat lonjakan trafik katalog dan sulit diintegrasikan dengan kanal aplikasi lain.',
    solution: 'Memisahkan lapisan backend API menggunakan Django REST Framework dan frontend storefront menggunakan Next.js untuk performa rendering cepat dan SEO optimal.',
    highlights: [
      'API modular untuk katalog produk, manajemen stok, keranjang, dan checkout.',
      'Optimasi SEO otomatis dan waktu muat halaman cepat berkat rendering Next.js.',
      'Struktur database relasional PostgreSQL yang siap diskalakan untuk multi-vendor.'
    ],
    liveUrl: 'https://github.com/JadesMichizaru'
  }
]

export const clientDeployments: ClientDeployment[] = [
  {
    name: 'BIROHMATIKA.COM ↗',
    type: 'STRATEGIC COLLABORATION',
    note: 'Kolaborasi pengembangan sistem web & arsitektur digital produksi.',
    url: 'https://birohmatika.com',
    featured: true,
    cursorLabel: 'PARTNER ↗',
    delay: 0
  },
  {
    name: 'TRIPLESO (3SO.CO.ID) ↗',
    type: 'CORPORATE',
    note: 'Portal profil perusahaan resmi dan katalog layanan bisnis terpadu.',
    url: 'https://3so.co.id',
    cursorLabel: 'LIVE SITE ↗',
    delay: 120
  },
  {
    name: 'HASTEK INDONESIA ↗',
    type: 'ENGINEERING',
    note: 'Website korporasi bidang rekayasa teknik, spesifikasi proyek, dan profil industri.',
    url: 'https://hastekindonesia.com',
    cursorLabel: 'LIVE SITE ↗',
    delay: 240
  },
  {
    name: 'IZZISTAY ↗',
    type: 'HOSPITALITY',
    note: 'Platform informasi properti penginapan dan reservasi akomodasi modern.',
    url: 'https://izzistay.com',
    cursorLabel: 'LIVE SITE ↗',
    delay: 120
  },
  {
    name: 'FASTMEDIKA CENTER ↗',
    type: 'MEDICAL',
    note: 'Portal layanan kesehatan klinik, informasi fasilitas medis, dan akses pasien.',
    url: 'https://fastmedikacenter.com',
    cursorLabel: 'LIVE SITE ↗',
    delay: 240
  },
  {
    name: 'TENTREM GROUP ↗',
    type: 'HOLDING',
    note: 'Situs induk grup usaha yang menampilkan portofolio unit bisnis dan profil grup.',
    url: 'https://tentremgroup.com',
    cursorLabel: 'LIVE SITE ↗',
    delay: 360
  },
  {
    name: 'PRINGASTULA ↗',
    type: 'WEB PLATFORM',
    note: 'Pengembangan antarmuka web responsif dan optimalisasi performa produksi.',
    url: 'https://pringastula.com',
    cursorLabel: 'LIVE SITE ↗',
    delay: 150
  }
]
