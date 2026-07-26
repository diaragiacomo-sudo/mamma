import { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      let nextChristmas = new Date(now.getFullYear(), 11, 25); // Month is 0-indexed, so 11 is December
      
      if (now > nextChristmas) {
        nextChristmas = new Date(now.getFullYear() + 1, 11, 25);
      }

      setTimeLeft({
        days: differenceInDays(nextChristmas, now),
        hours: differenceInHours(nextChristmas, now) % 24,
        minutes: differenceInMinutes(nextChristmas, now) % 60,
        seconds: differenceInSeconds(nextChristmas, now) % 60,
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col items-center">
      <div className="bg-[#c53030] text-white font-bold text-sm w-full py-3 flex items-center justify-center space-x-2">
        <span className="text-xl">🎄</span>
        <span>Countdown al prossimo Natale</span>
      </div>
      
      <div className="flex justify-between w-full px-6 py-8">
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black text-[#15803d]">{String(timeLeft.days).padStart(3, '0')}</span>
          <span className="text-[10px] font-bold text-[#0f172a] mt-1 tracking-widest">GIORNI</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black text-[#15803d]">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-[10px] font-bold text-[#0f172a] mt-1 tracking-widest">ORE</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black text-[#15803d]">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-[10px] font-bold text-[#0f172a] mt-1 tracking-widest">MINUTI</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black text-[#15803d]">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="text-[10px] font-bold text-[#0f172a] mt-1 tracking-widest">SECONDI</span>
        </div>
      </div>

      <div className="flex items-center space-x-3 w-full px-6 pb-6">
        <button className="flex-1 bg-[#475E54] hover:bg-[#34463e] text-white font-bold py-2.5 rounded-full transition-colors shadow-md text-sm">
          Non vediamo l'ora!
        </button>
        <div className="bg-[#fef08a] p-2 rounded-lg shadow-sm border border-yellow-200">
          <span className="text-2xl block">🎁</span>
        </div>
      </div>
    </div>
  );
}
