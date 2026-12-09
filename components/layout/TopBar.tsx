
"use client";

import { useEffect, useState } from "react";

export default function TopBar() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();

    const day = today
      .toLocaleDateString("en-US", { weekday: "short" })
      .toUpperCase();

    const month = today
      .toLocaleDateString("en-US", { month: "short" })
      .toUpperCase();

    const year = today.getFullYear();
    const dayNumber = today.getDate();

    function getOrdinal(number: number) {
      if (number >= 11 && number <= 13) return "TH";

      switch (number % 10) {
        case 1:
          return "ST";
        case 2:
          return "ND";
        case 3:
          return "RD";
        default:
          return "TH";
      }
    }

    setDate(
      `${day}, ${month} ${dayNumber}${getOrdinal(dayNumber)}, ${year}`
    );
  }, []);

  return (
    <div className="relative bg-gradient-to-r from-[#0B1235] via-[#111D43] to-[#0B1235] border-b border-[#087BC1]/50">

      <div className="max-w-7xl mx-auto px-6 h-[54px] flex items-center justify-between">

        {/* DATE BADGE */}
        <div className="group inline-flex items-center gap-3">

          {/* Calendar Icon */}
          <div className="w-9 h-9 rounded-lg bg-[#087BC1]/20 border border-[#087BC1]/40 flex items-center justify-center text-[#42D4CE] transition-all duration-300 group-hover:bg-[#087BC1] group-hover:text-white group-hover:scale-105">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="17" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>

          </div>

          {/* Date Text */}
          <div className="flex flex-col justify-center">

            {/* <span className="text-[10px] uppercase tracking-[2px] text-[#8D9BBE] font-semibold leading-tight">
              Today's Date
            </span> */}

            <span className="text-[13px] font-semibold tracking-wide text-white leading-tight mt-1">
              {date || "Loading date..."}
            </span>

          </div>

        </div>

        {/* RIGHT SIDE LABEL */}
        <div className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[2px] text-gray-300 font-medium">

          <span className="w-2 h-2 rounded-full bg-[#35C9B7] shadow-[0_0_8px_#35C9B7] animate-pulse" />

          Technology • Business • Innovation

        </div>

      </div>

    </div>
  );
}
