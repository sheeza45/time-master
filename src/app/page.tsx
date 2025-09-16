"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (num: number) => (num < 10 ? "0" + num : num);

  return (
    <div
      className="h-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <div className="bg-black/70 p-10 rounded-2xl text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-6">⏰ Digital Clock</h1>
        <p className="text-6xl font-mono">
          {formatTime(time.getHours())} : {formatTime(time.getMinutes())} : {formatTime(time.getSeconds())}
        </p>
        <p className="mt-4 text-lg">
          {time.toDateString()}
        </p>
      </div>
    </div>
  );
}
