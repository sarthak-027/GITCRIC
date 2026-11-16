'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

interface LiveCounterProps {
  className?: string;
}

export function LiveCounter({ className = '' }: LiveCounterProps) {
  const [count, setCount] = useState(1349986);

  useEffect(() => {
    // Random subtle increment every 4 to 8 seconds to feel live
    const interval = setInterval(() => {
      setCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <div className="flex items-center gap-2.5">
        {/* Pulsing Green Dot */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39d353] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#39d353] shadow-[0_0_8px_#39d353]" />
        </span>

        {/* Counter Number */}
        <span className="font-mono-code font-bold text-sm sm:text-base text-[#e6edf3] tracking-wide">
          {count.toLocaleString()}
        </span>

        {/* Label */}
        <span className="text-xs sm:text-sm text-[#9198a1] font-mono-code">
          cards rated
        </span>
      </div>

      {/* Decorative count underline */}
      <div className="relative w-36 h-2 mt-0.5 opacity-60">
        <Image
          src="/count-underline.svg"
          alt="decorative underline"
          fill
          className="object-contain object-left"
        />
      </div>
    </div>
  );
}
