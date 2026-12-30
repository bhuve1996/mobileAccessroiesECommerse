export const instant = false;

import Link from "next/link";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ShieldCheck, ArrowRight } from "lucide-react";

const POLICIES: Record<
  string,
  {
    title: string;
    subtitle: string;
    points: { heading: string; body: string }[];
  }
> = {
  shipping: {
    title: "Shipping Policy",
    subtitle: "Pan-India Express Dispatch & Delivery Timelines",
    points: [
      {
        heading: "1. Dispatch Time",
        body: "All prepaid orders placed before 4:00 PM IST are packed and dispatched within 24 hours (Monday to Saturday). Customised phone covers take 24–48 hours for UV printing and quality curing.",
      },
      {
        heading: "2. Delivery Timeline & Charges",
        body: "Orders ₹500+ qualify for FREE Pan-India Shipping. Standard prepaid delivery takes 2–4 working days in metro cities and 4–6 working days across the rest of India.",
      },
      {
        heading: "3. Live Tracking",
        body: "Once shipped, your tracking link is sent via WhatsApp and email, and can also be checked anytime on our Track My Order page.",
      },
    ],
  },
  "refund-return": {
    title: "Refund & Return Policy",
    subtitle: "7-Day Hassle-Free Replacement & Refund Coverage",
    points: [
      {
        heading: "1. 7-Day Replacement Window",
        body: "Received a damaged, defective, or incorrect model item? Share a short unboxing photo/video on WhatsApp (+91 85860 37909) or support@vmobilecity.com within 7 days of delivery for an instant free replacement.",
      },
      {
        heading: "2. Refund Processing",
        body: "Approved refunds are credited back to your original UPI / Razorpay / card payment method within 3–5 business days.",
      },
      {
        heading: "3. Customised Products",
        body: "Custom printed cases crafted from user artwork are eligible for free replacement if there is a print defect, transit damage, or wrong phone model sent.",
      },
    ],
  },
  cancellation: {
    title: "Cancellation Policy",
    subtitle: "Modifying or Cancelling an Order Before Dispatch",
    points: [
      {
        heading: "1. Standard Orders",
        body: "Orders can be cancelled or modified within 2 hours of placement (before warehouse dispatch) by messaging our WhatsApp support desk with your Order ID.",
      },
      {
        heading: "2. Custom Case Orders",
        body: "Custom printed orders enter UV production immediately after confirmation and cannot be cancelled once printing has started.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "How VMobile City Protects Your Personal Data",
    points: [
      {
        heading: "1. Information We Collect",
        body: "We collect only the name, shipping address, phone number, email, and uploaded custom-case media required to process your order and deliver updates.",
      },
      {
        heading: "2. Payment Security",
        body: "All transactions are encrypted and processed securely through Razorpay & UPI payment gateways. VMobile City does not store raw card numbers or CVV details.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Store Terms of Use — www.vmobilecity.com",
    points: [
      {
        heading: "1. Pricing & Prepaid Policy",
        body: "All product prices listed on VMobile City (www.vmobilecity.com) are inclusive of applicable GST. Bundle discounts and coupon codes apply automatically at checkout as configured.",
      },
      {
        heading: "2. Custom Artwork Rights",
        body: "By uploading photos or artwork to Custom Designs, you confirm you own or have permission to print that artwork for personal use.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export default async function PolicyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug] || POLICIES["shipping"];

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-5 space-y-5">
      <Breadcrumbs items={[{ label: policy.title }]} />

      <div className="max-w-4xl space-y-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">
            VMobile City Policies
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-black dark:text-white mt-1">
            {policy.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">{policy.subtitle}</p>
        </div>

        <div className="p-5 sm:p-7 rounded-[6px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-4">
          {policy.points.map((pt) => (
            <div key={pt.heading} className="space-y-1">
              <h2 className="text-sm sm:text-base font-black text-black dark:text-white">
                {pt.heading}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {pt.body}
              </p>
            </div>
          ))}

          <div className="p-3.5 rounded-[4px] bg-yellow-400/15 border border-yellow-400/40 flex items-center justify-between flex-wrap gap-3 pt-4">
            <div className="flex items-center gap-2 text-xs font-bold text-black dark:text-zinc-200">
              <ShieldCheck className="w-4 h-4 text-yellow-500 shrink-0" />
              <span>Need instant help? Contact +91 85860 37909 or support@vmobilecity.com</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-yellow-400 text-black text-xs font-black"
            >
              Contact Support <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(POLICIES).map(([key, item]) => (
            <Link
              key={key}
              href={`/policies/${key}`}
              className={`px-3 py-1.5 rounded-[4px] text-xs font-bold border transition-colors ${
                key === slug
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-yellow-400"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
