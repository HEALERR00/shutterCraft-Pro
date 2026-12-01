"use client";

import React, { useState, useMemo } from "react";
import {
  retroSpecsData,
  retroSettingGuides,
  retroScenarios,
} from "@/data/devices";
import {
  RetroFilterCategory,
  RetroScenarioTagId,
} from "@/types";
import { RetroDeviceVisual } from "./RetroDeviceVisual";
import {
  Film,
  Camera,
  Sparkles,
  Search,
  Zap,
  Sun,
  Calendar,
  Sliders,
  Compass,
  Moon,
  Sunset,
  Coffee,
  ShieldCheck,
  AlertTriangle,
  Award,
  CheckCircle2,
  Tag,
  Eye,
  Focus,
} from "lucide-react";

export function RetroStudio() {
  const [filterCategory, setFilterCategory] = useState<RetroFilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCameraId, setSelectedCameraId] = useState<string>("kodak-pixpro-fz55");

  // Interactive Retro Shooting Guide controls
  const [flashForced, setFlashForced] = useState<boolean>(true);
  const [evSetting, setEvSetting] = useState<"-0.7" | "-0.3" | "0.0">("-0.3");
  const [wbSetting, setWbSetting] = useState<"cloudy" | "shade" | "auto">("cloudy");
  const [dateStampOn, setDateStampOn] = useState<boolean>(true);
  const [activeGuideId, setActiveGuideId] = useState<"flash" | "ev" | "wb" | "datestamp">("flash");
  const [activeScenarioId, setActiveScenarioId] = useState<RetroScenarioTagId>("flash-night-portrait");

  const filterCounts = useMemo(() => {
    return {
      all: retroSpecsData.length,
      mini: retroSpecsData.filter((c) => c.filterGroup === "mini-keychain").length,
      y2k: retroSpecsData.filter((c) => c.filterGroup === "y2k-digital").length,
      instax: retroSpecsData.filter((c) => c.filterGroup === "instax").length,
    };
  }, []);

  const filteredCameras = useMemo(() => {
    return retroSpecsData.filter((cam) => {
      if (filterCategory !== "all" && cam.filterGroup !== filterCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hit =
          cam.name.toLowerCase().includes(q) ||
          cam.brand.toLowerCase().includes(q) ||
          cam.category.toLowerCase().includes(q) ||
          cam.badge.toLowerCase().includes(q) ||
          cam.bestUseCase.toLowerCase().includes(q) ||
          cam.priceRangeTry.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [filterCategory, searchQuery]);

  const currentCamera = useMemo(() => {
    return (
      retroSpecsData.find((c) => c.id === selectedCameraId) ||
      filteredCameras[0] ||
      retroSpecsData[0]
    );
  }, [selectedCameraId, filteredCameras]);

  const activeScenario = useMemo(() => {
    return (
      retroScenarios.find((s) => s.id === activeScenarioId) || retroScenarios[0]
    );
  }, [activeScenarioId]);

  const activeGuide = useMemo(() => {
    return (
      retroSettingGuides.find((g) => g.id === activeGuideId) ||
      retroSettingGuides[0]
    );
  }, [activeGuideId]);

  const scenarioIcons: Record<RetroScenarioTagId, React.ComponentType<{ className?: string }>> = {
    "street-neon": Compass,
    "flash-night-portrait": Moon,
    "sunset-travel": Sunset,
    "nostalgic-cafe": Coffee,
  };

  // Apply scenario preset directly into interactive retro settings
  const applyScenarioPreset = (scenarioId: RetroScenarioTagId) => {
    setActiveScenarioId(scenarioId);
    if (scenarioId === "flash-night-portrait") {
      setFlashForced(true);
      setEvSetting("-0.3");
      setWbSetting("cloudy");
      setDateStampOn(true);
    } else if (scenarioId === "street-neon") {
      setFlashForced(false);
      setEvSetting("-0.7");
      setWbSetting("auto");
      setDateStampOn(true);
    } else if (scenarioId === "sunset-travel") {
      setFlashForced(false);
      setEvSetting("-0.7");
      setWbSetting("shade");
      setDateStampOn(true);
    } else {
      // nostalgic-cafe
      setFlashForced(false);
      setEvSetting("-0.3");
      setWbSetting("cloudy");
      setDateStampOn(true);
    }
  };

  // Computed visual filter styles for the live retro frame preview
  const simulatedFrameFilter = useMemo(() => {
    const brightness =
      evSetting === "-0.7" ? 0.86 : evSetting === "-0.3" ? 0.94 : 1.04;
    const contrast = flashForced ? 1.24 : 1.12;
    const sepia = wbSetting === "shade" ? 0.28 : wbSetting === "cloudy" ? 0.18 : 0.05;
    const saturate = wbSetting === "cloudy" || wbSetting === "shade" ? 1.22 : 1.08;
    return `brightness(${brightness}) contrast(${contrast}) sepia(${sepia}) saturate(${saturate})`;
  }, [evSetting, flashForced, wbSetting]);

  return (
    <section
      id="retro-studio"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-camera-darkest border-t border-white/10"
    >
      {/* Retro Atmospheric Film Glows */}
      <div className="absolute top-20 right-10 w-[480px] h-[480px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[420px] h-[420px] bg-rose-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 1. HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono mb-4 shadow-sm">
            <Film className="w-4 h-4 animate-pulse" />
            <span>Modül 05 • Retro Stüdyosu ({retroSpecsData.length} Türkiye Pazarı Kamerası)</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Retro &amp; Y2K Kameralar Stüdyosu
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            Torima, Yashica, Kodak Pixpro/Charmera ve Fujifilm Instax ailesi için Türkiye fiyat bandı, teknik analiz, Zorunlu Flaş / -0.3 EV / Bulutlu Beyaz Dengesi rehberi ve senaryo reçeteleri.
          </p>
        </div>

        {/* 2. CATEGORY FILTERS & SEARCH BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setFilterCategory("all")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterCategory === "all"
                  ? "bg-white text-black font-bold shadow-md"
                  : "bg-camera-card text-zinc-400 hover:text-white border border-white/10"
              }`}
            >
              Tümü ({filterCounts.all})
            </button>
            <button
              onClick={() => setFilterCategory("mini-keychain")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterCategory === "mini-keychain"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold shadow-glow"
                  : "bg-camera-card text-zinc-400 hover:text-white border border-white/10"
              }`}
            >
              Mini / Anahtarlık ({filterCounts.mini})
            </button>
            <button
              onClick={() => setFilterCategory("y2k-digital")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterCategory === "y2k-digital"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold shadow-cyanGlow"
                  : "bg-camera-card text-zinc-400 hover:text-white border border-white/10"
              }`}
            >
              Y2K Dijital ({filterCounts.y2k})
            </button>
            <button
              onClick={() => setFilterCategory("instax")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterCategory === "instax"
                  ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold shadow-lg"
                  : "bg-camera-card text-zinc-400 hover:text-white border border-white/10"
              }`}
            >
              Şipşak (Instax) ({filterCounts.instax})
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kodak FZ55, Instax, Torima ara..."
              className="w-full bg-camera-card border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 transition-all font-mono"
            />
          </div>
        </div>

        {/* 3. RETRO CAMERA MODEL SELECTOR GRID */}
        {filteredCameras.length === 0 ? (
          <div className="p-8 rounded-2xl bg-camera-card/80 border border-white/10 text-center mb-10">
            <p className="text-sm text-zinc-400 mb-3">
              Aradığınız kritere uygun retro kamera bulunamadı.
            </p>
            <button
              onClick={() => {
                setFilterCategory("all");
                setSearchQuery("");
              }}
              className="px-4 py-1.5 rounded-xl bg-amber-500 text-black text-xs font-bold cursor-pointer"
            >
              Filtreyi Temizle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            {filteredCameras.map((cam) => {
              const isSelected = cam.id === currentCamera.id;
              return (
                <button
                  key={cam.id}
                  onClick={() => setSelectedCameraId(cam.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-b from-amber-500/20 to-camera-card border-amber-500 shadow-glow"
                      : "bg-camera-card/80 border-white/5 hover:border-white/20 hover:bg-white/5"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold ${
                          cam.filterGroup === "instax"
                            ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                            : cam.filterGroup === "y2k-digital"
                            ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {cam.category}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {cam.brand}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white tracking-tight line-clamp-1">
                      {cam.name}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 line-clamp-1">
                      {cam.badge}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-amber-300 font-semibold">
                      {cam.priceRangeTry}
                    </span>
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: cam.signatureColor.hex }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 4. SELECTED CAMERA SHOWCASE CARD */}
        <div className="rounded-3xl bg-camera-card/90 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 shadow-2xl mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-white/10">
            {/* Left 4 Cols: Retro Camera Visual with Clean Fallback */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-3 px-2">
                <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5 font-semibold">
                  <Camera className="w-3.5 h-3.5 text-amber-400" />
                  <span>Gövde &amp; Lens Önizleme</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-amber-300">
                  {currentCamera.eraTag}
                </span>
              </div>

              <RetroDeviceVisual
                camera={currentCamera}
                flashActive={flashForced}
                dateStampActive={dateStampOn}
                wbTone={wbSetting}
              />
            </div>

            {/* Right 8 Cols: Model Metadata, Specs, Features & Scores */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
                    {currentCamera.brand}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold">
                    {currentCamera.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    Tahmini Fiyat: {currentCamera.priceRangeTry}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {currentCamera.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                  {currentCamera.badge} • {currentCamera.sensorAndLens.sensor}
                </p>

                {/* Best Use Case Highlight */}
                <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-black/40 to-rose-500/10 border border-white/10">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>En İyi Kullanım Senaryosu</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                    {currentCamera.bestUseCase}
                  </p>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-4 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">OPTİK &amp; LENS</span>
                    <span className="text-white font-semibold line-clamp-2 block mt-0.5">
                      {currentCamera.sensorAndLens.lens}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">ZOOM / ODAK</span>
                    <span className="text-cyan-300 font-semibold line-clamp-2 block mt-0.5">
                      {currentCamera.sensorAndLens.zoom}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">EKRAN / BASKI</span>
                    <span className="text-amber-300 font-semibold line-clamp-2 block mt-0.5">
                      {currentCamera.sensorAndLens.displayOrPrint}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">DEPOLAMA &amp; GÜÇ</span>
                    <span className="text-emerald-300 font-semibold line-clamp-2 block mt-0.5">
                      {currentCamera.sensorAndLens.storageAndPort}
                    </span>
                  </div>
                </div>

                {/* Highlighted Retro Features Pills */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {currentCamera.retroFeatures.map((feat) => (
                    <span
                      key={feat}
                      className="px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-200 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Retro Scores Matrix */}
              <div className="mt-5 bg-black/50 border border-white/5 rounded-2xl p-4">
                <div className="text-[11px] font-mono text-zinc-400 mb-2.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    Retro Karakter Puanları
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">10 Üzerinden</span>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Nostalji Hissi", val: currentCamera.scores.nostalgiaVibe, bar: "bg-amber-500" },
                    { label: "Taşınabilirlik", val: currentCamera.scores.portability, bar: "bg-cyan-500" },
                    { label: "Flaş Dokusu", val: currentCamera.scores.flashLook, bar: "bg-rose-500" },
                    { label: "Bas-Çek Kolaylık", val: currentCamera.scores.easeOfUse, bar: "bg-emerald-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className="text-zinc-400 truncate">{item.label}</span>
                        <span className="text-white font-bold">{item.val}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${item.bar}`}
                          style={{ width: `${item.val * 10}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Model Specific Verdict & Pro Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-0.5">
                  ★ Neden Tercih Edilmeli?
                </span>
                <p className="text-xs sm:text-sm text-zinc-200 leading-snug">
                  {currentCamera.strongestSide}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-0.5">
                  ⚠ Çekerken Dikkat Edilmesi Gereken
                </span>
                <p className="text-xs sm:text-sm text-zinc-300 leading-snug">
                  {currentCamera.watchOutFor}
                </p>
              </div>
            </div>
          </div>

          {/* Selected Camera Specific Setting Strip */}
          <div className="mt-5 p-4 rounded-2xl bg-black/50 border border-white/10">
            <div className="text-[11px] font-mono uppercase text-cyan-400 font-bold mb-3 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              <span>{currentCamera.name} İçin Önerilen Altın Ayarlar</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] font-mono text-amber-300 font-bold mb-1">⚡ Flaş Modu</div>
                <p className="text-zinc-300 leading-relaxed">{currentCamera.recommendedSettings.flashMode}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] font-mono text-cyan-300 font-bold mb-1">☀️ Pozlama (EV)</div>
                <p className="text-zinc-300 leading-relaxed">{currentCamera.recommendedSettings.exposureComp}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] font-mono text-rose-300 font-bold mb-1">🎨 Beyaz Dengesi</div>
                <p className="text-zinc-300 leading-relaxed">{currentCamera.recommendedSettings.whiteBalance}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] font-mono text-emerald-300 font-bold mb-1">📅 Tarih &amp; Mesafe</div>
                <p className="text-zinc-300 leading-relaxed">{currentCamera.recommendedSettings.dateStampAndDistance}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. INTERACTIVE RETRO SHOOTING SETTINGS & GUIDE PANEL */}
        <div className="rounded-3xl bg-camera-card/95 border border-amber-500/20 p-6 sm:p-8 shadow-2xl mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 font-bold uppercase mb-1">
                <Sliders className="w-3.5 h-3.5" />
                <span>İnteraktif Retro Çekim Rehberi</span>
              </div>
              <h3 className="text-xl sm:text-3xl font-extrabold text-white">
                Gerçek Y2K &amp; Analog Film Tonunu Yakalayın
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Aşağıdaki 4 retro ayarı değiştirip canlı vizör etkisini test edin ve neden işe yaradıklarını keşfedin.
              </p>
            </div>

            {/* Interactive Controls Bar */}
            <div className="flex flex-wrap items-center gap-2 bg-black/60 p-2 rounded-2xl border border-white/10 text-xs font-mono">
              <button
                onClick={() => {
                  setFlashForced((v) => !v);
                  setActiveGuideId("flash");
                }}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  flashForced
                    ? "bg-amber-500 text-black shadow-glow"
                    : "bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Flaş: {flashForced ? "Zorunlu Açık" : "Kapalı"}</span>
              </button>

              <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
                {(["-0.7", "-0.3", "0.0"] as const).map((ev) => (
                  <button
                    key={ev}
                    onClick={() => {
                      setEvSetting(ev);
                      setActiveGuideId("ev");
                    }}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      evSetting === ev
                        ? "bg-cyan-500 text-black"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {ev} EV
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
                {[
                  { id: "cloudy", label: "Bulutlu WB" },
                  { id: "shade", label: "Gölge WB" },
                  { id: "auto", label: "Oto WB" },
                ].map((wb) => (
                  <button
                    key={wb.id}
                    onClick={() => {
                      setWbSetting(wb.id as "cloudy" | "shade" | "auto");
                      setActiveGuideId("wb");
                    }}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      wbSetting === wb.id
                        ? "bg-rose-500 text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {wb.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setDateStampOn((v) => !v);
                  setActiveGuideId("datestamp");
                }}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  dateStampOn
                    ? "bg-orange-500 text-black"
                    : "bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Tarih: {dateStampOn ? "Açık" : "Kapalı"}</span>
              </button>
            </div>
          </div>

          {/* Live Retro Sample Viewfinder & 4 Interactive Guide Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
            {/* Left 5 cols: Simulated Live Retro Output Window */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-black/80 border border-white/10 p-4 overflow-hidden relative">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-3">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Eye className="w-3.5 h-3.5" />
                  CANLI Y2K VİZÖR SİMÜLASYONU
                </span>
                <span>{currentCamera.name}</span>
              </div>

              {/* Stylized vector/gradient photo scene that reacts to Flash / EV / WB / DateStamp */}
              <div
                className="relative h-52 rounded-xl overflow-hidden border border-white/10 transition-all duration-500 flex flex-col justify-between p-3"
                style={{
                  filter: simulatedFrameFilter,
                  background: flashForced
                    ? "radial-gradient(circle at 50% 42%, rgba(254,243,199,0.92) 0%, rgba(120,53,15,0.55) 38%, rgba(9,9,11,0.98) 85%)"
                    : "linear-gradient(160deg, #1e293b 0%, #7c2d12 52%, #09090b 100%)",
                }}
              >
                {/* Simulated City Skyline / Cafe Silhouette Shapes */}
                <div className="flex items-center justify-between text-[10px] font-mono text-white/90 z-10">
                  <span className="px-1.5 py-0.5 rounded bg-black/50 border border-white/20">
                    {flashForced ? "⚡ FORCED FLASH" : "NO FLASH"}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-black/50 border border-white/20">
                    {evSetting} EV • {wbSetting === "cloudy" ? "CLOUDY" : wbSetting === "shade" ? "SHADE" : "AWB"}
                  </span>
                </div>

                {/* Stylized subject silhouette & bokeh circles */}
                <div className="flex items-center justify-center relative my-auto">
                  <div className="w-20 h-20 rounded-full bg-amber-300/20 blur-md absolute -left-2" />
                  <div className="w-16 h-16 rounded-full bg-rose-400/20 blur-md absolute right-2 top-0" />
                  <div className="relative flex flex-col items-center">
                    <div
                      className={`w-11 h-11 rounded-full border-2 ${
                        flashForced
                          ? "bg-amber-100/85 border-white shadow-[0_0_25px_rgba(255,255,255,0.65)]"
                          : "bg-amber-900/60 border-amber-300/40"
                      }`}
                    />
                    <div
                      className={`w-20 h-10 rounded-t-3xl mt-1 ${
                        flashForced ? "bg-zinc-200/80" : "bg-zinc-800/80"
                      }`}
                    />
                  </div>
                </div>

                {/* Bottom viewfinder framing guides + Date Stamp */}
                <div className="flex items-end justify-between z-10">
                  <span className="text-[9px] font-mono text-white/70 bg-black/50 px-1.5 py-0.5 rounded flex items-center gap-1">
                    <Focus className="w-3 h-3 text-emerald-400" />
                    Mesafe: {flashForced ? "1.2m - 1.8m" : "0.8m - ∞"}
                  </span>
                  {dateStampOn && (
                    <span className="font-mono text-xs font-black tracking-widest text-orange-400 drop-shadow-[0_0_8px_rgba(249,115,22,0.9)] bg-black/40 px-1.5 rounded">
                      &apos;04 11 25
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 text-[11px] text-zinc-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                <strong className="text-amber-300 block mb-0.5">Seçili Kombinasyon Etkisi:</strong>
                {flashForced
                  ? "Zorunlu Flaş ön planı net aydınlatıp arka planı karartıyor; "
                  : "Doğal ortam ışığı korunuyor; "}
                {evSetting !== "0.0"
                  ? `${evSetting} EV ile beyaz patlamalar bastırılıp renkler koyulaştırılıyor, `
                  : "0.0 EV standart aydınlık veriyor, "}
                {wbSetting === "auto"
                  ? "Oto WB ile daha nötr Y2K dijital tonlar elde ediliyor."
                  : "sıcak beyaz dengesi altın analog film tonu katıyor."}
              </div>
            </div>

            {/* Right 7 cols: 4 Selectable Guide Cards */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {retroSettingGuides.map((g) => {
                  const isActive = g.id === activeGuideId;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setActiveGuideId(g.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isActive
                          ? "bg-amber-500/20 border-amber-500 text-white shadow-glow"
                          : "bg-black/40 border-white/10 text-zinc-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase text-amber-400 font-bold mb-1">
                        {g.id === "flash"
                          ? "⚡ Flaş"
                          : g.id === "ev"
                          ? "☀️ EV"
                          : g.id === "wb"
                          ? "🎨 WB"
                          : "📅 Mesafe"}
                      </div>
                      <div className="text-xs font-bold leading-snug line-clamp-2">
                        {g.title.split("(")[0].trim()}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Setting Guide Deep Details */}
              <div className="flex-1 rounded-2xl bg-camera-darkest/90 border border-white/10 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                        {activeGuide.subtitle}
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold text-white">
                        {activeGuide.title}
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                      Öneri: {activeGuide.recommendedValue}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed mb-3">
                    {activeGuide.whyItWorks}
                  </p>

                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-100 mb-3">
                    <strong className="text-cyan-300 font-mono block mb-0.5">
                      ✨ Görsel Etki:
                    </strong>
                    {activeGuide.visualEffect}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-zinc-200">
                    <span className="font-mono text-[10px] font-bold text-amber-400 uppercase block mb-1">
                      ★ Altın İpucu
                    </span>
                    {activeGuide.proTip}
                  </div>
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-zinc-300">
                    <span className="font-mono text-[10px] font-bold text-rose-400 uppercase block mb-1">
                      ✕ Yaygın Hata
                    </span>
                    {activeGuide.avoidMistake}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6. "NELER ÇEKİLİR / EN İYİ SENARYOLAR" ETİKETLERİ & REÇETELERİ */}
        <div className="rounded-3xl bg-camera-card/90 border border-white/10 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono uppercase text-rose-400 font-bold mb-1 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" />
                <span>Neler Çekilir / En İyi Senaryolar</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Senaryoya Göre Hazır Retro Reçeteleri
              </h3>
            </div>

            {/* Scenario Tags */}
            <div className="flex flex-wrap gap-2">
              {retroScenarios.map((sc) => {
                const Icon = scenarioIcons[sc.id];
                const isActive = sc.id === activeScenarioId;
                return (
                  <button
                    key={sc.id}
                    onClick={() => applyScenarioPreset(sc.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-amber-500 to-rose-500 text-black shadow-lg"
                        : "bg-black/60 text-zinc-300 hover:text-white border border-white/10 hover:border-white/25"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{sc.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Scenario Recommendation Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-camera-darkest/90 border border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                  {activeScenario.visualMood}
                </span>
                <h4 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {activeScenario.label}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  {activeScenario.tagline}
                </p>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 max-w-md">
                <strong className="font-mono text-amber-400 block mb-0.5">
                  💡 Saha İpucu:
                </strong>
                {activeScenario.tip}
              </div>
            </div>

            {/* Scenario Settings Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] font-mono text-amber-400 font-bold block mb-1">
                  ⚡ FLAŞ MODU
                </span>
                <span className="text-zinc-200">{activeScenario.recommendedSettings.flash}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] font-mono text-cyan-400 font-bold block mb-1">
                  ☀️ POZLAMA (EV)
                </span>
                <span className="text-zinc-200">{activeScenario.recommendedSettings.ev}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] font-mono text-rose-400 font-bold block mb-1">
                  🎨 BEYAZ DENGESİ
                </span>
                <span className="text-zinc-200">{activeScenario.recommendedSettings.whiteBalance}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-1">
                  📅 TARİH &amp; MESAFE
                </span>
                <span className="text-zinc-200">{activeScenario.recommendedSettings.distanceAndStamp}</span>
              </div>
            </div>

            {/* Recommended Retro Cameras for This Scenario */}
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-zinc-400">
                  Bu senaryoda önerilen kameralar:
                </span>
                {activeScenario.recommendedCameraIds.map((id) => {
                  const cam = retroSpecsData.find((c) => c.id === id);
                  if (!cam) return null;
                  const isCurrent = cam.id === currentCamera.id;
                  return (
                    <button
                      key={cam.id}
                      onClick={() => {
                        setFilterCategory("all");
                        setSelectedCameraId(cam.id);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-amber-500 text-black"
                          : "bg-white/10 text-zinc-200 hover:bg-white/20"
                      }`}
                    >
                      {cam.name}
                    </button>
                  );
                })}
              </div>

              <span className="text-[10px] font-mono text-emerald-400">
                ✓ Senaryo önayarları canlı vizöre uygulandı
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
