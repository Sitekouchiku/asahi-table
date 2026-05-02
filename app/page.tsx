"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    // ターゲット日時：2027年5月3日 09:00:00
    const targetDate = new Date("2027-05-03T09:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      // 時間計算のロジック
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    // 初回実行と1秒ごとの更新
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  // ゼロ埋め表示（09:05のような表記）のための関数
  const formatNum = (num: number) => String(num).padStart(2, "0");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="card-asahi max-w-2xl w-full py-16 px-4 md:px-12 text-center shadow-2xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-12 border-none p-0 text-asahi-red tracking-widest">
          旭卓
        </h1>

        <p className="text-lg md:text-xl mb-6 text-gray-600 font-medium tracking-tight">
          始動まであと
        </p>

        {/* カウントダウンエリア */}
        <div className="flex flex-col items-center gap-4 mb-12">
          {/* 日数と時間の大きな表示 */}
          <div className="flex items-baseline gap-2">
            <span className="text-7xl md:text-9xl font-black text-asahi-orange">
              {timeLeft ? timeLeft.days : "--"}
            </span>
            <span className="text-2xl font-bold text-gray-500 mr-4">日</span>
            <span className="text-5xl md:text-7xl font-bold text-asahi-orange">
              {timeLeft ? formatNum(timeLeft.hours) : "--"}
            </span>
            <span className="text-xl font-bold text-gray-500">時間</span>
          </div>

          {/* 分：秒の表示 */}
          <div className="text-4xl md:text-5xl font-mono font-bold text-asahi-yellow bg-gray-50 px-6 py-2 rounded-lg border border-gray-100">
            {timeLeft ? `${formatNum(timeLeft.minutes)}:${formatNum(timeLeft.seconds)}` : "--:--"}
          </div>
        </div>

        <p className="text-gray-500 font-serif italic mb-10">
          2027.05.03 09:00 OPENING
        </p>

        <div className="flex justify-center">
          <button className="btn-asahi scale-110 hover:scale-115 duration-300">
            旭卓の案内を見る
          </button>
        </div>
      </div>
      
      <p className="mt-8 text-sm text-asahi-orange/60 tracking-widest">
        ESTABLISHED 2026
      </p>
    </main>
  );
}