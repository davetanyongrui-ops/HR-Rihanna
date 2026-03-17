import Link from "next/link";
import CourtAvailabilityTable from "@/components/CourtAvailabilityTable";

export default function Home() {
  return (
    <>
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 glass-nav border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-1.5 rounded-lg text-white">
              <span className="material-symbols-outlined block">sports_tennis</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-charcoal dark:text-white uppercase">HR Rihanna</h1>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1" href="/">Beranda</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/hub">Layanan GOR</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/menu">Menu Kafe</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/membership">Keanggotaan</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/booking">Booking</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/membership" className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded font-bold text-sm transition-all shadow-sm">
              Daftar Member
            </Link>
          </div>
        </div>
      </header>
      
      {/* Hero Section Split Screen */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Left: GOR */}
        <div className="relative group overflow-hidden flex items-end p-8 lg:p-16 min-h-[400px]">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img alt="Badminton Court" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXoeAqqFKxNb80UeR7Q_S29rIVqz04Fv6YBcs11cP9jOte_1dLOghpss8eenosDeYXR-VIc12oSH6X3TwyWcEKWib4BXG5RV73sPDAia8V8ptR0u_SlsByQSAujwDFr8R-zOlM8bqXv7E09fP9eAI-cn7Ka6BBmjv5VZhEb8y4DRlUCTpmBZ2zKwAOnyY3-X3ldhY3n0EpYODY2NgaeOGZqRE1ymMPvydh9dnn4FlyvF1ErJq9JxFTe4SGhWo_luNinvgOSAgj7_s"/>
          <div className="relative z-20 max-w-lg">
            <h2 className="text-white text-4xl lg:text-5xl font-black mb-4 leading-tight">Arena Badminton Terbaik di Tiban</h2>
            <p className="text-white/90 mb-8 text-lg">Fasilitas standar internasional dengan pencahayaan LED premium untuk kenyamanan bermain maksimal.</p>
            <Link href="/booking" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded font-bold text-lg shadow-xl inline-flex items-center gap-2">
              <span className="material-symbols-outlined">calendar_today</span>
              Pesan Lapangan Sekarang
            </Link>
          </div>
        </div>
        {/* Right: Cafe */}
        <div className="relative group overflow-hidden flex items-end p-8 lg:p-16 min-h-[400px]">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img alt="Rihanna Cafe" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCViMKSZaPUUc5izoGRchC9ZO4FzFaXuhKhFNKhrjq3U6kvkK8UJ2viqWpdW85eGfZoNCthPThEegTySueekAxtpDORHaffYCMvtY3aydwsMLh-HJwMurI0QFbTHNCVrnTkbRaVFB9r4c4FXE3TOob4IgqPdiPnvZAxajp7euLuXLmHzFpJWTGi6Ebng8nBxqieA08TRTLpC39_zWSmQqsKUPWcuHaPCgEAfzZzLhhQ2ty_j-tKsAoPrkJmpHOJCZPErZ4m_6RWPes"/>
          <div className="relative z-20 max-w-lg">
            <h2 className="text-white text-4xl lg:text-5xl font-black mb-4 leading-tight">Kuliner Autentik di Rihanna Cafe</h2>
            <p className="text-white/90 mb-8 text-lg">Sempurnakan sesi olahraga Anda dengan pilihan menu nusantara dan kopi pilihan terbaik kami.</p>
            <Link href="/menu" className="bg-white hover:bg-slate-100 text-charcoal px-8 py-4 rounded font-bold text-lg shadow-xl inline-flex items-center gap-2">
              <span className="material-symbols-outlined">restaurant_menu</span>
              Lihat Menu &amp; Pesan
            </Link>
          </div>
        </div>
      </section>
      
      {/* Why HR Rihanna Section */}
      <section className="py-24 px-6 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-charcoal dark:text-white mb-4">Mengapa HR Rihanna?</h2>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center p-8 rounded-xl hover:bg-background-light dark:hover:bg-slate-800 transition-colors group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">qr_code_2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Booking Instan</h3>
              <p className="text-slate-500 dark:text-slate-400">Kemudahan reservasi melalui WhatsApp dan pembayaran praktis menggunakan sistem QRIS.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-xl hover:bg-background-light dark:hover:bg-slate-800 transition-colors group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">star</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Fasilitas Premium</h3>
              <p className="text-slate-500 dark:text-slate-400">Lantai standar internasional, sirkulasi udara optimal, dan pencahayaan LED tanpa bayangan.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-xl hover:bg-background-light dark:hover:bg-slate-800 transition-colors group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">local_cafe</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Play &amp; Eat</h3>
              <p className="text-slate-500 dark:text-slate-400">Dapatkan diskon khusus di kafe untuk setiap pemain GOR. Santai sejenak setelah bertanding.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* GOR Live Availability Section */}
      <section className="py-24 px-6 bg-background-light dark:bg-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
          <div className="w-full lg:w-2/3 bg-white dark:bg-background-dark p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-red-500">sensors</span>
                Ketersediaan Live Hari Ini
              </h2>
              <div className="flex gap-4 text-sm font-medium">
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Tersedia</span>
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-slate-300 rounded-full"></div> Terisi</span>
              </div>
            </div>
            <CourtAvailabilityTable />

          </div>
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="bg-primary/10 p-8 rounded-xl border-l-4 border-primary">
              <h3 className="text-xl font-bold mb-4">Informasi Booking</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 italic">
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco."
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-semibold"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Minimum booking 1 jam</li>
                <li className="flex items-center gap-2 text-sm font-semibold"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Sewa Raket: Rp 20.000</li>
                <li className="flex items-center gap-2 text-sm font-semibold"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Gratis Air Mineral (Member Only)</li>
              </ul>
            </div>
            <Link href="/booking" className="bg-primary hover:bg-primary/90 text-white w-full py-4 rounded font-bold shadow-lg transition-transform active:scale-95 text-center flex items-center justify-center">Hubungi Admin / Booking</Link>
          </div>
        </div>
      </section>
      
      {/* Menu Kafe Terpopuler */}
      <section className="py-24 px-6 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black mb-2">Menu Kafe Terpopuler</h2>
              <p className="text-slate-500">Pilihan favorit para pemain dan pengunjung setia.</p>
            </div>
            <Link className="text-primary font-bold hover:underline flex items-center gap-1" href="/menu">
              Lihat Semua Menu <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Food Item 1 */}
            <div className="group border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <img alt="Nasi Goreng" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBByzN5EDs4Aj9zD3Nbc5vuSWqTG2iSrXzkQq3iUiAnBOngyPDfG1VRFydBl5KDnBouf3uvBs0rTkKKFlz843LZcxT7ZzG_YNBr1LfJ9oi7IBCiWaL-dy6R2FldLLYtuvgxblCa4zULWbhxT1knveDx-fMw20qOa2AMa8QaDhAmN_tF9TwHtcwcg8K29wd7TMZsy5Uz8A0DzvaERXYXHVTTjYg-3rka7lKvrPe__ush-odZxPYQpg17yiOydkUutBpmbLMnuM-cjRo"/>
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg">FAVORIT</div>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold mb-1">Nasi Goreng Rihanna</h4>
                <p className="text-slate-500 text-sm mb-4">Nasi goreng bumbu rahasia dengan topping lengkap.</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary">Rp 35.000</span>
                  <span className="text-[10px] font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded">MEMBER PRICE: Rp 28k</span>
                </div>
              </div>
            </div>
            {/* Food Item 2 */}
            <div className="group border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <img alt="Mie Goreng" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWkAYihxkNqE-cOlRMkeBVaym9Btdn4dRjPvN-Txdp_tOw40HJ2KYXdQsVRQxlTQG7Hf7oj7z03Ya19a01-0jFFSGaz9No3MmX-lYrRLfYe8dy0K4kbj7mQu76Uxir5UWINLYgSVencQDHiRl_ZoCyqUGTL7mHLM05Nr2GvvMnJg5CdbKoPn9VbePF_Uw7oo3O8Klj1q3QTXrPt0_Yh8Wyet11ZFTRse_lFgdAgwrSe3aorfXyo3iG2mxQRcpgfwzVoSLCIIwUW5w"/>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold mb-1">Mie Goreng HR</h4>
                <p className="text-slate-500 text-sm mb-4">Mie telur kenyal dengan irisan ayam dan bakso.</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary">Rp 32.000</span>
                  <span className="text-[10px] font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded">MEMBER PRICE: Rp 25k</span>
                </div>
              </div>
            </div>
            {/* Food Item 3 */}
            <div className="group border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <img alt="Minuman" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqn2RgzkQPtSGmut98HWfJhNk_dN9R7qV5d238O7LUCYo1thZ_KwKcz4UoP4Rm2b46AomtW4_TM_8BwAAN_78_-epNHy5eM5kemTBNDuir0Iqu5Ud6_WjmqJfUsPaGb8sK8g8JVzE-mtKaNLQpZJb5tD-d7aQ89_MhDdmtEIYkxYvD6RVjRtbcT1-PxvsKKPaO1AW0pWaO11Z8rquzvLeNoFZG4XeKfp3H06l8WICUil_y_XWn_j1wk-2LlJ88gNf1lqkxP0nORL4"/>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold mb-1">Kopi Susu Gula Aren</h4>
                <p className="text-slate-500 text-sm mb-4">Kesegaran kopi susu dengan gula aren murni.</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary">Rp 22.000</span>
                  <span className="text-[10px] font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded">MEMBER PRICE: Rp 18k</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Member Abadi Banner */}
      <section className="py-24 px-6 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="gold-gradient-border p-12 lg:p-20 rounded-xl text-center shadow-2xl overflow-hidden relative">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            <h2 className="text-3xl lg:text-5xl font-black text-charcoal mb-8 relative z-10">Jadi Member Abadi &amp; Nikmati<br/>Keuntungan Eksklusif</h2>
            <div className="flex flex-wrap justify-center gap-8 mb-12 relative z-10">
              <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-full">
                <span className="material-symbols-outlined text-primary">percent</span>
                <span className="font-bold text-sm lg:text-base">Diskon 20% Semua Menu Kafe</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-full">
                <span className="material-symbols-outlined text-primary">priority_high</span>
                <span className="font-bold text-sm lg:text-base">Prioritas Booking Lapangan</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-full">
                <span className="material-symbols-outlined text-primary">loyalty</span>
                <span className="font-bold text-sm lg:text-base">Free Merchandise Setiap Tahun</span>
              </div>
            </div>
            <Link href="/membership" className="bg-primary hover:bg-primary/90 text-white px-10 py-5 rounded-xl font-black text-xl shadow-xl transition-all hover:scale-105 active:scale-95 relative z-10">
              Daftar Member Sekarang
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-background-dark text-slate-400 py-20 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6 text-white">
                <div className="bg-primary p-1 rounded">
                  <span className="material-symbols-outlined block text-sm">sports_tennis</span>
                </div>
                <h2 className="text-xl font-extrabold tracking-tight">HR RIHANNA</h2>
              </div>
              <p className="max-w-xs mb-8 text-sm leading-relaxed">
                Destinasi olahraga dan kuliner nomor satu di Tiban, Batam. Kami menggabungkan fasilitas GOR modern dengan kelezatan hidangan nusantara.
              </p>
              <div className="flex gap-4">
                <Link className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="/hub"><span className="material-symbols-outlined">public</span></Link>
                <Link className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="https://instagram.com/hrrihanna"><span className="material-symbols-outlined">camera</span></Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Jam Operasional</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between"><span>Senin - Jumat</span> <span className="text-slate-300">08:00 - 23:00</span></li>
                <li className="flex justify-between"><span>Sabtu</span> <span className="text-slate-300">07:00 - 24:00</span></li>
                <li className="flex justify-between"><span>Minggu</span> <span className="text-slate-300">07:00 - 22:00</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Lokasi</h4>
              <p className="text-sm leading-relaxed mb-4">
                Jl. Gajah Mada No. 12<br/>
                Tiban Indah, Batam<br/>
                Kepulauan Riau 29424
              </p>
              <Link className="text-primary font-bold text-sm flex items-center gap-1 hover:underline" href="https://maps.google.com/?q=HR+Rihanna+Tiban+Batam">
                <span className="material-symbols-outlined text-sm">location_on</span>
                Lihat di Google Maps
              </Link>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p>© 2024 HR Rihanna. Seluruh hak cipta dilindungi.</p>
            <div className="flex gap-6">
              <Link className="hover:text-white transition-colors" href="/membership">Be a Member</Link>
              <Link className="hover:text-white transition-colors" href="/hub">Tentang Kami</Link>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <a className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center gap-3 group hover:scale-105 transition-all" href="https://wa.me/628123456789">
        <span className="font-bold text-sm hidden md:block">Chat Admin</span>
        <svg fill="currentColor" height="28" viewBox="0 0 24 24" width="28" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.539 2.016 2.126-.54c1.029.563 2.025.844 3.162.845h.001c3.182 0 5.768-2.586 5.768-5.766 0-3.18-2.585-5.708-5.769-5.708zm3.96 8.35c-.154.434-.863.818-1.229.866-.351.047-.783.078-1.745-.302-1.071-.424-2.144-1.424-2.903-2.434-.875-1.164-1.218-2.284-1.218-3.344 0-.877.297-1.391.595-1.751.214-.258.468-.311.662-.311.192 0 .381.002.545.011.171.01.353-.066.551.41.203.488.694 1.688.753 1.81.059.122.098.263.016.42-.082.158-.124.258-.246.398-.124.139-.263.313-.375.421-.122.118-.25.247-.107.493.143.245.637 1.05 1.365 1.697.935.831 1.725 1.09 1.97 1.214.246.123.389.102.532-.061.144-.164.613-.715.776-.959.164-.244.327-.204.551-.122.224.081 1.42.67 1.666.791.246.121.41.182.47.284.06.102.06.592-.094 1.026z"></path>
          <path d="M12.5 2c-5.791 0-10.5 4.709-10.5 10.5 0 2.132.635 4.116 1.728 5.782l-1.328 4.968 5.122-1.311c1.549.907 3.35 1.425 5.278 1.425 5.791 0 10.5-4.709 10.5-10.5s-4.709-10.5-10.5-10.5zm.25 18.25c-1.896 0-3.664-.531-5.176-1.448l-3.085.79.802-2.997c-.989-1.472-1.571-3.238-1.571-5.13 0-5.12 4.155-9.25 9.275-9.25 5.12 0 9.25 4.13 9.25 9.25s-4.13 9.25-9.25 9.25z"></path>
        </svg>
      </a>
    </>
  );
}
