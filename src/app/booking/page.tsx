"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Booking() {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    court: "Court 1",
    startTime: "",
    duration: "1",
    name: "",
    whatsapp: "",
  });

  const [bookingCode, setBookingCode] = useState("");
  const [voucherCode, setVoucherCode] = useState("");

  const [isPending, setIsPending] = useState(false);

  const [bookings, setBookings] = useState<{ court: string, date: string, time: string, duration: number, status: string }[]>([]);
  const [pendingSlots, setPendingSlots] = useState<{court: string, date: string, time: string}[]>([]);

  // Initialize bookings from localStorage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem("hr_rihanna_bookings");
    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch (e) {
        console.error("Failed to parse bookings", e);
        setBookings([]);
      }
    } else {
      setBookings([]);
    }

  }, []);

  const saveBooking = (newBooking: { court: string, date: string, time: string, duration: number, status: string }) => {
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem("hr_rihanna_bookings", JSON.stringify(updatedBookings));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setError(""); // Clear error on change
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isSlotBooked = (court: string, date: string, time: string) => {
    const timeHour = parseInt(time.split(":")[0]);
    const isActuallyBooked = bookings.some(b => {
      const bHour = parseInt(b.time.split(":")[0]);
      return b.court === court && b.date === date && timeHour >= bHour && timeHour < bHour + b.duration;
    });
    const isPendingSlot = pendingSlots.some(p => p.court === court && p.date === date && p.time === time);
    return isActuallyBooked || isPendingSlot;
  };

  const getPricing = () => {
    const date = new Date(formData.date);
    const day = date.getDay();
    const isWeekend = day === 0 || day === 6;
    const startHour = parseInt(formData.startTime.split(":")[0]);
    const isPeak = isWeekend || startHour >= 15;
    const duration = parseInt(formData.duration);

    if (isPeak) {
      if (duration === 1) return 90000;
      if (duration === 2) return 160000;
      if (duration === 3) return 240000;
      return duration * 90000; // Fallback
    } else {
      if (duration === 1) return 75000;
      if (duration === 2) return 140000;
      if (duration === 3) return 200000;
      return duration * 75000; // Fallback
    }
  };

  const validateClosingTime = () => {
    const date = new Date(formData.date);
    const day = date.getDay();
    const startHour = parseInt(formData.startTime.split(":")[0]);
    const duration = parseInt(formData.duration);
    const endHour = startHour + duration;
    const endMinutes = (startHour + duration) * 60;

    if (day === 0) { // Sunday
      if (endHour > 21) return false;
    } else { // Mon-Sat
      if (endMinutes > (22 * 60 + 30)) return false;
    }
    return true;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateClosingTime()) {
      setError("GOR Tutup pada jam tersebut.");
      return;
    }
    
    // Mark as pending immediately
    const newPending = { court: formData.court, date: formData.date, time: formData.startTime };
    setPendingSlots(prev => [...prev, newPending]);
    
    // Auto-expire after 10 minutes (600 seconds)
    setTimeout(() => {
      setPendingSlots(prev => prev.filter(p => !(p.court === newPending.court && p.date === newPending.date && p.time === newPending.time)));
    }, 600000);

    setStep(step + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4); // Success step
  };

  const durationNum = parseInt(formData.duration) || 1;
  const totalPrice = getPricing();
  const dpPrice = totalPrice / 2; // 50% DP

  // Membership Simulation state
  const [isMember, setIsMember] = useState(false);
  const [memberBalance, setMemberBalance] = useState(10); // 10 hours

  const handleMemberBooking = () => {
    if (memberBalance >= durationNum) {
      setMemberBalance(prev => prev - durationNum);
      const bCode = `HR-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      const vCode = `EAT-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      
      saveBooking({
        court: formData.court,
        date: formData.date,
        time: formData.startTime,
        duration: durationNum,
        status: 'Confirmed'
      });

      setBookingCode(bCode);
      setVoucherCode(vCode);
      setStep(4); // Direct success
    } else {
      setError("Saldo jam member tidak mencukupi.");
    }
  };

  const finalizeBooking = () => {
    const bCode = `HR-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const vCode = `EAT-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    
    saveBooking({
      court: formData.court,
      date: formData.date,
      time: formData.startTime,
      duration: durationNum,
      status: 'Confirmed'
    });

    setBookingCode(bCode);
    setVoucherCode(vCode);
    setStep(4);
  };

  const timeOptions = [];
  for (let i = 8; i <= 22; i++) {
    const timeString = `${i.toString().padStart(2, "0")}:00`;
    timeOptions.push(timeString);
  }

  const courts = ["Court 1", "Court 2", "Court 3", "Court 4"];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-slate-900 dark:text-slate-100 flex flex-col font-display">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-primary text-white p-1.5 rounded-lg">
              <span className="material-symbols-outlined block">sports_tennis</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight dark:text-white">HR Rihanna</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/">Beranda</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/hub">Layanan GOR</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/menu">Menu Kafe</Link>
            <Link className="text-sm font-semibold text-primary" href="/booking">Booking Lapangan</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/membership">Keanggotaan</Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black mb-4">Reservasi Lapangan</h1>
            <p className="text-slate-600 dark:text-slate-400">Pilih jadwal bermain per jam dan amankan dengan DP.</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700">
            {/* Progress Bar */}
            <div className="flex bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700">
              <div className={`flex-1 py-3 text-center text-xs md:text-sm font-bold ${step >= 1 ? 'text-primary border-b-2 border-primary' : 'text-slate-400'}`}>
                1. Jadwal
              </div>
              <div className={`flex-1 py-3 text-center text-xs md:text-sm font-bold ${step >= 2 ? 'text-primary border-b-2 border-primary' : 'text-slate-400'}`}>
                2. Data Diri
              </div>
              <div className={`flex-1 py-3 text-center text-xs md:text-sm font-bold ${step >= 3 ? 'text-primary border-b-2 border-primary' : 'text-slate-400'}`}>
                3. Bayar DP
              </div>
            </div>

            <div className="p-8">
              {step === 1 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in slide-in-from-right-4">
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">edit_calendar</span>
                      Pilih Slot
                    </h3>
                    <div>
                      <label className="block text-sm font-bold mb-2">Pilih Lapangan</label>
                      <select 
                        name="court"
                        value={formData.court}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:border-primary focus:ring-primary"
                      >
                        {courts.map(c => (
                          <option key={c} value={c}>{c} (Karpet Vinyl)</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Tanggal Berolahraga</label>
                      <input 
                        type="date" 
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">Jam Mulai</label>
                        <select 
                          name="startTime"
                          value={formData.startTime}
                          onChange={handleInputChange}
                          className="w-full rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:border-primary focus:ring-primary"
                        >
                          <option value="">-- Waktu --</option>
                          {timeOptions.map((time) => {
                            const booked = isSlotBooked(formData.court, formData.date, time);
                            return (
                              <option key={time} value={time} disabled={booked}>
                                {time} {booked ? '(Penuh)' : ''}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">Durasi (Jam)</label>
                        <select 
                          name="duration"
                          value={formData.duration}
                          onChange={handleInputChange}
                          className="w-full rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:border-primary focus:ring-primary"
                        >
                          <option value="1">1 Jam</option>
                          <option value="2">2 Jam</option>
                          <option value="3">3 Jam</option>
                          <option value="4">4 Jam</option>
                        </select>
                      </div>
                    </div>
                    
                    {formData.startTime && (
                      <div className="text-right text-sm font-bold text-primary mt-2">
                         Estimasi Selesai: {`${parseInt(formData.startTime.split(":")[0]) + durationNum}:00`}
                      </div>
                    )}

                    <button 
                      onClick={() => setStep(2)}
                      disabled={!formData.date || !formData.court || !formData.startTime}
                      className="w-full py-4 rounded-xl font-bold bg-primary text-white disabled:opacity-50 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 mt-8"
                    >
                      Selanjutnya
                    </button>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">grid_on</span>
                        Jadwal {formData.court}
                      </h3>
                      <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded-full">
                        {formData.date}
                      </span>
                    </div>

                    {error && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-bold flex items-center gap-2 animate-pulse">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                      </div>
                    )}

                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {timeOptions.map((time) => {
                        const booked = isSlotBooked(formData.court, formData.date, time);
                        const isSelected = formData.startTime === time;
                        
                        return (
                          <div 
                            key={time}
                            onClick={() => !booked && setFormData(prev => ({ ...prev, startTime: time }))}
                            className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                              booked 
                                ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-50 cursor-not-allowed' 
                                : isSelected
                                ? 'bg-primary/10 border-primary text-primary shadow-sm'
                                : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-primary/50'
                            }`}
                          >
                            <span className="font-bold text-sm">{time}</span>
                            <div className="flex items-center gap-2">
                              {booked ? (
                                <>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Terisi</span>
                                  <span className="material-symbols-outlined text-slate-400 text-sm">lock</span>
                                </>
                              ) : (
                                <>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Tersedia</span>
                                  <span className="material-symbols-outlined text-primary text-sm">
                                    {isSelected ? 'check_circle' : 'add_circle'}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}


              {step === 2 && (
                <form onSubmit={handleNextStep} className="space-y-6 animate-in slide-in-from-right-4">
                  <div className="flex items-center justify-between bg-primary/5 p-4 rounded-xl border border-primary/10 mb-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-500 uppercase">Status Keanggotaan</span>
                      <span className="text-sm font-bold text-primary">{isMember ? 'Member Abadi Active' : 'Tamu Umum'}</span>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setIsMember(!isMember)}
                      className="text-[10px] font-bold underline text-primary"
                    >
                      Toggle (Dev Only)
                    </button>
                  </div>

                  {isMember && (
                    <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl mb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-emerald-700">Saldo Jam:</span>
                        <span className="font-black text-emerald-700">{memberBalance} Jam</span>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-bold mb-2">Nama Pemesan</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Contoh: Budi Santoso"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Nomor WhatsApp Aktif</label>
                    <input 
                      type="tel" 
                      name="whatsapp"
                      placeholder="Contoh: 081234567890"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:border-primary focus:ring-primary"
                    />
                    <p className="text-xs text-slate-500 mt-2">Nomor ini akan digunakan untuk konfirmasi status booking lapangan Anda.</p>
                  </div>
                  
                  <div className="bg-slate-50 dark:bg-slate-700/50 p-5 rounded-xl border border-slate-100 dark:border-slate-600 mt-6 space-y-3">
                    <h4 className="font-bold border-b border-slate-200 dark:border-slate-600 pb-2 mb-3">Ringkasan Pesanan</h4>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Jadwal</span>
                      <span className="font-semibold text-right">{formData.date} <br/> {formData.startTime} ({formData.duration} Jam)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Lapangan</span>
                      <span className="font-semibold">{formData.court}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Subtotal Biaya</span>
                      <span className="font-semibold">Rp {totalPrice.toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 py-4 rounded-xl font-bold border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all font-display"
                    >
                      Kembali
                    </button>
                    {isMember ? (
                      <button 
                        type="button"
                        onClick={handleMemberBooking}
                        disabled={!formData.name || !formData.whatsapp}
                        className="w-2/3 py-4 rounded-xl font-bold bg-primary text-white disabled:opacity-50 hover:bg-primary/90 transition-all shadow-lg shadow-primary/30"
                      >
                        Potong Saldo Member
                      </button>
                    ) : (
                      <button 
                        type="submit"
                        disabled={!formData.name || !formData.whatsapp}
                        className="w-2/3 py-4 rounded-xl font-bold bg-primary text-white disabled:opacity-50 hover:bg-primary/90 transition-all shadow-lg shadow-primary/30"
                      >
                        Lanjut Pembayaran
                      </button>
                    )}
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in slide-in-from-right-4">
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">Pembayaran DP (Tanda Jadi)</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Silakan scan QRIS di bawah ini untuk membayar DP sebesar 50% dari total tagihan.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border-2 border-primary/20 shadow-md flex justify-center py-8">
                     {/* QRIS API Trigger Simulation */}
                     <div className="relative group overflow-hidden rounded-xl">
                       <img 
                         src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                         alt="QRIS Code" 
                         className="w-48 h-48 sm:w-64 sm:h-64 object-contain"
                       />
                       <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <span className="text-white text-xs font-bold">QRIS ID: {totalPrice}_{Date.now()}</span>
                       </div>
                     </div>
                  </div>

                  <div className="flex flex-col items-center bg-primary/5 p-4 rounded-xl border border-primary/20 text-center">
                     <span className="text-sm text-slate-600 dark:text-slate-400 mb-1">Nominal DP yang sudah termasuk Pajak:</span>
                     <span className="text-3xl font-black text-primary tracking-tighter">Rp {dpPrice.toLocaleString('id-ID')}</span>
                     <p className="text-[10px] text-slate-400 mt-2 italic">QRIS dinamis digenerate untuk total tagihan: Rp {totalPrice.toLocaleString('id-ID')}</p>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-1/3 py-4 rounded-xl font-bold border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                    >
                      Kembali
                    </button>
                    <button 
                      onClick={finalizeBooking}
                      className="w-2/3 py-4 rounded-xl font-bold bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">fact_check</span>
                      Saya Sudah Transfer
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center space-y-6 py-8 animate-in zoom-in-95 fade-in">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner ring-8 ring-emerald-50 max-w-sm">
                    <span className="material-symbols-outlined text-5xl">check_circle</span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Booking Menunggu Konfirmasi!</h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-sm mx-auto">
                    Terima kasih <strong>{formData.name}</strong>. Data booking dan bukti pembayaran DP Anda telah kami terima. Kode Booking: <span className="text-primary font-bold">{bookingCode}</span>
                  </p>

                  <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8 max-w-sm mx-auto animate-in zoom-in-95 duration-500 delay-300">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="material-symbols-outlined text-primary">redeem</span>
                      <h4 className="font-bold text-primary italic">Bonus Voucher "Play & Eat"</h4>
                    </div>
                    <p className="text-xs text-slate-500 mb-4">Gunakan kode di bawah ini untuk mendapatkan <span className="font-bold">Potongan 15%</span> di Rihanna Cafe hari ini!</p>
                    <div className="bg-white border-2 border-dashed border-primary/30 p-3 rounded-lg flex items-center justify-between">
                      <span className="text-lg font-black tracking-widest text-slate-900">{voucherCode}</span>
                      <span className="text-[10px] font-bold text-primary uppercase">Valid Today</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 max-w-sm mx-auto mt-8">
                    <a href={`https://wa.me/628123456789?text=Halo%20Admin%2C%20saya%20sudah%20melakukan%20booking%20lapangan%20di%20HR%20Rihanna.%0A%0ADetail%20Pesanan%3A%0A-%20Nama%3A%20${encodeURIComponent(formData.name)}%0A-%20Kode%20Booking%3A%20${bookingCode}%0A-%20Tanggal%3A%20${encodeURIComponent(formData.date)}%0A-%20Jam%3A%20${encodeURIComponent(formData.startTime)}%20(${formData.duration}%20Jam)%0A-%20Lapangan%3A%20${encodeURIComponent(formData.court)}%0A-%20Total%20Tagihan%3A%20Rp%20${totalPrice.toLocaleString('id-ID')}%0A-%20DP%20Transfer%3A%20Rp%20${dpPrice.toLocaleString('id-ID')}%0A%0A---%0A%0A*Bonus%20Voucher%20Play%20%26%20Eat%20Aktif!*%0AKode%20Voucher%3A%20${voucherCode}%0A%0AMohon%20konfirmasi%20terima%20kasih!`} target="_blank" rel="noopener noreferrer" className="w-full py-4 rounded-xl font-bold bg-[#25D366] text-white hover:brightness-110 flex justify-center items-center gap-2 shadow-lg transition-all">
                      <span className="material-symbols-outlined">chat</span>
                      Konfimasi Manual ke Admin
                    </a>
                    <Link href="/" className="w-full py-4 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                      Kembali ke Beranda
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
