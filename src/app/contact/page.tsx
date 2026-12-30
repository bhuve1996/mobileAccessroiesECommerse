"use client";

import { useState } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { STORE_LOCATIONS } from "@/data/mock-data";
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/social-icons";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5 space-y-6">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <div className="space-y-1">
        <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">
          Customer Support
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-black dark:text-white">
          Contact VMobile City
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500">
          Need help with sizing, compatibility, custom orders, or tracking? Reach our support desk below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Direct Support Cards */}
        <div className="lg:col-span-5 space-y-3">
          <a
            href="https://wa.me/918586037909?text=Hi%20VMobile%20City%2C%20I%20need%20help%20with%20an%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-[6px] bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
          >
            <WhatsAppIcon className="w-6 h-6 shrink-0" />
            <div>
              <p className="text-sm font-black">WhatsApp Support</p>
              <p className="text-xs text-emerald-100">Chat with us instantly (+91 85860 37909)</p>
            </div>
          </a>

          <div className="p-4 rounded-[6px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-3 text-xs">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-yellow-500 shrink-0" />
              <div>
                <p className="font-bold text-black dark:text-white">Phone Helpline</p>
                <a href="tel:+918586037909" className="text-zinc-500 hover:text-yellow-500">
                  +91 85860 37909 (10:30 AM – 8:30 PM IST)
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-yellow-500 shrink-0" />
              <div>
                <p className="font-bold text-black dark:text-white">Email Support</p>
                <a
                  href="mailto:support@vmobilecity.com"
                  className="text-zinc-500 hover:text-yellow-500"
                >
                  support@vmobilecity.com
                </a>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-[6px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-black dark:text-white">
              Experience Centers
            </h2>
            <div className="space-y-3">
              {STORE_LOCATIONS.map((s) => (
                <div key={s.id} className="text-xs border-b border-zinc-100 dark:border-zinc-900 last:border-0 pb-2.5 last:pb-0">
                  <p className="font-bold text-black dark:text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                    {s.name}
                  </p>
                  <p className="text-zinc-500 mt-0.5 pl-5">{s.address}</p>
                  <p className="text-[11px] text-zinc-400 mt-0.5 pl-5 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {s.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-[6px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 h-fit">
          <h2 className="text-base font-black text-black dark:text-white mb-1">
            Send Us a Message
          </h2>
          <p className="text-xs text-zinc-500 mb-4">
            We typically reply within 2–4 business hours. Looking for order status?{" "}
            <Link href="/orders" className="text-yellow-500 font-bold hover:underline">
              Track My Order →
            </Link>
          </p>

          {submitted ? (
            <div className="p-5 rounded-[6px] bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <p className="font-black text-black dark:text-white">Enquiry Received!</p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Thank you for contacting VMobile City. Our support team will reach out shortly, or message us directly on WhatsApp for instant help.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-yellow-600 dark:text-yellow-400 font-black pt-1"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                    Email or Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com or +91..."
                    className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                  Order ID or Question
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your phone model or order number..."
                  className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
