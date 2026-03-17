import Link from "next/link";

export default function Hub() {
  return (
    <div className="bg-white text-slate-900 font-display">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 md:px-20 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-primary text-white p-1.5 rounded-lg">
              <span className="material-symbols-outlined block">sports_tennis</span>
            </div>
            <h2 className="text-slate-900 text-xl font-extrabold tracking-tight">HR Rihanna</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-slate-600 hover:text-primary text-sm font-semibold transition-colors" href="/">Beranda</Link>
            <Link className="text-slate-900 text-sm font-semibold border-b-2 border-primary pb-1" href="/hub">Layanan GOR</Link>
            <Link className="text-slate-600 hover:text-primary text-sm font-semibold transition-colors" href="/menu">Menu Kafe</Link>
            <Link className="text-slate-600 hover:text-primary text-sm font-semibold transition-colors" href="/membership">Keanggotaan</Link>
            <Link className="text-slate-600 hover:text-primary text-sm font-semibold transition-colors" href="/booking">Booking</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/membership" className="hidden sm:flex items-center justify-center rounded-xl h-11 px-6 bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-all">
              Daftar Member
            </Link>
            <button className="md:hidden text-slate-900">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        {/* Headline Section */}
        <div className="py-12 md:py-20 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight mb-6">
            Satu Tempat untuk <span className="text-primary">Olahraga &amp; Kuliner</span> di Tiban
          </h1>
          <p className="text-slate-600 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Nikmati fasilitas GOR standar internasional dan hidangan kafe yang autentik dalam satu lokasi eksklusif.
          </p>
        </div>

        {/* Dual Access Hero */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Left: Badminton GOR */}
          <div className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-xl">
            <div className="aspect-[16/10] overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAODVmfPPx_zNJLVUH7TuWZeNoelsBZadrgxV6kI9yMkfVexalI9Oj3jHjU5oDBC7pNj0IzaX2v38hYZmFf0hAoMoSYYRD6gWdhlFO2A4BzR0OiO1HW7tCgFYSlLhLrTvKUP5RYTg6CdmiHdyN4nRTYRHKcBLSU0wygRrUOzfoQqhO5R3rZGdWcgHyXak4EybsBdYDzxHMAIBLAx6BnoImA-xpX5wYOLmKNywlQtapdGQQKC_n61dVRWZZOiQpB7YCyHeR2iukXRNQ" alt="GOR Badminton" />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary">badminton</span>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Badminton GOR</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Fasilitas Standar BWF</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">4 lapangan kayu berkualitas tinggi untuk pengalaman bermain yang profesional dan aman bagi sendi.</p>
              <Link href="/booking" className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl h-12 px-8 bg-primary text-white font-bold hover:bg-primary/90 transition-colors">
                Cek Jadwal
              </Link>
            </div>
          </div>
          {/* Right: Rihanna Cafe */}
          <div className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-xl">
            <div className="aspect-[16/10] overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA4lSMllfGlQEcT2tZzbg6kt-aNPqW73c4lHxYPtAmygH0MKveKbwkO3PesoLm1V1HrMTb9Q9ntXZ9RWZ1whaAKLeH1he9Q2jAQbSlYFlfoProGJjQOpx-opzx7Mvfk7wLB5Bma2sxlOGRo4C1Y3L7nZ42X7ftUmQf66_sYmMXkb5Kr_nHv9gpqzNpTP3-Y0wQgd7oc3poV_Eqq1FuASJn97KKgP6_G4bffgzYREvwnhpsZVuwbHyl_fF9rNAykzkI_krDj3dRASY" alt="Rihanna Cafe" />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary">restaurant</span>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Rihanna Cafe</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Kuliner Autentik Tiban</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Sempurnakan sesi olahraga Anda dengan pilihan menu sehat dan hidangan favorit nusantara kami.</p>
              <Link href="/menu" className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl h-12 px-8 bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 transition-colors">
                Lihat Menu
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-5 p-8 rounded-xl bg-background-light border border-slate-100">
            <div className="flex-shrink-0 size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">grid_view</span>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 leading-tight">4 Lapangan</p>
              <p className="text-slate-500 font-medium">Standar Internasional</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-8 rounded-xl bg-background-light border border-slate-100">
            <div className="flex-shrink-0 size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">restaurant_menu</span>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 leading-tight">15+ Menu</p>
              <p className="text-slate-500 font-medium">Varian Autentik</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-8 rounded-xl bg-background-light border border-slate-100">
            <div className="flex-shrink-0 size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">qr_code_2</span>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900 leading-tight">QRIS Ready</p>
              <p className="text-slate-500 font-medium">Pembayaran Instan</p>
            </div>
          </div>
        </div>

        {/* Content Feature Section */}
        <div className="mt-32 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 leading-tight">Mengapa Memilih HR Rihanna?</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="font-bold text-slate-900">Lokasi Strategis di Tiban</p>
                  <p className="text-slate-600 text-sm">Mudah diakses dan memiliki area parkir yang luas serta aman.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="font-bold text-slate-900">Fasilitas Premium</p>
                  <p className="text-slate-600 text-sm">Kamar mandi bersih, area tunggu nyaman, dan Wi-Fi gratis di kafe.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="font-bold text-slate-900">Keanggotaan Eksklusif</p>
                  <p className="text-slate-600 text-sm">Dapatkan diskon khusus untuk booking rutin dan menu kafe pilihan.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img className="w-full aspect-[4/3] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9BBK1lkyp0bLraXPNIQHQnb00x2NNF9qckfAftcnDwcPg4eW8heeCr3MmSYp6_jOKKDXf4hJB2kujA_ykBCp_qz_God4yaQnVGu5xZmFFaZqmcT72ro01zcQL5c8XFpuFPutXq8eF0_QWjJccyuDYeuG_ahBWoehXExqlIsylfOZzG3qROA_zEEaR-V9hZywARUori9dQ9Bmt6uQSEIvCDBe1iAThrJ09h7Xa67gauQuiXpNh9dllqwL80KhQ0d4-PsCoqKwO6p0" alt="People enjoying food" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-medium italic">"Tempat favorit untuk sparring sore dan nongkrong bareng teman kantor." - Andi, Member</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-white p-1.5 rounded-lg">
                <span className="material-symbols-outlined block">sports_tennis</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">HR Rihanna</h2>
            </div>
            <p className="text-slate-400 max-w-sm">Destinasi gaya hidup sehat terlengkap di Tiban. Menggabungkan semangat olahraga dengan kelezatan kuliner lokal.</p>
            <div className="flex gap-4">
              <Link className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">share</span>
              </Link>
              <Link className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">public</span>
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Tautan Cepat</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link className="hover:text-primary transition-colors" href="/booking">Booking Lapangan</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/menu">Daftar Menu</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/membership">Keanggotaan</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/">Tentang Kami</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Hubungi Kami</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <span>Jl. Gajah Mada, Tiban, Batam</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">phone</span>
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">mail</span>
                <span>halo@hrrihanna.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© 2024 HR Rihanna. Hak Cipta Dilindungi Undang-Undang.</p>
        </div>
      </footer>
    </div>
  );
}
