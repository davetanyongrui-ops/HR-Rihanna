"use client";

import { useState } from "react";
import Link from "next/link";

// Definisikan tipe untuk menu
type MenuItem = {
  id: number;
  name: string;
  description: string;
  priceRaw: number;
  priceMember: number;
  category: string;
  image: string;
  isBestSeller?: boolean;
  isFavorite?: boolean;
};

// Data mock menu
const menuData: MenuItem[] = [
  {
    id: 1,
    name: "Rihanna Signature Bowl",
    description: "Nasi merah organik dengan salmon panggang, alpukat segar, dan saus wijen spesial.",
    priceRaw: 75000,
    priceMember: 55000,
    category: "Makanan Utama",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_I4NWhQ2I7SFIz7ki3TgR4Q6SGwewlUboadC7oLN0Bag4gxi1H1U3hdAXHmVF4nid-7054zgaDt9Xq3HYILWU8y8s5q8X3CJ7AzyTSqu9YKWsVB8dZw6fi7M-5e1IlSB55FtNNnwFxEiaKLYDaZzap-c5TRzYxEOTYH1psOtPXpWvXTGP57s8k5mP4zEe3dgDXQ3mDnmu6z1ko9rcmzwEStYzvBASITpNLnWiLP9Jo-NVg9PMkaMLDf4_P3nLonnsF5kuAtUsims",
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Power Garden Salad",
    description: "Mix sayuran hijau, kacang-kacangan, dan feta cheese dengan dressing lemon olive oil.",
    priceRaw: 45000,
    priceMember: 32000,
    category: "Cemilan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBB4_jquPxtu-TymCH-dgOSUHv5mO9bK7IhhgMbETb30phdmH_nEjZtG1l_3mxkEiIEBBSwtxNp-T0A24MuLPcxymEa4_LmCBSQ34FXYCnG4BLhf1x9JMCsbLo_-07J6FL-zIk4S2OeCQ2eRJLeguptnrlKZ0N8LTHR5UUcPzn-wiytuQT19OyVsiE_tKF4C_O0vBZ7hqveM_JmZTvA9NJtZeGUwSfnING4HRKCuGsQZbpMzsJmHOUFoRRPFNz5TF0j5WfXKPPr7OA",
  },
  {
    id: 3,
    name: "Grilled Chicken BBQ",
    description: "Dada ayam panggang empuk dengan saus BBQ home-made dan kentang tumbuk.",
    priceRaw: 65000,
    priceMember: 48000,
    category: "Makanan Utama",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvHGchCnbi3VBQjBNKbiGmN-9jskkHIL-bHJeo2_F6FP9bazrOW-KYVdM1JRfuDi3VWiHFOumAbcsbGucd0KufnFhRSsadzF9mLzPeQx4VghhCAFfqTb_ZWMdSgRIV8uyZWl1IGnAIPQgz1-VfJaGkPg0j3Iib4AOeiTUAcrXxZwUSLDIdtHffyv9hEM_4FZsyiD5ndkRpyE6vyofWQ-xAUoJ45KYnGzpzk_gSrRODMuY57s8yccVt-JYRjyV0rn-4yyOM0kzcAmA",
  },
  {
    id: 4,
    name: "Wagyu Athlete Burger",
    description: "Daging wagyu premium, rendah lemak, dengan bun gandum dan selada segar.",
    priceRaw: 95000,
    priceMember: 75000,
    category: "Makanan Utama",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSR4DP5t1OoFjJh8dI_zgZgrVXt1fF1ixt2UqnzT0SBQdj1qLIH8gndb5c6c4gn6t5Np_xZnSLZqG5OkAi9QIHY4Sw2rmUVFPl8nLcp9Fx8_tsdi3OZlPuy_pWnikkZr4R0NGp9T_RZSNCFLrre5hpiXCdCwqRoOxFLc530QiSnV7MKGOPa-xkLOHaFk_6Qu34MLzvPgkKclHDM2dkYEHzG5T_RalYiuhU76RUm-bgQpIRJwGNn3jPYviloCJVM9Lmbtz-7EiP6io",
  },
  {
    id: 5,
    name: "Cheese Lava Fries",
    description: "Kentang goreng renyah dengan siraman saus keju meleleh dan taburan parsley.",
    priceRaw: 35000,
    priceMember: 25000,
    category: "Cemilan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3GuUqQBhcsziEJPlNtTO1LprG7_k-h7FSuEsMG79yuW8xvUmkLlrn8iRUrmO4alcd2pUhg9mMr9B2sejEB2_Bki464N3rNcBl3JVNm95zTMWxe98JlnSK6dmBt7FkN6Joux-4VLsgTs8sRsFhP-4elXvln2GhcTF5nZDACqrnynAIhRV-5tASP11rTqehYuPj7MNHaWcC49aFMM_44KOOYWOPF4JuONS1fFspwmw5xci2ujJ4GfIEJmpDu_pU83pqYD4c9U7eKjA",
    isFavorite: true,
  },
  {
    id: 6,
    name: "Cold Press Detox",
    description: "Jus murni dari jeruk, apel, dan wortel tanpa tambahan gula. Sangat menyegarkan!",
    priceRaw: 38000,
    priceMember: 28000,
    category: "Minuman Segar",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAWotdxhLEAc04dLCSIXpUk6LrubJoLY-_sWPNZCS9QxCivxUYt8C15b03kN4KsDF4DFrJ0UQd-s8F-7dcnVahQiUwzJ3Dk18TBnjUVHGr03qh9YyF9mnkLzGqbJItslJKOx8ROesyru8Xm1bT2wRV2Dlg6bSCrS6neAITN37wGUFxFVyEQF8wwyBn4jbDJkyVq0mBCvokVXjKEFQGny6Q4fqIC39oo7lKNiV5Mp_cGdhXF7gXiHsbwlcUzpGPUIrAq357EHhu4mQ",
  },
];

const categories = ["Semua", "Makanan Utama", "Cemilan", "Minuman Segar", "Dessert"];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [cart, setCart] = useState<{item: MenuItem, quantity: number}[]>([]);
  const [isMember, setIsMember] = useState(false);

  // Filter items
  const filteredMenu = menuData.filter((item) => 
    activeCategory === "Semua" ? true : item.category === activeCategory
  );

  const getPrice = (item: MenuItem) => {
    return isMember ? item.priceMember : item.priceRaw;
  };

  // Cart logic
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(i => i.item.id === item.id);
      if (existingItem) {
        return prevCart.map(i => 
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.item.id !== id));
  };

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalPrice = cart.reduce((acc, curr) => acc + (getPrice(curr.item) * curr.quantity), 0);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-light/80 backdrop-blur-md dark:bg-background-dark/80 px-4 md:px-10 py-3">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <div className="text-primary">
              <span className="material-symbols-outlined text-3xl">auto_awesome</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Rihanna Cafe</h2>
              <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Premium Lounge</span>
            </div>
          </Link>
          <div className="hidden md:flex flex-1 justify-center gap-8">
            <nav className="flex gap-6 items-center">
              <Link className="text-sm font-medium hover:text-primary transition-colors text-slate-700 dark:text-slate-300" href="/">Beranda</Link>
              <Link className="text-sm font-medium hover:text-primary transition-colors text-slate-700 dark:text-slate-300" href="/hub">Layanan GOR</Link>
              <Link className="text-sm font-semibold text-primary border-b-2 border-primary pb-1" href="/menu">Menu Kafe</Link>
              <Link className="text-sm font-medium hover:text-primary transition-colors text-slate-700 dark:text-slate-300" href="/membership">Keanggotaan</Link>
              <Link className="text-sm font-medium hover:text-primary transition-colors text-slate-700 dark:text-slate-300" href="/booking">Booking</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Status</span>
              <button 
                onClick={() => setIsMember(!isMember)}
                className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${isMember ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}
              >
                {isMember ? 'Member Active' : 'Public Guest'}
              </button>
            </div>
            <button className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/10 text-primary hover:bg-primary/20 transition-all">
              <span className="material-symbols-outlined">search</span>
            </button>
            <div className="relative group/cart">
              <button className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/10 text-primary hover:bg-primary/20 transition-all">
                <span className="material-symbols-outlined">shopping_bag</span>
              </button>
              {totalItems > 0 && (
                <>
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
                    {totalItems}
                  </span>
                  {/* Miniature Hover Cart */}
                  <div className="absolute top-full right-0 mt-3 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-4 hidden group-hover/cart:block animate-in fade-in slide-in-from-top-2">
                    <h4 className="font-bold text-sm mb-3 border-b pb-2">Keranjang Anda</h4>
                    <div className="space-y-3 max-h-48 overflow-y-auto mb-4 custom-scrollbar">
                      {cart.map(c => (
                        <div key={c.item.id} className="flex justify-between items-center text-xs">
                          <span className="truncate pr-2">{c.quantity}x {c.item.name}</span>
                          <span className="font-bold text-primary">Rp {(getPrice(c.item) * c.quantity).toLocaleString('id-ID')}</span>
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setCart([])}
                      className="w-full py-2 bg-slate-100 dark:bg-slate-700 text-[10px] font-bold rounded-lg uppercase tracking-wider"
                    >
                      Bersihkan
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 py-8">
        {/* Hero Section */}
        <section className="mb-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4 text-slate-900 dark:text-white">
                Nikmati Hidangan <span className="text-primary underline decoration-primary/30">Setelah Main</span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Pilihan menu lezat yang dikurasi khusus untuk memulihkan energi Anda setelah beraktivitas di lapangan.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="https://wa.me/628123456789?text=Halo%20Admin,%20saya%20ingin%20pesan%20Menu%20Kafe" className="flex-1 md:flex-none px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform text-center flex items-center justify-center">
                Pesan Sekarang
              </Link>
              <Link href="https://wa.me/628123456789?text=Halo%20Admin,%20saya%20ingin%20pesan%20Takeaway" className="flex-1 md:flex-none px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-900 dark:text-white text-center flex items-center justify-center">
                Takeaway
              </Link>
            </div>
          </div>
        </section>

        {/* Special Banner */}
        <div className="mb-12 @container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 p-6 md:p-8">
            <div className="flex items-center gap-5">
              <div className="hidden sm:flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-inner">
                <span className="material-symbols-outlined text-3xl">confirmation_number</span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Pesan lapangan hari ini?</h3>
                <p className="text-slate-700 dark:text-slate-300">Tunjukkan kode booking Anda dan dapatkan <span className="font-bold text-primary">diskon 15%</span> untuk semua menu kafe!</p>
              </div>
            </div>
            <Link href="/booking" className="w-full md:w-auto px-6 py-3 bg-primary text-center text-white font-bold rounded-xl hover:brightness-110 transition-all">
              Lihat Kode Booking
            </Link>
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="sticky top-[68px] md:top-[73px] z-40 bg-background-light dark:bg-background-dark py-4 mb-4">
          <div className="flex overflow-x-auto no-scrollbar gap-2 md:gap-4 pb-2">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm transition-all ${
                  activeCategory === cat 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map((item) => (
            <div key={item.id} className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.image} alt={item.name} />
                {item.isBestSeller && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase text-primary tracking-widest border border-primary/20">Best Seller</div>
                )}
                {item.isFavorite && (
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Favorit</div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 text-slate-900 dark:text-white">{item.name}</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4">
                  <div>
                    {!isMember && <p className="text-xs text-slate-400 line-through">Rp {item.priceRaw.toLocaleString('id-ID')}</p>}
                    <p className="text-lg font-black text-primary">Rp {getPrice(item).toLocaleString('id-ID')} <span className="text-[10px] font-medium text-slate-500">{isMember ? 'Member' : 'Normal'}</span></p>
                  </div>
                  <button 
                    onClick={() => addToCart(item)}
                    className="h-10 w-10 flex-shrink-0 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                  >
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {filteredMenu.length === 0 && (
             <div className="col-span-full py-12 text-center text-slate-500">
               <span className="material-symbols-outlined text-5xl mb-2 opacity-50">search_off</span>
               <p>Belum ada menu di kategori ini.</p>
             </div>
          )}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="mt-20 border-t border-primary/10 bg-white dark:bg-background-dark py-12 px-4 md:px-10 pb-28 md:pb-12">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-primary">
                <span className="material-symbols-outlined text-4xl">auto_awesome</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Rihanna Cafe</h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              Tempat terbaik untuk bersantai dan memulihkan energi setelah berolahraga. Kami menyajikan hidangan berkualitas tinggi untuk para atlet dan pecinta gaya hidup sehat.
            </p>
            <div className="flex gap-4">
              <Link className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" href="/hub">
                <span className="material-symbols-outlined">public</span>
              </Link>
              <Link className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" href="https://instagram.com/hrrihanna">
                <span className="material-symbols-outlined">camera</span>
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-primary">Layanan</h4>
            <ul className="flex flex-col gap-3 text-slate-500 dark:text-slate-400 text-sm">
              <li><Link className="hover:text-primary" href="/menu">Menu Utama</Link></li>
              <li><Link className="hover:text-primary" href="/booking">Booking Lapangan</Link></li>
              <li><Link className="hover:text-primary" href="/hub">Layanan GOR</Link></li>
              <li><Link className="hover:text-primary" href="/membership">Keanggotaan</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-bold mb-6 text-primary">Kontak Kami</h4>
            <ul className="flex flex-col gap-3 text-slate-500 dark:text-slate-400 text-sm">
               <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">location_on</span>
                Tiban, Batam
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">call</span>
                +62 812 3456 7890
              </li>
            </ul>
          </div>
        </div>
      </footer>
      
      {/* Bottom Sticky Mobile CTA - Toggles dynamically if cart has items */}
      <div className={`fixed bottom-0 left-0 w-full p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-50 transition-transform duration-300 ${totalItems > 0 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex items-center justify-between gap-4 max-w-[1200px] mx-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Total Pesanan ({totalItems} item)</span>
            <span className="text-lg font-black text-primary">Rp {totalPrice.toLocaleString('id-ID')}</span>
          </div>
          <button 
            onClick={() => {
              alert(`Pesanan Berhasil!\nTotal: Rp ${totalPrice.toLocaleString('id-ID')}\nSilakan tunjukkan QR ini ke kasir.`);
              setCart([]);
            }}
            className="flex-1 py-3 px-6 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary/90 flex justify-center items-center gap-2 max-w-xs"
          >
            <span className="material-symbols-outlined">shopping_cart_checkout</span>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
