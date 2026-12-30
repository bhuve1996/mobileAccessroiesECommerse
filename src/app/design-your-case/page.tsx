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
type TextSubTab = "title" | "font" | "color";
type ActiveLayer = "photo" | "text";
type FontStyleKey = "sans" | "mono" | "serif" | "display" | "wide";

const STICKER_PRESETS = ["🔥", "⚡", "👑", "💛", "🖤", "🚀", "✨", "🇮🇳"];

const FONT_OPTIONS: { id: FontStyleKey; label: string; sample: string; className: string }[] = [
  { id: "sans", label: "Modern Sans", sample: "Abc 123", className: "font-sans font-black tracking-wide" },
  { id: "mono", label: "Tech Mono", sample: "ABC_01", className: "font-mono font-bold tracking-wider" },
  { id: "serif", label: "Classic Serif", sample: "Elegance", className: "font-serif font-bold tracking-normal" },
  { id: "display", label: "Sport Italic", sample: "SPEED", className: "font-sans font-black italic tracking-tight uppercase" },
  { id: "wide", label: "Minimal Wide", sample: "V M C", className: "font-sans font-extrabold tracking-[0.25em] uppercase" },
];

const TEXT_COLORS = [
  { name: "Yellow", hex: "#facc15" },
  { name: "White", hex: "#ffffff" },
  { name: "Black", hex: "#0a0a0a" },
  { name: "Red", hex: "#ef4444" },
  { name: "Sky Blue", hex: "#38bdf8" },
  { name: "Emerald", hex: "#10b981" },
  { name: "Hot Pink", hex: "#ec4899" },
  { name: "Orange", hex: "#f97316" },
];

const CASE_COLORS = [
  { hex: "#0a0a0a", label: "Matte Black" },
  { hex: "#facc15", label: "Electric Yellow" },
  { hex: "#ffffff", label: "Frost White" },
  { hex: "#dc2626", label: "Crimson" },
  { hex: "#2563eb", label: "Cobalt" },
  { hex: "#065f46", label: "Forest" },
  { hex: "#3f3f46", label: "Titanium" },
];

export default function DesignYourCasePage() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const allModels = BRANDS.flatMap((b) => b.models);
  const [activeTool, setActiveTool] = useState<ToolTab>("photo");
  const [textSubTab, setTextSubTab] = useState<TextSubTab>("title");
  const [activeLayer, setActiveLayer] = useState<ActiveLayer>("photo");

  const [selectedModel, setSelectedModel] = useState(allModels[0] || "iPhone 17 Pro Max");
  const [caseColor, setCaseColor] = useState("#0a0a0a");
  const [showMagsafe, setShowMagsafe] = useState(true);

  // Text customization state
  const [customText, setCustomText] = useState("VMOBILE CITY");
  const [textColor, setTextColor] = useState("#facc15");
  const [textBg, setTextBg] = useState<"none" | "black" | "yellow">("none");
  const [textSize, setTextSize] = useState(18);
  const [textRotation, setTextRotation] = useState(0);
  const [fontStyle, setFontStyle] = useState<FontStyleKey>("sans");
  const [textPos, setTextPos] = useState({ x: 0, y: 70 });

  // Photo customization state
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageZoom, setImageZoom] = useState(1);
  const [imageFit, setImageFit] = useState<"cover" | "contain">("cover");
  const [imageRotation, setImageRotation] = useState(0);
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });

  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);
  const [draggingTarget, setDraggingTarget] = useState<ActiveLayer | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number }>({
    x: 0,
    y: 0,
    origX: 0,
    origY: 0,
  });
  const pinchRef = useRef<{
    dist: number;
    angle: number;
    target: ActiveLayer;
    origZoom: number;
    origImgRot: number;
    origTextSize: number;
    origTextRot: number;
  } | null>(null);

  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectToolTab = (tab: ToolTab) => {
    setActiveTool(tab);
    if (tab === "photo") setActiveLayer("photo");
    if (tab === "text") setActiveLayer("text");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
      setImgPos({ x: 0, y: 0 });
      setActiveLayer("photo");
    };
    reader.readAsDataURL(file);
  };

  const beginDragForLayer = (target: ActiveLayer, e: React.PointerEvent) => {
    e.stopPropagation();
    if (target === "photo" && !uploadedImage) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setActiveLayer(target);
    setDraggingTarget(target);
    const origin = target === "photo" ? imgPos : textPos;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: origin.x,
      origY: origin.y,
    };
  };

  const handleCanvasPointerDown = (e: React.PointerEvent) => {
    // Route touch/drag on canvas directly to whichever layer is currently active
    const target: ActiveLayer =
      activeLayer === "text" || !uploadedImage ? "text" : "photo";
    if (target === "text" && !customText) return;
    beginDragForLayer(target, e);
  };

  const onDrag = (e: React.PointerEvent) => {
    if (!draggingTarget) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const next = {
      x: Math.max(-95, Math.min(95, dragStartRef.current.origX + dx)),
      y: Math.max(-165, Math.min(165, dragStartRef.current.origY + dy)),
    };
    if (draggingTarget === "photo") setImgPos(next);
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
      const target: ActiveLayer =
        activeLayer === "text" || !uploadedImage ? "text" : "photo";
      pinchRef.current = {
        dist,
        angle,
        target,
        origZoom: imageZoom,
        origImgRot: imageRotation,
        origTextSize: textSize,
        origTextRot: textRotation,
      };
    }
  };

  const handleTouchMoveCanvas = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const [t1, t2] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const angle = (Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180) / Math.PI;
      const scaleFactor = dist / (pinchRef.current.dist || 1);
      const angleDelta = angle - pinchRef.current.angle;

      if (pinchRef.current.target === "text") {
        const nextSize = Math.max(
          10,
          Math.min(46, Math.round(pinchRef.current.origTextSize * scaleFactor))
        );
        setTextSize(nextSize);
        setTextRotation(Math.round(pinchRef.current.origTextRot + angleDelta));
      } else {
        const nextZoom = Math.max(
          0.5,
          Math.min(2.5, Number((pinchRef.current.origZoom * scaleFactor).toFixed(2)))
        );
        setImageZoom(nextZoom);
        setImageRotation(Math.round(pinchRef.current.origImgRot + angleDelta));
      }
    }
  };

  const handleTouchEndCanvas = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchRef.current = null;
    }
  };

  const adjustActiveZoom = (delta: number) => {
    if (activeLayer === "text") {
      setTextSize((s) => Math.max(10, Math.min(46, s + Math.round(delta * 14))));
    } else {
      setImageZoom((z) => Math.max(0.5, Math.min(2.5, Number((z + delta).toFixed(2)))));
    }
  };

  const rotateActiveLayer = () => {
    if (activeLayer === "text") {
      setTextRotation((r) => (r + 15) % 360);
    } else {
      setImageRotation((r) => (r + 90) % 360);
    }
  };

  const handleReset = () => {
    setImgPos({ x: 0, y: 0 });
    setTextPos({ x: 0, y: 70 });
    setImageZoom(1);
    setImageRotation(0);
    setImageFit("cover");
    setTextSize(18);
    setTextRotation(0);
    setTextBg("none");
    setSelectedSticker(null);
  };

  const handleAddCustomCase = () => {
    const summaryParts = [
      `Model: ${selectedModel}`,
      `Bg: ${caseColor}`,
      customText ? `Text: "${customText}" (${fontStyle}, ${textSize}px)` : null,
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

  const activeFontClass =
    FONT_OPTIONS.find((f) => f.id === fontStyle)?.className || "font-sans font-black";

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4 space-y-4">
      <Breadcrumbs items={[{ label: "Customize Case" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-lg sm:text-2xl font-black text-black dark:text-white">
            Design Your Case (2D Studio)
          </h1>
          <p className="text-[11px] sm:text-xs text-zinc-500">
            Select Photo or Text tab, then drag &amp; pinch-to-zoom the active layer · Custom print ₹299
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

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 items-start">
        {/* 2D Interactive Touch Canvas (Top on mobile, Left on desktop) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-4 sm:p-5 bg-zinc-100 dark:bg-zinc-900 rounded-[4px] border border-zinc-200 dark:border-zinc-800 space-y-3">
          {/* Active Touch Target Indicator Switch */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-zinc-950 p-1 rounded-[4px] border border-zinc-200 dark:border-zinc-800 text-[11px]">
            <span className="px-2 text-zinc-500 font-bold">Touch Active:</span>
            <button
              type="button"
              onClick={() => selectToolTab("photo")}
              className={`px-2.5 py-1 rounded-[4px] font-black transition-colors ${
                activeLayer === "photo"
                  ? "bg-yellow-400 text-black"
                  : "text-zinc-500 hover:text-black dark:hover:text-white"
              }`}
            >
              Photo
            </button>
            <button
              type="button"
              onClick={() => selectToolTab("text")}
              className={`px-2.5 py-1 rounded-[4px] font-black transition-colors ${
                activeLayer === "text"
                  ? "bg-yellow-400 text-black"
                  : "text-zinc-500 hover:text-black dark:hover:text-white"
              }`}
            >
              Text
            </button>
          </div>

          <div
            className="relative w-52 h-[370px] rounded-[34px] border-[5px] border-zinc-800 shadow-xl overflow-hidden flex items-center justify-center select-none touch-none"
            style={{ backgroundColor: caseColor }}
            onPointerDown={handleCanvasPointerDown}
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

            {/* Draggable & Pinch-Zoomable Photo Layer */}
            {uploadedImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={uploadedImage}
                alt="Custom upload"
                onPointerDown={(e) => {
                  selectToolTab("photo");
                  beginDragForLayer("photo", e);
                }}
                className={`absolute inset-0 w-full h-full cursor-move touch-none z-10 ${
                  activeLayer === "photo" ? "ring-2 ring-inset ring-yellow-400/70" : ""
                }`}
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

            {/* Draggable & Pinch-Zoomable Text Layer */}
            {customText && (
              <div
                onPointerDown={(e) => {
                  selectToolTab("text");
                  beginDragForLayer("text", e);
                }}
                className={`relative z-30 text-center px-2.5 py-1 rounded-[4px] cursor-move touch-none transition-shadow ${activeFontClass} ${
                  textBg === "black"
                    ? "bg-black/80"
                    : textBg === "yellow"
                      ? "bg-yellow-400"
                      : ""
                } ${
                  activeLayer === "text"
                    ? "border border-dashed border-yellow-400 shadow-md"
                    : "border border-dashed border-transparent"
                }`}
                style={{
                  color: textColor,
                  fontSize: `${textSize}px`,
                  transform: `translate(${textPos.x}px, ${textPos.y}px) rotate(${textRotation}deg)`,
                }}
              >
                {customText}
              </div>
            )}
          </div>

          {/* Quick Zoom / Rotate Controls for Active Layer (Great on both Desktop & Mobile) */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <button
              type="button"
              onClick={() => adjustActiveZoom(-0.15)}
              className="px-2.5 py-1.5 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[11px] font-black inline-flex items-center gap-1 hover:border-yellow-400"
            >
              <ZoomOut className="w-3.5 h-3.5" /> Smaller
            </button>
            <button
              type="button"
              onClick={() => adjustActiveZoom(0.15)}
              className="px-2.5 py-1.5 rounded-[4px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[11px] font-black inline-flex items-center gap-1 hover:border-yellow-400"
            >
              <ZoomIn className="w-3.5 h-3.5" /> Larger
            </button>
            <button
              type="button"
              onClick={rotateActiveLayer}
              className="px-2.5 py-1.5 rounded-[4px] bg-black dark:bg-yellow-400 text-yellow-400 dark:text-black text-[11px] font-black inline-flex items-center gap-1"
            >
              <RotateCw className="w-3.5 h-3.5" /> Rotate
            </button>
          </div>

          <p className="text-[11px] font-bold text-zinc-500 flex items-center gap-1 text-center">
            <Move className="w-3 h-3 text-yellow-500 shrink-0" />
            Moving &amp; pinching adjusts{" "}
            <span className="text-black dark:text-yellow-400 uppercase">{activeLayer}</span>
          </p>
        </div>

        {/* Categorized Tabs Studio Panel (Bottom of preview on mobile, Right column on desktop) */}
        <div className="md:col-span-7 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4px] overflow-hidden flex flex-col">
          {/* Top-Level Studio Category Tabs */}
          <div
            role="tablist"
            aria-label="Case customizer categories"
            className="flex items-center gap-1 overflow-x-auto p-2 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 scrollbar-none"
          >
            {tools.map((tool) => {
              const Icon = tool.icon;
              const active = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectToolTab(tool.id)}
                  className={`flex-1 min-w-[76px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[4px] text-xs font-black transition-colors whitespace-nowrap ${
                    active
                      ? "bg-yellow-400 text-black shadow-xs"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>

          {/* Panel Body */}
          <div key={activeTool} className="p-4 sm:p-5 space-y-4 animate-fade-up">
            {/* Tab 1: Model */}
            {activeTool === "model" && (
              <div className="space-y-3">
                <label htmlFor="customizer-model-select" className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                  Select Phone Model
                </label>
                <select
                  id="customizer-model-select"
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

            {/* Tab 2: Photo */}
            {activeTool === "photo" && (
              <div className="space-y-3">
                <label htmlFor="customizer-photo-upload" className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                  Upload &amp; Adjust Photo
                </label>
                <input
                  id="customizer-photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-xs file:mr-3 file:py-2 file:px-3.5 file:rounded-[4px] file:border-0 file:bg-yellow-400 file:text-black file:font-black cursor-pointer"
                />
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
                    onClick={() => setImgPos({ x: 0, y: 0 })}
                    className="px-3 py-1.5 rounded-[4px] text-xs font-black bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                  >
                    Center Photo
                  </button>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-zinc-500 mb-1">
                    <span>Photo Zoom</span>
                    <span>{Math.round(imageZoom * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    aria-label="Photo zoom percentage"
                    min={0.5}
                    max={2.5}
                    step={0.05}
                    value={imageZoom}
                    onChange={(e) => setImageZoom(Number(e.target.value))}
                    className="w-full accent-yellow-400 touch-none"
                  />
                </div>
              </div>
            )}

            {/* Tab 3: Text (Categorized Inner Tabs: Title | Font | Color) */}
            {activeTool === "text" && (
              <div className="space-y-4">
                <div
                  role="tablist"
                  aria-label="Text customization options"
                  className="grid grid-cols-3 gap-1.5 p-1 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                >
                  {(
                    [
                      { id: "title", label: "Title & Size" },
                      { id: "font", label: "Font Style" },
                      { id: "color", label: "Text Color" },
                    ] as const
                  ).map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      role="tab"
                      aria-selected={textSubTab === sub.id}
                      onClick={() => setTextSubTab(sub.id)}
                      className={`py-2 px-2 rounded-[4px] text-xs font-black transition-colors ${
                        textSubTab === sub.id
                          ? "bg-yellow-400 text-black shadow-xs"
                          : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                {/* Inner Sub-Tab 1: Title & Size */}
                {textSubTab === "title" && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] font-bold text-zinc-500 mb-1 block">
                        Custom Title / Name
                      </label>
                      <input
                        type="text"
                        maxLength={24}
                        value={customText}
                        onChange={(e) => setCustomText(e.target.value)}
                        placeholder="Enter name, initials, or quote"
                        className="w-full px-3 py-2.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-zinc-500 mb-1">
                        <span>Text Size (or 2-finger pinch)</span>
                        <span>{textSize}px</span>
                      </div>
                      <input
                        type="range"
                        aria-label="Custom text size"
                        min={10}
                        max={46}
                        value={textSize}
                        onChange={(e) => setTextSize(Number(e.target.value))}
                        className="w-full accent-yellow-400 touch-none"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTextPos({ x: 0, y: 70 });
                          setTextRotation(0);
                        }}
                        className="px-3 py-1.5 rounded-[4px] border border-zinc-300 dark:border-zinc-700 text-xs font-bold hover:border-yellow-400"
                      >
                        Center Text
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomText("")}
                        className="px-3 py-1.5 rounded-[4px] text-xs font-bold text-red-500 hover:underline"
                      >
                        Clear Text
                      </button>
                    </div>
                  </div>
                )}

                {/* Inner Sub-Tab 2: Font Style */}
                {textSubTab === "font" && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {FONT_OPTIONS.map((f) => {
                      const active = fontStyle === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFontStyle(f.id)}
                          className={`p-3 rounded-[4px] border text-left transition-colors ${
                            active
                              ? "border-yellow-400 bg-yellow-400/15"
                              : "border-zinc-200 dark:border-zinc-800 hover:border-yellow-400"
                          }`}
                        >
                          <p className={`text-sm text-black dark:text-white ${f.className}`}>
                            {f.sample}
                          </p>
                          <p className="text-[10px] font-bold text-zinc-500 mt-1">{f.label}</p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Inner Sub-Tab 3: Text Color & Label Backing */}
                {textSubTab === "color" && (
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[11px] font-bold text-zinc-500 mb-2">
                        Text Color
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {TEXT_COLORS.map((c) => {
                          const selected = textColor === c.hex;
                          return (
                            <button
                              key={c.hex}
                              type="button"
                              title={c.name}
                              aria-label={`Select ${c.name} text color`}
                              onClick={() => setTextColor(c.hex)}
                              className={`w-7 h-7 rounded-full border border-zinc-400 transition-transform ${
                                selected
                                  ? "ring-2 ring-yellow-400 ring-offset-2 ring-offset-white dark:ring-offset-zinc-950 scale-110"
                                  : "hover:scale-110"
                              }`}
                              style={{ backgroundColor: c.hex }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-zinc-500 mb-2">
                        Text Label Highlight
                      </span>
                      <div className="flex items-center gap-2">
                        {(
                          [
                            { id: "none", label: "Transparent" },
                            { id: "black", label: "Black Pill" },
                            { id: "yellow", label: "Yellow Pill" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setTextBg(opt.id)}
                            className={`px-3 py-1.5 rounded-[4px] text-xs font-black border ${
                              textBg === opt.id
                                ? "bg-yellow-400 text-black border-yellow-400"
                                : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Case Background Color */}
            {activeTool === "color" && (
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-wider text-zinc-500 block">
                  Case Background Color
                </label>
                <div className="flex flex-wrap gap-3 pt-1">
                  {CASE_COLORS.map((c) => {
                    const selected = caseColor === c.hex;
                    return (
                      <button
                        key={c.hex}
                        type="button"
                        title={c.label}
                        onClick={() => setCaseColor(c.hex)}
                        className="flex flex-col items-center gap-1"
                      >
                        <span
                          className={`w-8 h-8 rounded-full border border-zinc-400 transition-transform ${
                            selected
                              ? "ring-2 ring-yellow-400 ring-offset-2 ring-offset-white dark:ring-offset-zinc-950 scale-110"
                              : "hover:scale-110"
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="text-[10px] font-bold text-zinc-500">{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 5: Stickers */}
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
                      aria-label={`Select sticker ${st}`}
                      aria-pressed={selectedSticker === st}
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
                <strong>Text:</strong> {customText || "None"} ({fontStyle}, {textSize}px) ·{" "}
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
    </div>
  );
}
