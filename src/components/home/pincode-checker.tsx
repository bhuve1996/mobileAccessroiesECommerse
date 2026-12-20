"use client";

import { useState } from "react";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";

export function PincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [checked, setChecked] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length >= 6) setChecked(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6">
      <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
            <MapPin className="w-3.5 h-3.5" />
            Pan-India Express
          </div>
          <h2 className="text-lg sm:text-xl font-black text-black dark:text-white">
            Check 24-48hr Express Delivery in Your City
          </h2>
          <p className="text-xs text-zinc-500">
            27,000+ PIN codes serviceable across India
          </p>
        </div>

        <div className="w-full md:w-auto md:min-w-[360px]">
          <form onSubmit={handleCheck} className="flex gap-2">
            <input
              type="text"
              maxLength={6}
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value);
                setChecked(false);
              }}
              placeholder="Enter 6-digit PIN code (e.g. 110001)"
              className="flex-1 text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm shrink-0 flex items-center gap-1.5 transition"
            >
              <span>Check</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <div className="flex items-center gap-2 mt-2.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {checked
                ? `Express 24-48hr delivery available for ${pincode}!`
                : "Prepaid UPI / Razorpay + Multi-Store Pickup available"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
