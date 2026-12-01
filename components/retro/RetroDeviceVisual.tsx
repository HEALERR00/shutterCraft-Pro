"use client";

import React, { useState, useEffect, useRef } from "react";
import { RetroCameraSpec } from "@/types";
import { Film, Loader2, Zap, Calendar } from "lucide-react";

interface RetroDeviceVisualProps {
  camera: RetroCameraSpec;
  flashActive?: boolean;
  dateStampActive?: boolean;
  wbTone?: "cloudy" | "shade" | "auto";
  className?: string;
}

export function RetroDeviceVisual({
  camera,
  flashActive = false,
  dateStampActive = true,
  wbTone = "cloudy",
  className = "",
}: RetroDeviceVisualProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const rawImageUrl = (camera.imageUrl || "").trim();
  const hasImage = Boolean(rawImageUrl.length > 0);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);

    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth === 0) {
        setImageError(true);
      } else {
        setImageLoaded(true);
      }
    }
  }, [camera.id, rawImageUrl]);

  const showRealImage = hasImage && !imageError;
  const sig = camera.signatureColor;

  return (
    <div
      className={`relative w-full max-w-[320px] mx-auto aspect-[4/4.3] rounded-[34px] p-4 shadow-2xl flex flex-col items-center justify-between overflow-hidden border transition-all duration-500 group select-none ${className}`}
      style={{
        backgroundColor: "#0B0D12",
        borderColor: `${sig.hex}55`,
        boxShadow: `0 20px 50px -12px ${sig.hex}2A`,
      }}
    >
      {/* Background gradient + subtle vintage film grain / vignette */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${
          sig.gradient || "from-stone-900 via-neutral-950 to-black"
        } opacity-90`}
      />
      {/* Warmth overlay reflecting live WB selection */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          wbTone === "cloudy"
            ? "bg-amber-500/10 opacity-100"
            : wbTone === "shade"
            ? "bg-orange-500/15 opacity-100"
            : "bg-cyan-500/5 opacity-40"
        }`}
      />
      <div className="absolute inset-0 rounded-[inherit] border border-white/15 pointer-events-none" />
      <div className="absolute inset-[2px] rounded-[inherit] border border-white/5 pointer-events-none" />

      {/* Top status bar */}
      <div className="w-full relative z-20 flex items-center justify-between gap-2 text-[10px] font-mono">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-zinc-200 max-w-[66%] truncate">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/40"
            style={{ backgroundColor: sig.hex }}
          />
          <span className="truncate">{sig.name}</span>
        </div>
        <div className="px-2 py-0.5 rounded-md bg-white/10 border border-white/10 text-[9px] text-amber-300 font-bold shrink-0">
          {showRealImage && imageLoaded ? "ÜRÜN FOTOĞRAFI" : camera.category.toUpperCase()}
        </div>
      </div>

      {/* Main visual stage: Real Image (with smooth skeleton + error handler) OR Vector Mockup Fallback */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center p-2 my-1">
        {showRealImage ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-3 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center p-4 animate-pulse">
                <Loader2 className="w-6 h-6 text-amber-400 animate-spin mb-2" />
                <span className="text-[11px] font-mono text-zinc-400">
                  Kamera Görseli Yükleniyor...
                </span>
              </div>
            )}
            <img
              ref={imgRef}
              src={rawImageUrl}
              alt={`${camera.name} Retro Kamera Görseli`}
              className={`max-w-full max-h-[210px] object-contain filter drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] transition-all duration-500 ${
                imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          </>
        ) : (
          /* Custom Bespoke Retro Camera Vector Studio Mockup */
          <div className="relative w-full h-full flex flex-col items-center justify-center py-2">
            {/* Ambient Signature Glow */}
            <div
              className="absolute w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{ backgroundColor: sig.hex }}
            />

            {/* 1. MINI RETRO TOY (Torima CMR50 / CMR51) */}
            {camera.chassisType === "mini-retro-toy" && (
              <div className="relative w-52 h-36 rounded-2xl bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 p-1 shadow-2xl border border-white/50 group-hover:scale-105 transition-transform duration-500">
                {/* Lower leatherette textured grip */}
                <div className="w-full h-full rounded-xl bg-neutral-900 relative overflow-hidden flex flex-col">
                  {/* Top silver rangefinder cap */}
                  <div className="h-9 bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-400 border-b border-black/30 px-3 flex items-center justify-between">
                    {/* Optical Viewfinder */}
                    <div className="w-6 h-4 rounded bg-zinc-900 border border-zinc-600 shadow-inner flex items-center justify-center">
                      <div className="w-3 h-2 bg-sky-900/70 rounded-[2px]" />
                    </div>
                    <span className="text-[8px] font-mono font-black tracking-widest text-zinc-800">
                      TORIMA • CMR
                    </span>
                    {/* Flash Window */}
                    <div
                      className={`w-7 h-4 rounded-sm border transition-all duration-300 ${
                        flashActive
                          ? "bg-amber-200 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.95)]"
                          : "bg-zinc-200/90 border-zinc-500"
                      }`}
                    />
                  </div>
                  {/* Shutter button sitting on top right */}
                  <div className="absolute -top-2 right-4 w-5 h-2 rounded-t bg-zinc-400 border border-white/40" />

                  {/* Front black textured surface & Lens */}
                  <div className="flex-1 flex items-center justify-center relative bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:4px_4px]">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-zinc-500 via-zinc-200 to-zinc-400 p-1 shadow-xl">
                      <div className="w-full h-full rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center relative">
                        <div className="w-8 h-8 rounded-full bg-black border border-amber-400/50 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-cyan-400/70 blur-[1px]" />
                        </div>
                        <span className="absolute bottom-1 text-[5px] font-mono text-zinc-400 tracking-wider">
                          8x RETRO ZOOM
                        </span>
                      </div>
                    </div>
                    <span className="absolute bottom-2 left-3 text-[7px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      2.4&quot; IPS
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. KEYCHAIN MINI CAMERA (Yashica Peanuts / Kodak Charmera) */}
            {camera.chassisType === "keychain-mini" && (
              <div className="relative flex flex-col items-center group-hover:scale-105 transition-transform duration-500">
                {/* Metal keychain carabiner ring */}
                <div className="w-7 h-7 rounded-full border-[3px] border-zinc-300 -mb-2 z-0 shadow-md" />
                <div
                  className="w-36 h-28 rounded-2xl border-2 p-2.5 shadow-2xl relative overflow-hidden flex flex-col justify-between z-10"
                  style={{
                    backgroundColor: camera.id.includes("kodak") ? "#EAB308" : "#F5EFE6",
                    borderColor: sig.accentHex || "#18181B",
                  }}
                >
                  {/* Top stripe / band */}
                  <div className="flex items-center justify-between">
                    <div
                      className="px-1.5 py-0.5 rounded text-[7px] font-black tracking-widest uppercase"
                      style={{
                        backgroundColor: camera.id.includes("kodak") ? "#DC2626" : "#18181B",
                        color: "#FFF",
                      }}
                    >
                      {camera.brand}
                    </div>
                    {/* Peephole Viewfinder */}
                    <div className="w-4 h-3 rounded-sm bg-zinc-900 border border-zinc-700" />
                  </div>

                  {/* Center Mini Lens + Shutter LED */}
                  <div className="flex items-center justify-between px-1">
                    <div className="w-12 h-12 rounded-full bg-zinc-900 border-2 border-white/60 flex items-center justify-center shadow-lg">
                      <div className="w-6 h-6 rounded-full bg-black border border-cyan-400/40 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-sky-300/80" />
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[7px] font-mono font-bold text-black/80 px-1 rounded bg-black/10">
                        MINI 30g
                      </span>
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Y2K COMPACT ZOOM (Kodak Pixpro FZ55 / Yashica Digimate 4K) */}
            {camera.chassisType === "y2k-compact-zoom" && (
              <div className="relative w-56 h-36 rounded-[20px] bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-700 p-[2px] shadow-2xl group-hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full rounded-[18px] bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 p-3 relative flex items-center justify-between overflow-hidden">
                  {/* Brushed hairline highlight */}
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
                  {/* Shutter button top */}
                  <div className="w-7 h-1.5 rounded-b bg-zinc-300 absolute top-0 left-6" />

                  {/* Left Grip & Badge */}
                  <div className="flex flex-col justify-between h-full z-10 w-16">
                    <span className="text-[8px] font-mono font-black text-amber-400 tracking-wider">
                      {camera.brand.toUpperCase()}
                    </span>
                    <div className="space-y-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-600/80 border border-red-400" title="AF Assist" />
                      <div className="text-[7px] font-mono text-zinc-400 leading-tight">
                        {camera.id.includes("fz55") ? "5x OPTIC" : "18x ZOOM"}
                      </div>
                    </div>
                  </div>

                  {/* Center-right Telescopic Chrome Lens Barrel */}
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-zinc-500 via-zinc-100 to-zinc-400 p-1 shadow-[0_8px_20px_rgba(0,0,0,0.8)] z-10">
                    <div className="w-full h-full rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center relative">
                      <div className="w-11 h-11 rounded-full bg-black border border-amber-400/50 flex items-center justify-center">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-indigo-900 to-cyan-500/60" />
                      </div>
                      <span className="absolute bottom-1.5 text-[5px] font-mono text-zinc-300">
                        {camera.id.includes("fz55") ? "28-140mm" : "4K RETRO"}
                      </span>
                    </div>
                  </div>

                  {/* Top-Right Xenon Flash Unit */}
                  <div
                    className={`w-10 h-5 rounded border self-start z-10 transition-all duration-300 flex items-center justify-center ${
                      flashActive
                        ? "bg-amber-100 border-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.95)]"
                        : "bg-zinc-200/80 border-zinc-400"
                    }`}
                  >
                    {flashActive && <Zap className="w-3 h-3 text-amber-600" />}
                  </div>
                </div>
              </div>
            )}

            {/* 4. LEATHER RANGEFINDER COMPACT (Kodak Pixpro C1) */}
            {camera.chassisType === "leather-rangefinder" && (
              <div className="relative w-56 h-36 rounded-2xl bg-neutral-900 border border-amber-700/50 shadow-2xl overflow-hidden flex flex-col group-hover:scale-105 transition-transform duration-500">
                {/* Brushed silver top cap */}
                <div className="h-9 bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 border-b border-black/40 px-3 flex items-center justify-between">
                  <div className="w-5 h-3.5 rounded-sm bg-zinc-900 border border-zinc-700" />
                  <span className="text-[8px] font-mono font-black tracking-widest text-zinc-800">
                    KODAK • C1
                  </span>
                  <div
                    className={`w-8 h-3.5 rounded-sm border ${
                      flashActive
                        ? "bg-amber-100 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.95)]"
                        : "bg-zinc-100/80 border-zinc-500"
                    }`}
                  />
                </div>
                {/* Leatherette Body + 26mm Wide Lens */}
                <div className="flex-1 bg-[#1B1512] bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:4px_4px] flex items-center justify-around px-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[7px] font-mono text-amber-400 font-bold">26mm f/2.0</span>
                    <span className="text-[6px] font-mono text-zinc-400">DERİ GÖVDE</span>
                    <span className="text-[6px] font-mono text-emerald-400">USB-C</span>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-zinc-400 to-zinc-100 p-1 shadow-xl">
                    <div className="w-full h-full rounded-full bg-black border-2 border-zinc-800 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-zinc-950 border border-amber-500/40" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. INSTAX BUBBLE INSTANT (Fujifilm Instax Mini 12 / 13) */}
            {camera.chassisType === "instax-bubble" && (
              <div className="relative flex flex-col items-center group-hover:scale-105 transition-transform duration-500">
                {/* Mini Instant Print Emerging at Top */}
                <div className="w-20 h-9 -mb-2 rounded-t bg-white p-1.5 shadow-lg border border-zinc-300 z-0 flex items-end justify-center">
                  <div className="w-full h-full bg-gradient-to-tr from-emerald-500/60 via-amber-400/50 to-rose-400/60 rounded-[2px]" />
                </div>
                {/* Rounded Pastel Bubble Body */}
                <div
                  className="w-40 h-44 rounded-[34px] border-2 p-3 shadow-2xl relative flex flex-col justify-between z-10"
                  style={{
                    background: "linear-gradient(150deg, #A7F3D0 0%, #6EE7B7 55%, #34D399 100%)",
                    borderColor: "#ECFDF5",
                  }}
                >
                  {/* Top Row: Viewfinder & Vertical Instax Flash */}
                  <div className="flex items-start justify-between">
                    <div className="w-5 h-5 rounded-full bg-zinc-900 border-2 border-white/80" />
                    <div
                      className={`w-6 h-11 rounded-full border-2 transition-all ${
                        flashActive
                          ? "bg-amber-100 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.95)]"
                          : "bg-zinc-100/90 border-zinc-400"
                      }`}
                    />
                  </div>
                  {/* Central Fujinon Lens + Selfie Mirror */}
                  <div className="flex items-center justify-center -mt-3 relative">
                    <div className="w-20 h-20 rounded-full bg-white/90 border-2 border-emerald-200 p-1.5 shadow-xl flex items-center justify-center relative">
                      <div className="w-full h-full rounded-full bg-zinc-900 border-2 border-zinc-700 flex items-center justify-center">
                        <div className="w-7 h-7 rounded-full bg-black border border-cyan-300/60" />
                      </div>
                      {/* Tiny Front Selfie Mirror */}
                      <div className="absolute -right-1 bottom-2 w-4 h-4 rounded-full bg-gradient-to-tr from-sky-200 to-white border border-zinc-500 shadow" title="Selfie Aynası" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[7px] font-mono font-black text-emerald-950 px-1">
                    <span>instax mini 12</span>
                    <span>60mm</span>
                  </div>
                </div>
              </div>
            )}

            {/* 6. INSTAX EVO HYBRID (Fujifilm Instax Mini Evo) */}
            {camera.chassisType === "instax-evo-hybrid" && (
              <div className="relative flex flex-col items-center group-hover:scale-105 transition-transform duration-500">
                {/* Emerging Hybrid Film */}
                <div className="w-24 h-8 -mb-2 rounded-t bg-white p-1.5 shadow-lg border border-zinc-300 z-0">
                  <div className="w-full h-full bg-gradient-to-tr from-rose-500/70 via-amber-500/60 to-indigo-500/70 rounded-[2px]" />
                </div>
                <div className="w-44 h-44 rounded-2xl bg-neutral-900 border border-zinc-500/60 shadow-2xl overflow-hidden flex flex-col z-10">
                  {/* Silver Top Cap with Dials */}
                  <div className="h-10 bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 px-3 flex items-center justify-between border-b border-black/40">
                    <div className="w-6 h-4 rounded-full bg-zinc-700 border border-zinc-500" title="Film Kadranı" />
                    <span className="text-[8px] font-mono font-black tracking-widest text-zinc-900">
                      MINI EVO
                    </span>
                    <div
                      className={`w-6 h-4 rounded-sm border ${
                        flashActive
                          ? "bg-amber-100 border-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.95)]"
                          : "bg-zinc-100 border-zinc-500"
                      }`}
                    />
                  </div>
                  {/* Leather Body + 10x10 Fluted Lens Ring */}
                  <div className="flex-1 bg-[#141416] flex flex-col items-center justify-center relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-zinc-500 via-zinc-200 to-zinc-400 p-1 shadow-2xl">
                      <div className="w-full h-full rounded-full bg-zinc-950 border-2 border-zinc-600 flex items-center justify-center relative">
                        <div className="w-12 h-12 rounded-full bg-black border border-rose-400/50 flex items-center justify-center">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-rose-500/40 to-amber-400/50" />
                        </div>
                        <span className="absolute -bottom-1 px-1.5 py-0.5 rounded bg-rose-600 text-white text-[6px] font-mono font-bold">
                          10×10 HİBRİT
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Simulated Analog Date Stamp Preview on Viewport */}
            {dateStampActive && (
              <div className="mt-3 px-2.5 py-0.5 rounded bg-black/80 border border-orange-500/40 text-orange-400 font-mono text-[10px] tracking-widest shadow-[0_0_12px_rgba(249,115,22,0.4)] flex items-center gap-1.5">
                <Calendar className="w-3 h-3" />
                <span>&apos;04 11 25</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Retro Spec & Price Pill */}
      <div className="w-full relative z-20 pt-1">
        <div className="px-3 py-1.5 rounded-2xl bg-black/85 backdrop-blur-md border border-white/10 flex items-center justify-between gap-2 text-[10px] font-mono shadow-lg">
          <span className="flex items-center gap-1 text-zinc-200 font-semibold truncate">
            <Film className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="truncate">{camera.sensorAndLens.zoom}</span>
          </span>
          <span
            className="px-2 py-0.5 rounded text-[9px] font-bold shrink-0 text-black"
            style={{ backgroundColor: sig.hex }}
          >
            {camera.priceRangeTry}
          </span>
        </div>
      </div>
    </div>
  );
}
