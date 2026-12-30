"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, MessageCircle, Smartphone, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [method, setMethod] = useState<"email" | "whatsapp" | "sms">("email");
  const [identifier, setIdentifier] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length < 4) return;
    localStorage.setItem("vmobilecity_user", identifier);
    router.push("/checkout");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-6 space-y-5 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-black dark:text-white">
            Login / Sign Up
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Fastest &amp; cheapest OTP login via Email, WhatsApp, or SMS
          </p>
        </div>

        <div role="tablist" aria-label="Login method" className="grid grid-cols-3 gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={method === "email"}
            onClick={() => setMethod("email")}
            className={`py-2 rounded-[4px] text-xs font-black flex items-center justify-center gap-1 border ${
              method === "email"
                ? "bg-yellow-400 text-black border-yellow-400"
                : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
            }`}
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Email
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={method === "whatsapp"}
            onClick={() => setMethod("whatsapp")}
            className={`py-2 rounded-[4px] text-xs font-black flex items-center justify-center gap-1 border ${
              method === "whatsapp"
                ? "bg-yellow-400 text-black border-yellow-400"
                : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> WhatsApp
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={method === "sms"}
            onClick={() => setMethod("sms")}
            className={`py-2 rounded-[4px] text-xs font-black flex items-center justify-center gap-1 border ${
              method === "sms"
                ? "bg-yellow-400 text-black border-yellow-400"
                : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" /> SMS
          </button>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-3">
            <input
              required
              aria-label={method === "email" ? "Email address" : "10-digit mobile number"}
              type={method === "email" ? "email" : "tel"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={
                method === "email" ? "Enter your Gmail / Email" : "Enter 10-digit mobile number"
              }
              className="w-full px-4 py-3 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-[4px] bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black font-black text-sm flex items-center justify-center gap-2"
            >
              Send OTP <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-3">
            <p className="text-xs text-emerald-600 font-bold">
              OTP sent to {identifier} (use any 4+ digits for demo)
            </p>
            <input
              required
              aria-label="4-digit OTP code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 4-digit OTP"
              className="w-full px-4 py-3 rounded-[4px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-[4px] bg-yellow-400 text-black font-black text-sm"
            >
              Verify &amp; Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
