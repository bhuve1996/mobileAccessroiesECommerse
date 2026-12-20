"use client";

import { useState } from "react";
import { Upload, Type, Smartphone, ShoppingBag, Palette, RotateCw } from "lucide-react";
import { BRANDS } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

export default function DesignYourCasePage() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const allModels = BRANDS.flatMap((b) => b.models);
  const [selectedModel, setSelectedModel] = useState(allModels[0] || "iPhone 16 Pro Max");
  const [caseColor, setCaseColor] = useState("#0a0a0a");
  const [customText, setCustomText] = useState("SASTACOVER");
  const [textColor, setTextColor] = useState("#facc15");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageZoom, setImageZoom] = useState(1);
  const [imageFit, setImageFit] = useState<"cover" | "contain">("cover");
  const [imageRotation, setImageRotation] = useState(0);
  const [showMagsafe, setShowMagsafe] = useState(true);
  const [fontStyle, setFontStyle] = useState<"sans" | "mono" | "serif">("sans");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAddCustomCase = () => {
    addItem({
      productId: `custom-${Date.now()}`,
      title: `Customised Case (${customText || "Photo"})`,
      price: 299,
      mrp: 599,
      image:
        uploadedImage ||
        "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80",
      selectedModel,
    });
    openCart();
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-5">
      <Breadcrumbs items={[{ label: "Design Your Case" }]} />
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-black text-xs font-black mb-2">
          <Palette className="w-3.5 h-3.5" />
          CUSTOM CASE STUDIO
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-black dark:text-white">
          Design Your Own Phone Case
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500">
          Pick your model, upload a photo, add custom text, and preview live. ₹299 only!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Live Case Preview */}
        <div className="flex justify-center p-8 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
          <div
            className="relative w-56 h-[420px] rounded-[40px] border-[6px] border-zinc-800 shadow-2xl overflow-hidden flex items-center justify-center"
            style={{ backgroundColor: caseColor }}
          >
            {/* Camera Bump */}
            <div className="absolute top-4 left-4 w-16 h-16 rounded-2xl bg-black/80 border border-zinc-700 z-20 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-600" />
            </div>

            {uploadedImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={uploadedImage}
                alt="Custom upload"
                className="absolute inset-0 w-full h-full transition-transform duration-150"
                style={{
                  objectFit: imageFit,
                  transform: `scale(${imageZoom}) rotate(${imageRotation}deg)`,
                }}
              />
            )}

            {showMagsafe && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
                <div className="w-24 h-24 rounded-full border-4 border-white/40 flex items-center justify-center">
                  <div className="w-1.5 h-6 bg-white/40 rounded-full translate-y-14" />
                </div>
              </div>
            )}

            {customText && (
              <span
                className={`relative z-20 font-black text-xl tracking-widest text-center px-4 drop-shadow-md break-words ${
                  fontStyle === "mono" ? "font-mono" : fontStyle === "serif" ? "font-serif" : "font-sans"
                }`}
                style={{ color: textColor }}
              >
                {customText}
              </span>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="text-xs font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 mb-2">
              <Smartphone className="w-3.5 h-3.5" /> 1. Select Phone Model
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-bold"
            >
              {allModels.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 mb-2">
              <Upload className="w-3.5 h-3.5" /> 2. Upload Photo (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-yellow-400 file:text-black file:font-black cursor-pointer"
            />
            {uploadedImage && (
              <div className="mt-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-zinc-600 dark:text-zinc-300">
                    Image Fit
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setImageFit("cover")}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${
                        imageFit === "cover"
                          ? "bg-yellow-400 text-black"
                          : "bg-white dark:bg-zinc-800 text-zinc-500"
                      }`}
                    >
                      Fill Cover
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageFit("contain")}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${
                        imageFit === "contain"
                          ? "bg-yellow-400 text-black"
                          : "bg-white dark:bg-zinc-800 text-zinc-500"
                      }`}
                    >
                      Fit Image
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageRotation((r) => (r + 90) % 360)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-black bg-black dark:bg-white text-yellow-400 dark:text-black inline-flex items-center gap-1"
                    >
                      <RotateCw className="w-3 h-3" />
                      Rotate ({imageRotation}°)
                    </button>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-zinc-600 dark:text-zinc-300 mb-1">
                    <span>Zoom</span>
                    <span>{Math.round(imageZoom * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.5}
                    step={0.1}
                    value={imageZoom}
                    onChange={(e) => setImageZoom(Number(e.target.value))}
                    className="w-full accent-yellow-400 touch-none"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 mb-2">
              <Type className="w-3.5 h-3.5" /> 3. Custom Text
            </label>
            <input
              type="text"
              maxLength={18}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Enter your name or quote"
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-bold"
            />
            <div className="flex items-center justify-between gap-2 mt-2">
              <div className="flex gap-1.5">
                {(["sans", "mono", "serif"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFontStyle(f)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-black capitalize ${
                      fontStyle === f
                        ? "bg-yellow-400 text-black"
                        : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowMagsafe(!showMagsafe)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${
                  showMagsafe
                    ? "bg-black dark:bg-white text-yellow-400 dark:text-black"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"
                }`}
              >
                MagSafe Ring: {showMagsafe ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-500 mb-1.5">
                Case Background
              </label>
              <div className="flex gap-2">
                {["#0a0a0a", "#facc15", "#ffffff", "#dc2626"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCaseColor(c)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      caseColor === c ? "border-yellow-500 scale-110" : "border-zinc-300"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-500 mb-1.5">
                Text Color
              </label>
              <div className="flex gap-2">
                {["#facc15", "#ffffff", "#0a0a0a"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setTextColor(c)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      textColor === c ? "border-yellow-500 scale-110" : "border-zinc-300"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleAddCustomCase}
            className="w-full py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Add Custom Case to Cart — ₹299
          </button>
        </div>
      </div>
    </div>
  );
}
