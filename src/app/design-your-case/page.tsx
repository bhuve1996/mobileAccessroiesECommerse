"use client";

import { useRef, useState } from "react";
import {
  Upload,
  Type,
  Smartphone,
  ShoppingBag,
  Palette,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Move,
  Sticker,
  Check,
  RefreshCw,
} from "lucide-react";
import { BRANDS } from "@/data/mock-data";
import { useCartStore } from "@/lib/cart-store";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

type ToolTab = "model" | "photo" | "text" | "color" | "stickers";

const STICKER_PRESETS = ["🔥", "⚡", "👑", "💛", "🖤", "🚀", "✨", "🇮🇳"];

export default function DesignYourCasePage() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const allModels = BRANDS.flatMap((b) => b.models);
  const [activeTool, setActiveTool] = useState<ToolTab>("photo");
  const [selectedModel, setSelectedModel] = useState(allModels[0] || "iPhone 17 Pro Max");
  const [caseColor, setCaseColor] = useState("#0a0a0a");
  const [customText, setCustomText] = useState("SASTACOVER");
  const [textColor, setTextColor] = useState("#facc15");
  const [textSize, setTextSize] = useState(18);
  const [fontStyle, setFontStyle] = useState<"sans" | "mono" | "serif">("sans");
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);
  const [showMagsafe, setShowMagsafe] = useState(true);

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageZoom, setImageZoom] = useState(1);
  const [imageFit, setImageFit] = useState<"cover" | "contain">("cover");
  const [imageRotation, setImageRotation] = useState(0);

  // Finger-friendly 2D drag positions (px offset from center)
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });
  const [textPos, setTextPos] = useState({ x: 0, y: 70 });
  const [draggingTarget, setDraggingTarget] = useState<"image" | "text" | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number }>({
    x: 0,
    y: 0,
    origX: 0,
    origY: 0,
  });
  const pinchRef = useRef<{
    dist: number;
    angle: number;
    origZoom: number;
    origRot: number;
  } | null>(null);

  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
      setImgPos({ x: 0, y: 0 });
    };
    reader.readAsDataURL(file);
  };

  const startDrag = (target: "image" | "text", e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDraggingTarget(target);
    const orig = target === "image" ? imgPos : textPos;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: orig.x,
      origY: orig.y,
    };
  };

  const onDrag = (e: React.PointerEvent) => {
    if (!draggingTarget) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const next = {
      x: Math.max(-90, Math.min(90, dragStartRef.current.origX + dx)),
      y: Math.max(-160, Math.min(160, dragStartRef.current.origY + dy)),
    };
    if (draggingTarget === "image") setImgPos(next);
    else setTextPos(next);
  };

  const endDrag = () => {
    setDraggingTarget(null);
  };

  const handleTouchStartCanvas = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      setDraggingTarget(null);
      const [t1, t2] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const angle = (Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180) / Math.PI;
      pinchRef.current = {
        dist,
        angle,
        origZoom: imageZoom,
        origRot: imageRotation,
      };
    }
  };

  const handleTouchMoveCanvas = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const [t1, t2] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const angle = (Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180) / Math.PI;
      const scaleFactor = dist / (pinchRef.current.dist || 1);
      const nextZoom = Math.max(0.5, Math.min(2.5, Number((pinchRef.current.origZoom * scaleFactor).toFixed(2))));
      const angleDelta = angle - pinchRef.current.angle;
      setImageZoom(nextZoom);
      setImageRotation(Math.round(pinchRef.current.origRot + angleDelta));
    }
  };

  const handleTouchEndCanvas = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchRef.current = null;
    }
  };

  const handleReset = () => {
    setImgPos({ x: 0, y: 0 });
    setTextPos({ x: 0, y: 70 });
    setImageZoom(1);
    setImageRotation(0);
    setImageFit("cover");
    setSelectedSticker(null);
  };

  const handleAddCustomCase = () => {
    const summaryParts = [
      `Model: ${selectedModel}`,
      `Bg: ${caseColor}`,
      customText ? `Text: "${customText}" (${fontStyle})` : null,
      uploadedImage ? `Photo (${Math.round(imageZoom * 100)}%, ${imageRotation}°)` : null,
      selectedSticker ? `Sticker: ${selectedSticker}` : null,
      showMagsafe ? "MagSafe Ring" : "No Ring",
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      productId: `custom-${Date.now()}`,
      title: `Custom 2D Case — ${customText || "Custom Print"}`,
      price: 299,
      mrp: 599,
      image: uploadedImage || "/images/products/custom-cases.jpg",
      selectedModel,
      customDetails: summaryParts,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
    openCart();
  };

  const tools: { id: ToolTab; label: string; icon: typeof Upload }[] = [
    { id: "model", label: "Model", icon: Smartphone },
    { id: "photo", label: "Photo", icon: Upload },
    { id: "text", label: "Text", icon: Type },
    { id: "color", label: "Color", icon: Palette },
    { id: "stickers", label: "Stickers", icon: Sticker },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-4 space-y-4">
      <Breadcrumbs items={[{ label: "Customize Case" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-lg sm:text-2xl font-black text-black dark:text-white">
            Design Your Case (2D Studio)
          </h1>
          <p className="text-[11px] sm:text-xs text-zinc-500">
            Drag photo or text with your finger to position · Custom print ₹299
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="w-fit inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold hover:border-yellow-400"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Canvas
        </button>
      </div>

      {/* Horizontal Tool Navigation Bar (VMobileCity style) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] text-xs font-black border transition-colors ${
                active
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-yellow-400"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tool.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* 2D Interactive Touch Canvas */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-5 bg-zinc-100 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800">
          <div
            className="relative w-52 h-[390px] rounded-[34px] border-[5px] border-zinc-800 shadow-xl overflow-hidden flex items-center justify-center select-none touch-none"
            style={{ backgroundColor: caseColor }}
            onPointerMove={onDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onTouchStart={handleTouchStartCanvas}
            onTouchMove={handleTouchMoveCanvas}
            onTouchEnd={handleTouchEndCanvas}
          >
            {/* Camera Cutout */}
            <div className="pointer-events-none absolute top-3.5 left-3.5 w-14 h-14 rounded-xl bg-black/90 border border-zinc-700 z-30 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1">
                <div className="w-3.5 h-3.5 rounded-full bg-zinc-800 border border-zinc-600" />
                <div className="w-3.5 h-3.5 rounded-full bg-zinc-800 border border-zinc-600" />
                <div className="w-3.5 h-3.5 rounded-full bg-zinc-800 border border-zinc-600" />
              </div>
            </div>

            {/* Draggable Photo Layer */}
            {uploadedImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={uploadedImage}
                alt="Custom upload"
                onPointerDown={(e) => startDrag("image", e)}
                className="absolute inset-0 w-full h-full cursor-move touch-none z-10"
                style={{
                  objectFit: imageFit,
                  transform: `translate(${imgPos.x}px, ${imgPos.y}px) scale(${imageZoom}) rotate(${imageRotation}deg)`,
                }}
              />
            )}

            {/* MagSafe Ring Guide */}
            {showMagsafe && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                <div className="w-20 h-20 rounded-full border-4 border-white/35 flex items-center justify-center">
                  <div className="w-1 h-5 bg-white/35 rounded-full translate-y-12" />
                </div>
              </div>
            )}

            {/* Sticker */}
            {selectedSticker && (
              <span className="pointer-events-none absolute bottom-12 right-4 text-3xl z-20">
                {selectedSticker}
              </span>
            )}

            {/* Draggable Text Layer */}
            {customText && (
              <div
                onPointerDown={(e) => startDrag("text", e)}
                className={`relative z-30 font-black tracking-wider text-center px-3 py-1 cursor-move touch-none border border-dashed border-transparent hover:border-yellow-400/80 ${
                  fontStyle === "mono" ? "font-mono" : fontStyle === "serif" ? "font-serif" : "font-sans"
                }`}
                style={{
                  color: textColor,
                  fontSize: `${textSize}px`,
                  transform: `translate(${textPos.x}px, ${textPos.y}px)`,
                }}
              >
                {customText}
              </div>
            )}
          </div>

          <p className="mt-2.5 text-[11px] font-bold text-zinc-500 flex items-center gap-1 text-center">
            <Move className="w-3 h-3 text-yellow-500 shrink-0" />
            1-finger drag photo/text · 2-finger pinch to zoom &amp; rotate
          </p>
        </div>

        {/* Horizontal Tool Controls + Prominent Add to Cart */}
        <div className="md:col-span-7 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] p-4 sm:p-5 space-y-4">
          {/* Active Tool Panel */}
          {activeTool === "model" && (
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                Select Phone Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-3 py-2.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
              >
                {allModels.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowMagsafe(!showMagsafe)}
                className={`px-3 py-2 rounded-[4px] text-xs font-black border ${
                  showMagsafe
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "border-zinc-300 dark:border-zinc-700 text-zinc-500"
                }`}
              >
                MagSafe Ring Overlay: {showMagsafe ? "ON" : "OFF"}
              </button>
            </div>
          )}

          {activeTool === "photo" && (
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                Upload &amp; Adjust Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-xs file:mr-3 file:py-2 file:px-3.5 file:rounded-[4px] file:border-0 file:bg-yellow-400 file:text-black file:font-black cursor-pointer"
              />
              {/* Horizontal Finger-friendly Image Toolbar */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => setImageFit("cover")}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-black ${
                    imageFit === "cover"
                      ? "bg-yellow-400 text-black"
                      : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"
                  }`}
                >
                  Fill Cover
                </button>
                <button
                  type="button"
                  onClick={() => setImageFit("contain")}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-black ${
                    imageFit === "contain"
                      ? "bg-yellow-400 text-black"
                      : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"
                  }`}
                >
                  Fit Image
                </button>
                <button
                  type="button"
                  onClick={() => setImageZoom((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
                  className="px-3 py-1.5 rounded-[4px] text-xs font-black bg-zinc-100 dark:bg-zinc-900 inline-flex items-center gap-1"
                >
                  <ZoomIn className="w-3.5 h-3.5" /> Zoom+
                </button>
                <button
                  type="button"
                  onClick={() => setImageZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))))}
                  className="px-3 py-1.5 rounded-[4px] text-xs font-black bg-zinc-100 dark:bg-zinc-900 inline-flex items-center gap-1"
                >
                  <ZoomOut className="w-3.5 h-3.5" /> Zoom-
                </button>
                <button
                  type="button"
                  onClick={() => setImageRotation((r) => (r + 90) % 360)}
                  className="px-3 py-1.5 rounded-[4px] text-xs font-black bg-black dark:bg-white text-yellow-400 dark:text-black inline-flex items-center gap-1"
                >
                  <RotateCw className="w-3.5 h-3.5" /> {imageRotation}°
                </button>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.05}
                value={imageZoom}
                onChange={(e) => setImageZoom(Number(e.target.value))}
                className="w-full accent-yellow-400 touch-none"
              />
            </div>
          )}

          {activeTool === "text" && (
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                Text &amp; Font Style
              </label>
              <input
                type="text"
                maxLength={20}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Enter name or quote"
                className="w-full px-3 py-2 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
              />
              <div className="flex flex-wrap items-center gap-2">
                {(["sans", "mono", "serif"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFontStyle(f)}
                    className={`px-3 py-1.5 rounded-[4px] text-xs font-black capitalize ${
                      fontStyle === f
                        ? "bg-yellow-400 text-black"
                        : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"
                    }`}
                  >
                    {f}
                  </button>
                ))}
                {["#facc15", "#ffffff", "#0a0a0a", "#ef4444"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setTextColor(c)}
                    className={`w-7 h-7 rounded-[4px] border-2 ${
                      textColor === c ? "border-yellow-500 scale-110" : "border-zinc-400"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-bold text-zinc-500 mb-1">
                  <span>Text Size</span>
                  <span>{textSize}px</span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={32}
                  value={textSize}
                  onChange={(e) => setTextSize(Number(e.target.value))}
                  className="w-full accent-yellow-400 touch-none"
                />
              </div>
            </div>
          )}

          {activeTool === "color" && (
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                Case Background Color
              </label>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { hex: "#0a0a0a", label: "Matte Black" },
                  { hex: "#facc15", label: "Electric Yellow" },
                  { hex: "#ffffff", label: "Frost White" },
                  { hex: "#dc2626", label: "Crimson" },
                  { hex: "#2563eb", label: "Cobalt" },
                ].map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setCaseColor(c.hex)}
                    className={`px-3 py-2 rounded-[4px] text-xs font-bold border flex items-center gap-2 ${
                      caseColor === c.hex
                        ? "border-yellow-400 bg-yellow-400/15"
                        : "border-zinc-200 dark:border-zinc-800"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-[4px] border border-zinc-400"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTool === "stickers" && (
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                Add Sticker Accent
              </label>
              <div className="flex flex-wrap gap-2">
                {STICKER_PRESETS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedSticker(selectedSticker === st ? null : st)}
                    className={`w-10 h-10 rounded-[4px] text-lg border flex items-center justify-center ${
                      selectedSticker === st
                        ? "border-yellow-400 bg-yellow-400/20"
                        : "border-zinc-200 dark:border-zinc-800"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selected Configuration Summary */}
          <div className="p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-600 dark:text-zinc-300 space-y-0.5">
            <p>
              <strong>Model:</strong> {selectedModel} · <strong>Ring:</strong>{" "}
              {showMagsafe ? "MagSafe" : "None"}
            </p>
            <p>
              <strong>Text:</strong> {customText || "None"} ({fontStyle}) ·{" "}
              <strong>Sticker:</strong> {selectedSticker || "None"}
            </p>
          </div>

          {/* Clearly Visible Add to Cart Button */}
          <button
            type="button"
            onClick={handleAddCustomCase}
            className="w-full py-3.5 rounded-[4px] bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            {addedFeedback ? (
              <>
                <Check className="w-4 h-4" />
                Added Custom Case to Cart!
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add Custom Case to Cart — ₹299
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
