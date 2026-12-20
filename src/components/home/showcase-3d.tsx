"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Rotate3d } from "lucide-react";

const FINISHES = [
  { name: "Matte Black", bg: "bg-zinc-900", border: "border-zinc-700", ring: "border-yellow-400/70" },
  { name: "Electric Yellow", bg: "bg-yellow-400", border: "border-yellow-300", ring: "border-black/60" },
  { name: "Crystal Clear", bg: "bg-white/15 backdrop-blur-md", border: "border-white/40", ring: "border-white/70" },
];

export function Showcase3D() {
  const [tilt, setTilt] = useState({ x: -8, y: 14 });
  const [finishIdx, setFinishIdx] = useState(0);
  const finish = FINISHES[finishIdx];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 28, y: px * 32 });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (touch.clientX - rect.left) / rect.width - 0.5;
    const py = (touch.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 28, y: px * 32 });
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8">
      <div className="rounded-3xl bg-gradient-to-br from-zinc-950 via-black to-zinc-900 border border-zinc-800 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center overflow-hidden">
        {/* Left Info */}
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-black text-[11px] font-black uppercase tracking-wider">
            <Rotate3d className="w-3.5 h-3.5" />
            3D Interactive Preview
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            Tilt &amp; Inspect Our{" "}
            <span className="text-yellow-400">MagSafe Armour</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
            Move your mouse or swipe on the 3D case to inspect the raised camera bezel, N52 magnetic ring, and shockproof bumper.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {FINISHES.map((f, idx) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setFinishIdx(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${
                  finishIdx === idx
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-yellow-400"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/product/magsafe-anti-yellowing-iphone-17-pro"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs sm:text-sm transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Shop This Case — ₹180
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right 3D Interactive Case */}
        <div
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: -8, y: 14 })}
          onTouchMove={handleTouchMove}
          className="flex items-center justify-center py-6 touch-none cursor-grab active:cursor-grabbing"
          style={{ perspective: "1000px" }}
        >
          <div
            className={`relative w-48 sm:w-56 h-[360px] sm:h-[400px] rounded-[40px] border-[6px] ${finish.bg} ${finish.border} shadow-[0_25px_60px_rgba(250,204,21,0.22)] transition-transform duration-150 ease-out flex items-center justify-center`}
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Camera Bump */}
            <div
              className="absolute top-4 left-4 w-16 h-16 rounded-2xl bg-black/90 border border-zinc-700 flex items-center justify-center shadow-lg"
              style={{ transform: "translateZ(18px)" }}
            >
              <div className="grid grid-cols-2 gap-1.5">
                <div className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-600" />
                <div className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-600" />
                <div className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-600" />
              </div>
            </div>

            {/* MagSafe Ring */}
            <div
              className={`w-24 h-24 rounded-full border-[5px] ${finish.ring} flex items-center justify-center`}
              style={{ transform: "translateZ(12px)" }}
            >
              <div className={`w-1.5 h-6 rounded-full translate-y-14 ${finish.ring} border-2`} />
            </div>

            {/* Brand Stamp */}
            <span
              className="absolute bottom-5 text-[10px] font-black tracking-[0.25em] text-zinc-400"
              style={{ transform: "translateZ(10px)" }}
            >
              SASTACOVER
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
