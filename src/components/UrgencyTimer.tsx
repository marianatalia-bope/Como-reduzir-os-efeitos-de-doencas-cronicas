import React, { useState, useEffect } from 'react';
import { Timer as TimerIcon } from 'lucide-react';

export default function UrgencyTimer() {
  // Let's set a 15-minute countdown that persists in localStorage to feel highly realistic and urgent!
  const STORAGE_KEY = 'vida_plena_timer_target';
  const COUNTDOWN_DURATION_MS = 15 * 60 * 1000; // 15 minutes

  const [timeLeft, setTimeLeft] = useState<number>(COUNTDOWN_DURATION_MS);

  useEffect(() => {
    let targetTime = localStorage.getItem(STORAGE_KEY);
    const now = Date.now();

    if (!targetTime) {
      const newTarget = now + COUNTDOWN_DURATION_MS;
      localStorage.setItem(STORAGE_KEY, newTarget.toString());
      targetTime = newTarget.toString();
    }

    const targetTimestamp = parseInt(targetTime, 10);

    const updateTimer = () => {
      const currentNow = Date.now();
      const difference = targetTimestamp - currentNow;

      if (difference <= 0) {
        // Reset timer when it reaches 0 so the user always sees a running timer (standard evergreen countdown pattern)
        const resetTarget = Date.now() + COUNTDOWN_DURATION_MS;
        localStorage.setItem(STORAGE_KEY, resetTarget.toString());
        setTimeLeft(COUNTDOWN_DURATION_MS);
      } else {
        setTimeLeft(difference);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const minStr = minutes.toString().padStart(2, '0');
    const secStr = seconds.toString().padStart(2, '0');

    return { minutes: minStr, seconds: secStr };
  };

  const { minutes, seconds } = formatTime(timeLeft);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-red-50 border border-red-100 rounded-2xl max-w-sm mx-auto shadow-sm">
      <div className="flex items-center gap-2 mb-2 text-red-700">
        <TimerIcon className="h-4 w-4 animate-pulse" />
        <span className="text-xs font-extrabold uppercase tracking-wider">A oferta promocional expira em:</span>
      </div>
      
      <div className="flex gap-2 items-center">
        {/* Minutes Card */}
        <div className="flex flex-col items-center">
          <div className="bg-slate-900 text-white font-mono text-2xl font-black px-3.5 py-1.5 rounded-lg shadow-inner min-w-[50px] text-center">
            {minutes}
          </div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-1 font-bold">Minutos</span>
        </div>

        <span className="text-xl font-bold text-slate-400 mb-4">:</span>

        {/* Seconds Card */}
        <div className="flex flex-col items-center">
          <div className="bg-slate-900 text-white font-mono text-2xl font-black px-3.5 py-1.5 rounded-lg shadow-inner min-w-[50px] text-center">
            {seconds}
          </div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-1 font-bold">Segundos</span>
        </div>
      </div>
    </div>
  );
}
