import HeroImage from "/assets/hero-img.webp";
import gwImage from "/assets/gw-img.webp";

const Image = {
  HeroImage,
  gwImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/py.png";
import Tools13 from "/assets/tools/php.png";
import Tools14 from "/assets/tools/lar.png";
import Tools15 from "/assets/tools/mysql.png";
import Tools16 from "/assets/tools/dart.svg";
import Tools17 from "/assets/tools/flutter.svg";
import Tools18 from "/assets/tools/csharp.svg";
import Tools19 from "/assets/tools/supabase.svg";
import Tools20 from "/assets/tools/firebase.svg";
import Tools21 from "/assets/tools/unity.svg";
import Tools22 from "/assets/tools/blender.svg";

export const listTools = [
  { id: 1, gambar: Tools2, nama: "React", ket: "Frontend" },
  { id: 2, gambar: Tools3, nama: "Next.js", ket: "Framework" },
  { id: 3, gambar: Tools4, nama: "Tailwind CSS", ket: "Styling" },
  { id: 4, gambar: Tools5, nama: "Bootstrap", ket: "Styling" },
  { id: 5, gambar: Tools6, nama: "JavaScript", ket: "Language" },
  { id: 6, gambar: Tools7, nama: "Node.js", ket: "Runtime" },
  { id: 7, gambar: Tools13, nama: "PHP", ket: "Backend" },
  { id: 8, gambar: Tools14, nama: "Laravel", ket: "Framework" },
  { id: 9, gambar: Tools15, nama: "MySQL", ket: "Database" },
  { id: 19, gambar: Tools19, nama: "Supabase", ket: "Backend & DB" },
  { id: 20, gambar: Tools20, nama: "Firebase", ket: "Cloud & Auth" },
  { id: 10, gambar: Tools12, nama: "Python", ket: "Language" },
  { id: 16, gambar: Tools16, nama: "Dart", ket: "Language" },
  { id: 17, gambar: Tools17, nama: "Flutter", ket: "Mobile Framework" },
  { id: 18, gambar: Tools18, nama: "C#", ket: "Language" },
  { id: 21, gambar: Tools21, nama: "Unity", ket: "Game Engine" },
  { id: 22, gambar: Tools22, nama: "Blender", ket: "3D Modeling" },
  { id: 11, gambar: Tools11, nama: "Figma", ket: "UI Design" },
  { id: 12, gambar: Tools9, nama: "Illustrator", ket: "Design" },
  { id: 13, gambar: Tools10, nama: "Canva", ket: "Design" },
  { id: 14, gambar: Tools8, nama: "GitHub", ket: "Version Control" },
  { id: 15, gambar: Tools1, nama: "VS Code", ket: "Editor" },
];

import Proyek1 from "/assets/proyek/servis.webp";
import Proyek2 from "/assets/proyek/py.webp";
import Proyek3 from "/assets/proyek/ke.webp";
import Proyek4 from "/assets/proyek/kal.webp";
import Proyek5 from "/assets/proyek/bansos.webp";
import Proyek6 from "/assets/proyek/buku.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website Service Elektronik",
    desk: "Platform pencatatan dan pengelolaan jasa servis perangkat elektronik seperti HP, laptop, printer, TV, kulkas, dan mesin cuci.",
    tools: ["HTML", "CSS", "PHP", "MySQL"],
    link: "http://servis-hp-babel.rf.gd/?i=1",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Sistem Monitoring Bantuan Sosial",
    desk: "Aplikasi pendataan penerima bansos desa (PKH, BLT, BPNT), status penyaluran, laporan per periode, serta cek status mandiri oleh warga.",
    tools: ["Tailwind CSS", "JavaScript", "Laravel"],
    link: "https://bansos.nlabs.id",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Platform Kesehatan Digital",
    desk: "Website layanan kesehatan untuk pencarian dokter, konsultasi online, informasi medis, dan direktori fasilitas kesehatan terdekat.",
    tools: ["React", "Vite", "Tailwind CSS", "Laravel"],
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Kalkulator Relasi & Fungsi Diskrit",
    desk: "Aplikasi web untuk memvisualisasikan dan menganalisis persamaan fungsi matematika secara interaktif melalui grafik otomatis.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: "https://relas-fungsi-xaz.vercel.app/grafik.html",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Password Security Checker",
    desk: "Aplikasi desktop berbasis Python untuk membuat password acak, mengecek kekuatan & kerentanan password, serta ekspor data ke Excel.",
    tools: ["Python"],
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Buku Kalkulus Interaktif",
    desk: "Website pembelajaran kalkulus untuk membantu memahami dan menyelesaikan materi fungsi turunan serta integral.",
    tools: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
];

export const listArtikel = [
  {
    id: 1,
    kategori: "Performa",
    judul: "Kenapa Kecepatan Website Lebih Penting dari Animasi yang Ramai",
    ringkasan:
      "Pengalaman pertama pengunjung ditentukan dalam dua detik awal. Aset ringan dan struktur kode rapi jauh lebih terasa dampaknya.",
    waktuBaca: "3 menit baca",
    isi: `Sering kali kita tergoda menambahkan banyak efek visual, preloader buatan, atau animasi berat agar website terlihat mewah. Padahal di sisi pengguna, terutama yang mengakses lewat jaringan seluler, hal pertama yang mereka rasakan adalah seberapa cepat halaman bisa dibaca.

Website yang ringan bukan berarti membosankan. Dengan kompresi gambar ke format WebP, pemilihan font yang tidak berlebihan, serta membuang library yang tidak benar-benar dipakai, tampilan tetap bisa terasa modern sekaligus responsif.

Di setiap proyek yang saya kerjakan, performa selalu jadi standar dasar sejak awal, bukan sesuatu yang baru dipikirkan ketika website sudah selesai dibangun.`,
  },
  {
    id: 2,
    kategori: "Desain UI",
    judul: "Menjaga Antarmuka Tetap Tenang dan Mudah Dipindai",
    ringkasan:
      "Terlalu banyak warna dan dekorasi justru membuat informasi utama tenggelam. Hierarki tipografi yang jelas selalu menang.",
    waktuBaca: "4 menit baca",
    isi: `Kesalahan paling umum saat mendesain website adalah mencoba menonjolkan semua elemen secara bersamaan. Ketika setiap tombol menyala, setiap kartu punya warna berbeda, dan ruang kosong dipenuhi dekorasi, mata pengunjung kehilangan arah.

Antarmuka yang baik bekerja seperti penunjuk jalan: ada kontras yang jelas antara judul, isi, dan aksi utama. Cukup gunakan satu warna aksen yang konsisten dan biarkan spasi membantu mengelompokkan informasi.

Hasilnya bukan hanya enak dilihat, tapi juga membuat pengguna langsung paham apa yang harus mereka lakukan tanpa perlu berpikir dua kali.`,
  },
  {
    id: 3,
    kategori: "Backend",
    judul: "Merancang Struktur Database yang Enak Dikembangkan Jangka Panjang",
    ringkasan:
      "Catatan singkat tentang kebiasaan kecil saat menyusun tabel MySQL agar aplikasi tidak berantakan ketika fitur mulai bertambah.",
    waktuBaca: "4 menit baca",
    isi: `Banyak proyek web berjalan mulus di minggu pertama, lalu mulai terasa berat saat klien meminta laporan tambahan atau perubahan alur data. Akar masalahnya hampir selalu sama: struktur tabel yang dibuat terburu-buru di awal.

Membiasakan penamaan kolom yang konsisten, memisahkan entitas dengan relasi yang jelas, dan menambahkan index pada kolom yang sering dicari adalah langkah sederhana yang menghemat banyak waktu di kemudian hari.

Kode frontend bisa diubah tampilannya kapan saja, tetapi fondasi database yang rapi adalah hal yang menjaga seluruh sistem tetap stabil.`,
  },
  {
    id: 4,
    kategori: "Catatan",
    judul: "Dari Masalah Nyata di Lapangan ke Aplikasi Web Sederhana",
    ringkasan:
      "Pelajaran saat membangun sistem pendataan bansos dan layanan servis: fitur terbaik adalah fitur yang benar-benar dipakai.",
    waktuBaca: "3 menit baca",
    isi: `Saat membangun aplikasi untuk kebutuhan nyata seperti pendataan bantuan sosial atau pencatatan servis elektronik, tantangannya jarang soal teknologi paling baru, melainkan bagaimana alur di layar sesuai dengan kebiasaan orang yang menggunakannya setiap hari.

Alih-alih menumpuk banyak menu yang rumit, fokus utama saya adalah memangkas langkah input, memperjelas status data, dan memastikan tampilan tetap nyaman dibuka dari HP maupun layar komputer.

Aplikasi yang sukses adalah aplikasi yang membuat pekerjaan penggunanya terasa lebih ringan, bukan menambah beban baru.`,
  },
];
