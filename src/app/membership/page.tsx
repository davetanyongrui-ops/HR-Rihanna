import Link from "next/link";

export default function Membership() {
  return (
    <div className="relative">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                <span className="material-symbols-outlined">diamond</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">HR Rihanna</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/">Beranda</Link>
              <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/hub">Layanan GOR</Link>
              <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/menu">Menu Kafe</Link>
              <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1" href="/membership">Keanggotaan</Link>
              <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/booking">Booking</Link>
            </nav>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full hover:bg-primary/10 text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="p-2 rounded-full hover:bg-primary/10 text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="relative">
        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">Eksklusif Member</span>
            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-6 bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
              Investasi untuk Gaya Hidup Sehat
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Bergabunglah menjadi Member Abadi untuk pengalaman eksklusif, prioritas utama, dan penawaran terbaik di setiap kunjungan Anda ke HR Rihanna.
            </p>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white dark:bg-background-dark/50 shadow-xl shadow-primary/5">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary/5">
                  <th className="p-6 text-sm font-bold text-slate-900 dark:text-slate-100 border-b border-primary/10">Fitur Keanggotaan</th>
                  <th className="p-6 text-sm font-bold text-slate-500 dark:text-slate-400 border-b border-primary/10">Tamu Umum</th>
                  <th className="p-6 text-sm font-bold text-primary border-b border-primary/10 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">stars</span> Member Abadi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/5">
                <tr>
                  <td className="p-6 text-sm font-medium">Harga Sewa Fasilitas</td>
                  <td className="p-6 text-sm text-slate-500 italic">Harga Normal</td>
                  <td className="p-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">DISKON 20%</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-6 text-sm font-medium">Potongan Menu Kafe</td>
                  <td className="p-6 text-sm text-slate-500">-</td>
                  <td className="p-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">15% ALL MENU</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-6 text-sm font-medium">Prioritas Booking</td>
                  <td className="p-6 text-sm text-slate-500">Antrian Standar</td>
                  <td className="p-6">
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                      <span className="material-symbols-outlined text-lg">bolt</span>
                      VVIP Slot Access
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-6 text-sm font-medium">Akses Event Khusus</td>
                  <td className="p-6 text-sm text-slate-500">Terbatas</td>
                  <td className="p-6">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">FULL ACCESS</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Subscription Cards Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Pilih Paket Member Abadi</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Monthly Plan */}
            <div className="relative flex flex-col p-8 rounded-2xl bg-white dark:bg-background-dark/40 border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 group shadow-sm">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Paket Bulanan</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Rp 50.000</span>
                  <span className="text-slate-500 font-medium">/bulan</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Akses semua fasilitas gym &amp; spa
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Prioritas reservasi harian
                </li>
              </ul>
              <Link href="https://wa.me/628123456789?text=Halo%20Admin,%20saya%20ingin%20daftar%20Paket%20Member%20Bulanan" className="w-full py-4 rounded-xl font-bold text-sm bg-slate-900 dark:bg-white text-white dark:text-slate-900 border border-transparent hover:bg-slate-800 dark:hover:bg-slate-100 transition-all uppercase tracking-widest text-center">
                Daftar Sekarang
              </Link>
            </div>

            {/* Yearly Plan */}
            <div className="relative flex flex-col p-8 rounded-2xl bg-white dark:bg-background-dark/40 border-2 border-primary shadow-2xl shadow-primary/10 overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-4 py-1 rounded-bl-lg uppercase tracking-tighter">
                Paling Hemat!
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2 text-primary">Paket Tahunan</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Rp 500.000</span>
                  <span className="text-slate-500 font-medium">/tahun</span>
                </div>
                <p className="text-xs font-bold text-primary mt-2 flex items-center gap-1 uppercase tracking-wider">
                  <span className="material-symbols-outlined text-xs">trending_down</span>
                  Hemat Rp 100.000 dibandingkan bulanan
                </p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Semua keuntungan Paket Bulanan
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Gratis 1x Konsultasi Nutrisi Pribadi
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  Merchandise eksklusif HR Rihanna
                </li>
              </ul>
              <Link href="https://wa.me/628123456789?text=Halo%20Admin,%20saya%20ingin%20daftar%20Paket%20Member%20Tahunan" className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-br from-primary to-[#f1d592] text-white shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-widest text-center">
                Pilih Paket Ini
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Pertanyaan Umum</h2>
              <p className="text-slate-600 dark:text-slate-400">Semua yang perlu Anda ketahui tentang pendaftaran Member Abadi.</p>
            </div>
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white dark:bg-background-dark border border-primary/10">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">help</span>
                  Bagaimana cara mendaftar?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Pendaftaran sangat mudah. Cukup pilih paket di atas, lengkapi profil Anda, dan lakukan pembayaran melalui metode digital favorit Anda. Status member akan aktif seketika setelah pembayaran dikonfirmasi.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-white dark:bg-background-dark border border-primary/10">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">help</span>
                  Apakah bisa upgrade paket?
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Tentu! Anda bisa mengubah paket dari Bulanan ke Tahunan kapan saja melalui pengaturan profil di aplikasi atau website kami.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-background-dark py-12 px-4 sm:px-6 lg:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                  <span className="material-symbols-outlined text-sm">diamond</span>
                </div>
                <h2 className="text-lg font-bold tracking-tight text-white">HR Rihanna</h2>
              </div>
              <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                Kami berkomitmen untuk menyediakan fasilitas kesehatan dan relaksasi terbaik dengan sentuhan personal yang eksklusif bagi setiap anggota kami.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Tautan</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><Link className="hover:text-primary transition-colors" href="/hub">Tentang Kami</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="/booking">Booking Lapangan</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="/menu">Menu Kafe</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Kontak</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">mail</span>
                  info@hrrihanna.com
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">call</span>
                  +62 812 3456 7890
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
            <p>© 2024 HR Rihanna Indonesia. All rights reserved.</p>
            <div className="flex gap-6">
              <Link className="hover:text-primary transition-colors text-slate-500" href="/hub">Tentang Kami</Link>
              <Link className="hover:text-primary transition-colors text-slate-500" href="/booking">Booking Lapangan</Link>
              <Link className="hover:text-primary transition-colors text-slate-500" href="https://instagram.com/hrrihanna">Instagram</Link>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Simple Sticky Bottom Nav for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-primary/10 px-4 py-3 flex justify-around items-center z-50">
        <Link className="flex flex-col items-center gap-1 text-primary" href="/">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold">Beranda</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" href="/booking">
          <span className="material-symbols-outlined">calendar_today</span>
          <span className="text-[10px] font-bold">Booking</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" href="/membership">
          <span className="material-symbols-outlined">stars</span>
          <span className="text-[10px] font-bold">Member</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold">Profil</span>
        </Link>
      </div>
    </div>
  );
}
