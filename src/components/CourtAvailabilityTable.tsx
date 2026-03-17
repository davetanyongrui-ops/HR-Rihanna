"use client";

import { useState, useEffect } from "react";

type Booking = {
  court: string;
  date: string;
  time: string;
  duration: number;
  status: string;
};

export default function CourtAvailabilityTable() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [today, setToday] = useState("");

  useEffect(() => {
    // Set today's date in YYYY-MM-DD format
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    setToday(dateStr);

    // Load bookings from localStorage
    const savedBookings = localStorage.getItem("hr_rihanna_bookings");
    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch (e) {
        console.error("Failed to parse bookings", e);
      }
    }
  }, []);

  const timeSlots = [
    { label: "08:00 - 10:00", start: 8, duration: 2 },
    { label: "10:00 - 12:00", start: 10, duration: 2 },
    { label: "14:00 - 16:00", start: 14, duration: 2 },
    { label: "16:00 - 18:00", start: 16, duration: 2 },
  ];

  const courts = ["Court 1", "Court 2", "Court 3"];

  const isSlotBooked = (court: string, slotStart: number, slotDuration: number) => {
    return bookings.some(b => {
      if (b.court !== court || b.date !== today) return false;
      
      const bStart = parseInt(b.time.split(":")[0]);
      const bEnd = bStart + b.duration;
      const slotEnd = slotStart + slotDuration;

      // Check for overlap between slot [slotStart, slotEnd) and booking [bStart, bEnd)
      return Math.max(slotStart, bStart) < Math.min(slotEnd, bEnd);
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-slate-400 text-xs uppercase tracking-wider">
            <th className="pb-4 pr-4">Jam Operasional</th>
            {courts.map(court => (
              <th key={court} className="pb-4 px-4 text-center">{court}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {timeSlots.map(slot => (
            <tr key={slot.label}>
              <td className="py-4 font-bold">{slot.label}</td>
              {courts.map(court => {
                const booked = isSlotBooked(court, slot.start, slot.duration);
                return (
                  <td key={court} className="py-2 px-2">
                    {booked ? (
                      <button className="w-full py-3 bg-slate-100 text-slate-400 rounded font-bold cursor-not-allowed">
                        Terisi
                      </button>
                    ) : (
                      <button className="w-full py-3 bg-emerald-50 text-emerald-600 rounded font-bold hover:bg-emerald-100 transition-colors">
                        Tersedia
                      </button>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
