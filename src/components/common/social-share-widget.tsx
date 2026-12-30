"use client";

import { useEffect, useState } from "react";
import { Share2, Send, Globe, Link2, Check, X } from "lucide-react";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/common/social-icons";

export function SocialShareWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const shareTitle = "VMobile City - Premium Mobile Covers, Screenguards & Accessories";
  const shareText =
    "Check out VMobile City (www.vmobilecity.com) for MagSafe anti-yellowing covers, 9H tempered glass & wireless gear! Use code INDIAFIRST for 10% off: ";
  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "https://www.vmobilecity.com";

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareOptions = [
    {
      name: "WhatsApp",
      icon: WhatsAppIcon,
      color: "bg-[#25D366] text-white hover:bg-[#20bd5a]",
      action: () => {
        window.open(
          `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + shareUrl)}`,
          "_blank"
        );
      },
    },
    {
      name: "Telegram",
      icon: Send,
      color: "bg-[#229ED9] text-white hover:bg-[#1e8ec3]",
      action: () => {
        window.open(
          `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
          "_blank"
        );
      },
    },
    {
      name: "X",
      icon: Globe,
      color: "bg-black dark:bg-white dark:text-black text-white hover:opacity-90",
      action: () => {
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}&via=vmobilecity`,
          "_blank"
        );
      },
    },
  ];

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-40">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Share VMobile City"
        aria-expanded={isOpen}
        className="w-11 h-11 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black border border-black/20 shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Share VMobile City options"
          className="absolute bottom-14 right-0 w-72 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] shadow-2xl p-4 animate-fade-up"
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <h4 className="text-xs font-black text-black dark:text-white">
                Share VMobile City
              </h4>
              <p className="text-[10px] text-zinc-500">www.vmobilecity.com</p>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-[4px] bg-yellow-400 text-black">
              10% Off
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-3">
            {shareOptions.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.name}
                  onClick={opt.action}
                  className={`flex flex-col items-center justify-center py-2 px-2 rounded-[4px] text-[11px] font-bold transition shadow-xs ${opt.color}`}
                >
                  <Icon className="w-4 h-4 mb-1" />
                  <span>{opt.name}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 mb-3">
            <a
              href="https://www.instagram.com/vmobilecity?jplx=MXJvc2ZxcmJmNzIxaw=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-1.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 hover:border-yellow-400 border border-zinc-200 dark:border-zinc-800 text-[11px] font-bold"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              Instagram
            </a>
            <a
              href="https://youtube.com/@vmobilecity?si=jMd3KIYwaObf4e7C"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-1.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 hover:border-red-500 border border-zinc-200 dark:border-zinc-800 text-[11px] font-bold"
            >
              <YouTubeIcon className="w-3.5 h-3.5" />
              YouTube
            </a>
          </div>

          <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-1.5">
            <input
              type="text"
              aria-label="Share URL"
              readOnly
              value={shareUrl}
              className="flex-1 text-[11px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-[4px] px-2.5 py-1.5 text-zinc-600 dark:text-zinc-300 truncate"
            />
            <button
              onClick={handleCopyLink}
              aria-label="Copy link"
              className="px-3 py-1.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black shrink-0 flex items-center gap-1 transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
