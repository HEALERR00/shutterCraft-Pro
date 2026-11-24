"use client";

import React, { useState, useEffect } from "react";
import { DeviceModelSpec } from "@/types";
import { Aperture, Sparkles, Layers, Shield, Eye, Loader2, Smartphone } from "lucide-react";

interface DeviceBackViewVisualProps {
  device: DeviceModelSpec;
  className?: string;
}

export function DeviceBackViewVisual({ device, className = "" }: DeviceBackViewVisualProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Target image URL: supports both imageUrl and legacy backViewImage
  const rawImageUrl = (device.imageUrl || device.backViewImage || "").trim();
  const hasImage = Boolean(rawImageUrl && rawImageUrl.length > 0);

  // Reset image load/error state on device change
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [device.id, device.imageUrl, device.backViewImage]);

  const isSamsung = device.brand === "samsung";
  const isHuawei = device.brand === "huawei";
  const isXiaomi = device.brand === "xiaomi";
  const chassis = device.chassisDesign || {
    lensCount: isHuawei ? 3 : isSamsung ? (device.id.includes("ultra") ? 5 : 3) : device.isPro ? 3 : 2,
    layout: isXiaomi
      ? device.id.includes("ultra")
        ? "xiaomi-ultra-circle"
        : device.id.startsWith("poco")
        ? "poco-visor-deco"
        : device.id.startsWith("redmi")
        ? "redmi-note-deco"
        : "xiaomi-square-leica"
      : isHuawei
      ? device.id.includes("pura")
        ? "huawei-pura-triangle"
        : device.id.includes("mate")
        ? "huawei-mate-ring"
        : "huawei-nova-oval"
      : isSamsung
      ? device.id.includes("ultra")
        ? "samsung-ultra-multi"
        : "samsung-traffic-3"
      : device.isPro
      ? "triple-pro-triangle"
      : "dual-diagonal",
    formFactor: "slab",
  };

  const isFold = chassis.formFactor === "fold";
  const isFlip = chassis.formFactor === "flip";
  const sigColor = device.signatureColor || {
    name: "Standart Titanyum",
    hex: isXiaomi ? "#EF4444" : isHuawei ? "#EF4444" : isSamsung ? "#38BDF8" : "#E05A2B",
    gradient: "from-slate-900 via-neutral-900 to-black",
  };

  // Whether to show the real image or the vector mock-up fallback
  const showRealImage = hasImage && !imageError;

  return (
    <div
      className={`relative w-full max-w-[280px] sm:max-w-[320px] mx-auto ${
        isFold ? "aspect-[9/19] rounded-[28px]" : isFlip ? "aspect-[9/17] rounded-[36px]" : "aspect-[9/18] rounded-[42px]"
      } p-3 shadow-2xl flex flex-col items-center justify-between overflow-hidden border transition-all duration-500 group select-none ${className}`}
      style={{
        backgroundColor: "#0B0F17",
        borderColor: `${sigColor.hex}44`,
        boxShadow: `0 20px 50px -10px ${sigColor.hex}25`,
      }}
    >
      {/* 1. Realistic Glass/Metal Back Surface Gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${sigColor.gradient || "from-slate-900 via-neutral-900 to-black"} opacity-85`}
      />

      {/* 2. Glass Specular Sheen Diagonal Reflection */}
      <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-45 pointer-events-none group-hover:translate-x-12 transition-transform duration-1000" />

      {/* 3. Metallic Outer Frame Edge Highlight */}
      <div className="absolute inset-0 rounded-[inherit] border border-white/20 pointer-events-none" />
      <div className="absolute inset-[2px] rounded-[inherit] border border-white/10 pointer-events-none" />

      {/* 4. Left Hinge Spine for Foldable Devices (Galaxy Z Fold) */}
      {isFold && (
        <div className="absolute left-0 inset-y-0 w-3 bg-gradient-to-r from-zinc-700 via-zinc-300 to-zinc-800 border-r border-black/60 shadow-lg rounded-l-[28px] z-10 flex items-center justify-center">
          <div className="w-[1px] h-3/4 bg-white/40" />
        </div>
      )}

      {/* 5. Center Hinge Crease for Flip Devices (Galaxy Z Flip) */}
      {isFlip && (
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-b from-black/80 via-zinc-800 to-black/80 border-y border-white/10 z-10 pointer-events-none" />
      )}

      {/* 6. Ambient Signature Color Glow behind Product Area */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-40 transition-colors"
        style={{ backgroundColor: sigColor.hex }}
      />

      {/* 7. Top Status & Signature Color Badge */}
      <div className="w-full relative z-20 flex items-center justify-between px-2 pt-1 text-[10px] font-mono">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-zinc-200 shadow-sm max-w-[70%] truncate">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 shadow-inner border border-white/40"
            style={{ backgroundColor: sigColor.hex }}
          />
          <span className="truncate font-medium">{sigColor.name}</span>
        </div>
        <div className="px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-[9px] text-zinc-300 font-bold shrink-0">
          {showRealImage && imageLoaded ? "ÜRÜN GÖRSELİ" : `${chassis.lensCount} LENS`}
        </div>
      </div>

      {/* 8. CENTER VISUAL AREA: Real Product Image (with Loading Skeleton) OR Vector Fallback Mockup */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center p-3 sm:p-4 min-h-[300px] overflow-hidden">
        {showRealImage ? (
          <>
            {/* Loading Skeleton (visible while image is downloading) */}
            {!imageLoaded && (
              <div className="absolute inset-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-pulse z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-3">
                  <Loader2 className="w-6 h-6 text-amber-400 animate-spin" />
                </div>
                <span className="text-[11px] font-mono text-zinc-400">Ürün Görseli Yükleniyor...</span>
                <span className="text-[9px] font-mono text-zinc-600 mt-1">{device.name}</span>
              </div>
            )}

            {/* Real Product Photo: Centered, Contained, Drop Shadow, No Edge Clipping */}
            <div className="w-full h-full flex items-center justify-center p-2 relative">
              <img
                src={rawImageUrl}
                alt={`${device.name} Resmi Ürün Görseli`}
                className={`max-w-full max-h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)] transition-all duration-700 ease-out select-none pointer-events-none group-hover:scale-105 ${
                  imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            </div>
          </>
        ) : (
          /* Vector Device Fallback Mock-up (Displayed when no image is set or on error) */
          <div className="relative w-full h-full flex flex-col justify-between p-2 pt-3">
            <div className="w-full flex justify-start pl-2">
              {/* LAYOUT 1: SAMSUNG ULTRA MULTI-LENS (5 Lenses + Periscope + Laser AF) */}
              {(chassis.layout === "samsung-ultra-multi" || chassis.layout === "z-fold-ultra") && (
                <div className="p-3 rounded-[28px] bg-black/85 border border-white/20 backdrop-blur-xl shadow-2xl flex gap-3">
                  {/* Left Column: 3 Main Lenses */}
                  <div className="flex flex-col gap-2.5">
                    {/* 1. Ultra-Wide */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 border-2 border-white/30 flex items-center justify-center relative shadow-inner">
                      <div className="w-5 h-5 rounded-full bg-neutral-950 border border-cyan-400/50 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-cyan-400/80 animate-pulse" />
                      </div>
                      <span className="absolute -right-1 -top-1 px-1 rounded bg-black/80 text-[7px] font-mono text-cyan-300">UW</span>
                    </div>
                    {/* 2. Primary 200MP ISOCELL */}
                    <div
                      className="w-11 h-11 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 border-2 flex items-center justify-center relative shadow-lg"
                      style={{ borderColor: sigColor.hex }}
                    >
                      <div className="w-6 h-6 rounded-full bg-black border border-white/40 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                      </div>
                      <span
                        className="absolute -right-2 -top-1 px-1 rounded text-[7px] font-mono text-black font-bold"
                        style={{ backgroundColor: sigColor.hex }}
                      >
                        200M
                      </span>
                    </div>
                    {/* 3. 5x/10x Periscope Prism Window */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 border-2 border-white/30 flex items-center justify-center relative">
                      <div className="w-5 h-4 rounded-sm bg-neutral-950 border border-amber-400/80 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-sm bg-amber-400" />
                      </div>
                      <span className="absolute -right-1 -bottom-1 px-1 rounded bg-black/80 text-[7px] font-mono text-amber-300">PERI</span>
                    </div>
                  </div>

                  {/* Right Column: Laser AF + LED Flash + 3x Telephoto */}
                  <div className="flex flex-col justify-between py-1 items-center">
                    {/* Laser AF */}
                    <div className="w-5 h-5 rounded-full bg-red-950/90 border border-red-500/70 flex items-center justify-center" title="Lazer Otofokus">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    </div>
                    {/* LED Flash */}
                    <div className="w-5 h-5 rounded-full bg-amber-100 border border-amber-300 shadow-sm" />
                    {/* 3x Portre Telephoto */}
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-white/20 flex items-center justify-center relative">
                      <div className="w-4 h-4 rounded-full bg-black border border-white/30" />
                      <span className="absolute -right-1 -bottom-1 px-1 rounded bg-black/80 text-[7px] font-mono text-white">3x</span>
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT 2: SAMSUNG TRAFFIC-3 (S22-S26, Plus, FE) */}
              {chassis.layout === "samsung-traffic-3" && (
                <div className="p-2.5 rounded-3xl bg-black/75 border border-white/15 backdrop-blur-md flex flex-col gap-2.5 shadow-xl">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border-2 border-white/20 flex items-center justify-center relative">
                    <div className="w-4 h-4 rounded-full bg-black border border-blue-400/50" />
                    <span className="absolute -right-1 -top-1 px-1 rounded bg-black/80 text-[7px] font-mono text-blue-300">UW</span>
                  </div>
                  <div
                    className="w-10 h-10 rounded-full bg-zinc-800 border-2 flex items-center justify-center relative shadow-sm"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-5 h-5 rounded-full bg-black border border-white/40" />
                    <span
                      className="absolute -right-2 -top-1 px-1 rounded text-[7px] font-mono text-black font-bold"
                      style={{ backgroundColor: sigColor.hex }}
                    >
                      50M
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border-2 border-white/20 flex items-center justify-center relative">
                    <div className="w-4 h-4 rounded-full bg-black border border-amber-400/50" />
                    <span className="absolute -right-1 -bottom-1 px-1 rounded bg-black/80 text-[7px] font-mono text-amber-300">3x</span>
                  </div>
                </div>
              )}

              {/* LAYOUT 3: SAMSUNG S21 CONTOUR CUT (Violet + Gold Corner Island) */}
              {chassis.layout === "samsung-s21-contour" && (
                <div className="p-2.5 rounded-br-3xl rounded-tl-2xl bg-gradient-to-br from-amber-400 via-amber-600 to-amber-700 border border-amber-300/60 shadow-2xl flex flex-col gap-2 -ml-2 -mt-2">
                  <div className="w-9 h-9 rounded-full bg-zinc-900 border-2 border-black/40 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-black border border-purple-400" />
                  </div>
                  <div className="w-9 h-9 rounded-full bg-zinc-900 border-2 border-black/40 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-black border border-purple-400" />
                  </div>
                  <div className="w-9 h-9 rounded-full bg-zinc-900 border-2 border-black/40 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-black border border-amber-300" />
                  </div>
                </div>
              )}

              {/* LAYOUT 4: SAMSUNG GALAXY Z FOLD VERTICAL (Sleek Folding Camera Island) */}
              {chassis.layout === "z-fold-vertical" && (
                <div className="p-2.5 ml-2 rounded-2xl bg-black/80 border border-white/20 backdrop-blur-xl flex flex-col gap-2.5 shadow-2xl">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-black border border-sky-400" />
                  </div>
                  <div
                    className="w-9 h-9 rounded-full bg-zinc-800 border-2 flex items-center justify-center shadow-md"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-4 h-4 rounded-full bg-black" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-black border border-amber-400" />
                  </div>
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-100 border border-amber-300 mx-auto" />
                </div>
              )}

              {/* LAYOUT 5: SAMSUNG GALAXY Z FLIP (FlexWindow Screen + Dual Cameras) */}
              {chassis.layout === "z-flip-dual" && (
                <div className="w-full flex flex-col items-center">
                  <div className="w-full h-36 rounded-2xl bg-black/95 border border-white/20 p-3 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/10 pointer-events-none" />
                    <div className="flex items-center justify-between text-white text-[11px] font-mono z-10">
                      <span className="font-bold tracking-wider">10:08</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/15 text-zinc-300">FlexWindow</span>
                    </div>
                    <div className="flex items-center gap-3 self-end z-10">
                      <div
                        className="w-9 h-9 rounded-full bg-zinc-900 border-2 flex items-center justify-center shadow-lg"
                        style={{ borderColor: sigColor.hex }}
                      >
                        <div className="w-4 h-4 rounded-full bg-black border border-white/40" />
                      </div>
                      <div
                        className="w-9 h-9 rounded-full bg-zinc-900 border-2 flex items-center justify-center shadow-lg"
                        style={{ borderColor: sigColor.hex }}
                      >
                        <div className="w-4 h-4 rounded-full bg-black border border-white/40" />
                      </div>
                      <div className="w-4 h-4 rounded-full bg-amber-100 border border-amber-300 ml-1" />
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT 6: APPLE iPHONE PRO TRIPLE TRIANGLE (Triangle Island + LiDAR + Flash) */}
              {chassis.layout === "triple-pro-triangle" && (
                <div
                  className="w-32 h-32 rounded-[28px] bg-neutral-900/80 border backdrop-blur-xl p-2.5 shadow-2xl relative"
                  style={{ borderColor: `${sigColor.hex}55` }}
                >
                  <div className="absolute top-2.5 left-2.5 w-11 h-11 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border-2 border-white/30 flex items-center justify-center shadow-lg">
                    <div className="w-6 h-6 rounded-full bg-black border border-white/40 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 w-11 h-11 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border-2 border-white/30 flex items-center justify-center shadow-lg">
                    <div className="w-6 h-6 rounded-full bg-black border border-white/40 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                    </div>
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 right-2.5 w-11 h-11 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border-2 border-white/30 flex items-center justify-center shadow-lg">
                    <div className="w-6 h-6 rounded-full bg-black border border-white/40 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                  </div>
                  <div className="absolute top-3 right-4 w-5 h-5 rounded-full bg-amber-100 border border-amber-300 shadow-sm" />
                  <div className="absolute bottom-3 right-4 w-5 h-5 rounded-full bg-black border border-neutral-700 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-neutral-800" />
                  </div>
                </div>
              )}

              {/* LAYOUT 7: APPLE iPHONE DUAL VERTICAL (iPhone 16, 16e, 17e) */}
              {chassis.layout === "dual-vertical" && (
                <div
                  className="p-3 rounded-full bg-black/80 border backdrop-blur-xl flex flex-col gap-2.5 shadow-xl"
                  style={{ borderColor: `${sigColor.hex}55` }}
                >
                  <div className="w-10 h-10 rounded-full bg-zinc-700 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-black border border-white/40" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-zinc-700 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-black border border-white/40" />
                  </div>
                </div>
              )}

              {/* LAYOUT 8: APPLE iPHONE DUAL DIAGONAL (iPhone 13, 14, 15) */}
              {chassis.layout === "dual-diagonal" && (
                <div
                  className="w-28 h-28 rounded-[24px] bg-neutral-900/80 border backdrop-blur-xl p-2.5 shadow-xl relative"
                  style={{ borderColor: `${sigColor.hex}55` }}
                >
                  <div className="absolute top-2.5 left-2.5 w-10 h-10 rounded-full bg-zinc-700 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-black border border-white/40" />
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 w-10 h-10 rounded-full bg-zinc-700 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-black border border-white/40" />
                  </div>
                  <div className="absolute top-3 right-4 w-4 h-4 rounded-full bg-amber-100 border border-amber-300" />
                </div>
              )}

              {/* LAYOUT 9: APPLE iPHONE SINGLE CENTER (iPhone SE 2022) */}
              {chassis.layout === "single-center" && (
                <div className="p-3 rounded-2xl bg-neutral-900/80 border border-white/20 backdrop-blur-md flex items-center gap-3 shadow-xl">
                  <div className="w-11 h-11 rounded-full bg-zinc-700 border-2 border-white/40 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-black border border-white/40" />
                  </div>
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-100 border border-amber-300" />
                </div>
              )}

              {/* LAYOUT 10: APPLE iPHONE AIR (Ultra-Slim Capsule Single Fusion) */}
              {chassis.layout === "slim-single-fusion" && (
                <div
                  className="px-4 py-2 rounded-full bg-neutral-900/90 border backdrop-blur-xl flex items-center gap-3 shadow-2xl"
                  style={{ borderColor: sigColor.hex }}
                >
                  <div className="w-10 h-10 rounded-full bg-zinc-800 border-2 border-white/50 flex items-center justify-center shadow-glow">
                    <div className="w-5 h-5 rounded-full bg-black border border-sky-400 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-sky-300 animate-pulse" />
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-sky-300">48MP AIR</span>
                </div>
              )}

              {/* LAYOUT 11: HUAWEI PURA FORWARD TRIANGLE (Pura 70 / 80 Series) */}
              {chassis.layout === "huawei-pura-triangle" && (
                <div
                  className="p-3 rounded-[32px] bg-black/85 border backdrop-blur-xl shadow-2xl relative flex flex-col gap-2 min-w-[125px]"
                  style={{ borderColor: `${sigColor.hex}66` }}
                >
                  {/* Big Main 1-Inch Retractable Eye */}
                  <div
                    className="w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border-2 flex items-center justify-center relative shadow-xl mx-auto"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-8 h-8 rounded-full bg-black border border-white/40 flex items-center justify-center">
                      <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                    <span className="absolute -top-1.5 -right-1.5 px-1 py-0.5 rounded text-[7px] font-mono bg-red-600 text-white font-black">
                      1"
                    </span>
                  </div>

                  {/* Secondary Telephoto & UW Lenses + XMAGE Tag */}
                  <div className="flex items-center justify-between px-1 gap-2 pt-1">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-white/30 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-black border border-cyan-400/60" />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[8px] font-black tracking-widest text-red-500 font-mono">XMAGE</span>
                      <div className="w-2 h-2 rounded-full bg-amber-300 mt-0.5" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-white/30 flex items-center justify-center">
                      <div className="w-4 h-3 rounded-sm bg-black border border-amber-400" />
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT 12: HUAWEI MATE STAR RING (Mate 50 / 60 / 70 / X6 Series) */}
              {chassis.layout === "huawei-mate-ring" && (
                <div
                  className="w-32 h-32 rounded-full bg-black/85 border-2 backdrop-blur-xl shadow-2xl mx-auto relative flex items-center justify-center"
                  style={{ borderColor: sigColor.hex }}
                >
                  {/* Central XMAGE Core */}
                  <div className="w-12 h-12 rounded-full bg-neutral-900 border border-white/20 flex flex-col items-center justify-center shadow-inner">
                    <span className="text-[9px] font-black tracking-widest text-red-500 font-mono">XMAGE</span>
                    <span className="text-[7px] font-mono text-zinc-400">RYYB</span>
                  </div>
                  {/* 4 Peripheral Lenses on the Ring */}
                  <div className="absolute top-2 w-7 h-7 rounded-full bg-zinc-800 border border-white/40 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black border border-sky-400" />
                  </div>
                  <div className="absolute bottom-2 w-7 h-7 rounded-full bg-zinc-800 border border-white/40 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black border border-amber-400" />
                  </div>
                  <div className="absolute left-2 w-7 h-7 rounded-full bg-zinc-800 border border-white/40 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black border border-white/30" />
                  </div>
                  <div className="absolute right-2 w-7 h-7 rounded-full bg-zinc-800 border border-white/40 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black border border-white/30" />
                  </div>
                </div>
              )}

              {/* LAYOUT 13: HUAWEI NOVA STAR ORBIT (nova 11 / 12 / 13 / 14 Series) */}
              {chassis.layout === "huawei-nova-oval" && (
                <div
                  className="p-3 rounded-full bg-black/85 border-2 backdrop-blur-xl shadow-2xl flex flex-col items-center gap-2.5"
                  style={{ borderColor: sigColor.hex }}
                >
                  {/* Top Golden Camera Loop */}
                  <div
                    className="w-12 h-12 rounded-full bg-zinc-800 border-2 flex items-center justify-center shadow-lg"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-6 h-6 rounded-full bg-black border border-emerald-400/60 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                  </div>
                  {/* Secondary Macro / UW Lens */}
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-white/30 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-black border border-white/40" />
                  </div>
                  {/* Star Orbit Tag */}
                  <span className="text-[7px] font-mono tracking-widest text-emerald-400 uppercase font-bold">
                    nova
                  </span>
                </div>
              )}

              {/* LAYOUT 14: HUAWEI P60 ROCOCO PEARL ISLAND */}
              {chassis.layout === "huawei-p60-rococo" && (
                <div className="p-3 rounded-3xl bg-black/85 border border-white/20 backdrop-blur-xl shadow-2xl flex flex-col items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-zinc-800 border border-white/30 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black" />
                  </div>
                  {/* Giant Central Eye */}
                  <div
                    className="w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border-2 flex items-center justify-center relative shadow-xl"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-8 h-8 rounded-full bg-black border border-white/40 flex items-center justify-center">
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-400" />
                    </div>
                    <span className="absolute -bottom-1 text-[7px] font-black text-red-500 font-mono tracking-wider">
                      XMAGE
                    </span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-zinc-800 border border-white/30 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black border border-amber-300" />
                  </div>
                </div>
              )}

              {/* LAYOUT 15: XIAOMI ULTRA CIRCLE (13 Ultra, 14 Ultra, 15 Ultra – Giant Leica Circle) */}
              {chassis.layout === "xiaomi-ultra-circle" && (
                <div
                  className="p-2 rounded-full bg-black/90 border-4 backdrop-blur-xl shadow-2xl flex flex-col items-center gap-2 relative"
                  style={{ borderColor: sigColor.hex }}
                >
                  {/* Leica gold ring label */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-black border text-[7px] font-mono font-bold tracking-widest"
                    style={{ borderColor: sigColor.hex, color: sigColor.hex }}>
                    LEICA
                  </div>
                  {/* Main 1" Sensor – Large */}
                  <div
                    className="w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border-2 flex items-center justify-center relative shadow-xl mt-2"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-8 h-8 rounded-full bg-black border-2 border-white/30 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                    <span className="absolute -right-1 -top-1 px-1 rounded text-[7px] font-bold text-black"
                      style={{ backgroundColor: sigColor.hex }}>1"</span>
                  </div>
                  {/* Row: UW + Flash + Periscope */}
                  <div className="flex gap-2 items-center">
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/25 flex items-center justify-center relative">
                      <div className="w-4 h-4 rounded-full bg-black border border-cyan-400/50" />
                      <span className="absolute -right-1 -top-1 px-1 rounded bg-black/80 text-[6px] font-mono text-cyan-300">UW</span>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-amber-100 border border-amber-300 shadow-sm" />
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/25 flex items-center justify-center relative">
                      <div className="w-4 h-3 rounded-sm bg-black border border-amber-400/80" />
                      <span className="absolute -right-1 -bottom-1 px-1 rounded bg-black/80 text-[6px] font-mono text-amber-300">PERI</span>
                    </div>
                  </div>
                  {/* 3x Floating Tele */}
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/25 flex items-center justify-center relative">
                    <div className="w-4 h-4 rounded-full bg-black border border-white/30" />
                    <span className="absolute -right-1 -bottom-1 px-1 rounded bg-black/80 text-[6px] font-mono text-white">3x</span>
                  </div>
                </div>
              )}

              {/* LAYOUT 16: XIAOMI SQUARE LEICA (14, 15, 13 Pro, 14T Pro etc.) */}
              {chassis.layout === "xiaomi-square-leica" && (
                <div
                  className="p-2.5 rounded-[22px] bg-black/85 border-2 backdrop-blur-xl shadow-2xl flex flex-col gap-2"
                  style={{ borderColor: sigColor.hex }}
                >
                  {/* LEICA badge top */}
                  <div className="flex items-center justify-center gap-1 mb-0.5">
                    <span className="px-2 py-0.5 rounded text-[7px] font-mono font-bold tracking-widest"
                      style={{ backgroundColor: sigColor.hex, color: "#000" }}>
                      LEICA
                    </span>
                  </div>
                  {/* Main Sensor */}
                  <div
                    className="w-12 h-12 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border-2 flex items-center justify-center relative shadow-lg"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-7 h-7 rounded-full bg-black border border-white/30 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                  </div>
                  {/* UW + Telephoto row */}
                  <div className="flex gap-2 items-center">
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/20 flex items-center justify-center relative">
                      <div className="w-4 h-4 rounded-full bg-black border border-cyan-400/50" />
                      <span className="absolute -right-1 -top-1 px-1 rounded bg-black/80 text-[6px] font-mono text-cyan-300">UW</span>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-amber-100 border border-amber-300 shadow-sm" />
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/20 flex items-center justify-center relative">
                      <div className="w-4 h-4 rounded-full bg-black border border-white/30" />
                      <span className="absolute -right-1 -bottom-1 px-1 rounded bg-black/80 text-[6px] font-mono text-white">Tele</span>
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT 17: REDMI NOTE DECO (Note 12/13/14 series) */}
              {chassis.layout === "redmi-note-deco" && (
                <div className="p-2.5 rounded-[20px] bg-black/85 border border-white/20 backdrop-blur-xl shadow-2xl flex flex-col gap-2">
                  {/* Main Sensor – Large */}
                  <div
                    className="w-12 h-12 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border-2 flex items-center justify-center relative shadow-lg"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-7 h-7 rounded-full bg-black border border-white/30 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                    <span className="absolute -right-1 -top-1 px-1 rounded text-[6px] font-bold text-black"
                      style={{ backgroundColor: sigColor.hex }}>200M</span>
                  </div>
                  {/* UW + Flash */}
                  <div className="flex gap-2 items-center">
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/20 flex items-center justify-center relative">
                      <div className="w-4 h-4 rounded-full bg-black border border-white/30" />
                      <span className="absolute -right-1 -top-1 px-1 rounded bg-black/80 text-[6px] font-mono text-cyan-300">UW</span>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-amber-100 border border-amber-300 shadow-sm" />
                    <div className="w-7 h-7 rounded-full bg-zinc-800 border border-white/15 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-black border border-white/20" />
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT 18: POCO VISOR DECO (F6 Pro, F6, X6 Pro, X6) */}
              {chassis.layout === "poco-visor-deco" && (
                <div className="p-2.5 rounded-[20px] bg-black/90 border backdrop-blur-xl shadow-2xl flex flex-col gap-2"
                  style={{ borderColor: sigColor.hex }}>
                  {/* POCO brand badge */}
                  <div className="flex justify-center">
                    <span className="px-2 py-0.5 rounded text-[8px] font-black tracking-widest uppercase"
                      style={{ backgroundColor: sigColor.hex, color: "#000" }}>POCO</span>
                  </div>
                  {/* Main Sensor */}
                  <div
                    className="w-12 h-12 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border-2 flex items-center justify-center relative shadow-lg"
                    style={{ borderColor: sigColor.hex }}
                  >
                    <div className="w-7 h-7 rounded-full bg-black border border-white/30 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sigColor.hex }} />
                    </div>
                  </div>
                  {/* UW + Flash */}
                  <div className="flex gap-2 items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/20 flex items-center justify-center relative">
                      <div className="w-4 h-4 rounded-full bg-black border border-white/30" />
                      <span className="absolute -right-1 -top-1 px-1 rounded bg-black/80 text-[6px] font-mono text-cyan-300">UW</span>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-amber-100 border border-amber-300 shadow-sm" />
                  </div>
                </div>
              )}
            </div>

            {/* Center / Bottom Branding Stamp */}
            <div className="w-full text-center py-2 relative z-10">
              <div className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
              {device.id.startsWith("poco")
                  ? "POCO"
                  : device.id.startsWith("redmi")
                  ? "REDMI"
                  : isXiaomi
                  ? "XIAOMI LEICA"
                  : isHuawei
                  ? "HUAWEI XMAGE"
                  : isSamsung
                  ? isFold
                    ? "SAMSUNG GALAXY Z FOLD"
                    : isFlip
                    ? "SAMSUNG GALAXY Z FLIP"
                    : "SAMSUNG GALAXY"
                  : "APPLE iPHONE"}
              </div>
              <div className="text-xs font-bold text-white mt-0.5 drop-shadow">
                {device.name}
              </div>
              <div className="text-[9px] font-mono text-zinc-400 mt-0.5">
                {device.generation}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 9. Floating Bottom Optics Pill */}
      <div className="w-full relative z-20 pt-1">
        <div className="px-3 py-1.5 rounded-2xl bg-black/85 backdrop-blur-md border border-white/10 flex items-center justify-between text-[10px] font-mono shadow-lg">
          <span className="flex items-center gap-1 text-white font-semibold truncate">
            <Aperture className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="truncate">{device.hardware.zoomCapabilities}</span>
          </span>
          <span
            className="px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 truncate ml-1 text-black font-semibold"
            style={{ backgroundColor: sigColor.hex }}
          >
            {device.topFeatureBadge.split("&")[0].trim()}
          </span>
        </div>
      </div>
    </div>
  );
}
