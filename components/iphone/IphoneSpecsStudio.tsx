"use client";

import React, { useState, useMemo } from "react";
import {
  iphoneSpecsData,
  samsungSSpecsData,
  samsungZSpecsData,
  samsungASpecsData,
  samsungSpecsData,
  huaweiSpecsData,
  xiaomiSpecsData,
  retroSpecsData,
  allDevices,
} from "@/data/devices";
import { DeviceModelSpec, DeviceBrand, ShootingCategoryKey } from "@/types";
import { DeviceBackViewVisual } from "./DeviceBackViewVisual";
import {
  Smartphone,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Moon,
  Users,
  Compass,
  Mountain,
  UtensilsCrossed,
  Video,
  Award,
  Layers,
  Search,
  CheckCircle2,
  Flame,
  Aperture,
  Sliders,
  Filter,
  Maximize2,
  Minimize2,
  Check,
  Film,
} from "lucide-react";

export function IphoneSpecsStudio() {
  const [activeBrand, setActiveBrand] = useState<DeviceBrand>("apple");
  const [samsungSubTab, setSamsungSubTab] = useState<"s-series" | "z-series" | "a-series">("s-series");
  const [huaweiSubTab, setHuaweiSubTab] = useState<"pura" | "mate" | "nova">("pura");
  const [xiaomiSubTab, setXiaomiSubTab] = useState<"xiaomi-leica" | "xiaomi-t" | "redmi-note" | "poco">("xiaomi-leica");
  const [selectedModelId, setSelectedModelId] = useState<string>("iphone-17-pro-max");
  const [activeCategory, setActiveCategory] = useState<ShootingCategoryKey>("portrait");
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Memoized sub-series slices
  const huaweiPuraModels = useMemo(() => huaweiSpecsData.filter((m) => m.huaweiSubSeries === "pura"), []);
  const huaweiMateModels = useMemo(() => huaweiSpecsData.filter((m) => m.huaweiSubSeries === "mate"), []);
  const huaweiNovaModels = useMemo(() => huaweiSpecsData.filter((m) => m.huaweiSubSeries === "nova"), []);
  const xiaomiLeicaModels = useMemo(() => xiaomiSpecsData.filter((m) => m.xiaomiSubSeries === "xiaomi-leica"), []);
  const xiaomiTModels = useMemo(() => xiaomiSpecsData.filter((m) => m.xiaomiSubSeries === "xiaomi-t"), []);
  const redmiNoteModels = useMemo(() => xiaomiSpecsData.filter((m) => m.xiaomiSubSeries === "redmi-note"), []);
  const pocoModels = useMemo(() => xiaomiSpecsData.filter((m) => m.xiaomiSubSeries === "poco"), []);

  // Brand models based on active brand and active sub-tab
  const currentStudioModels: DeviceModelSpec[] = useMemo(() => {
    if (activeBrand === "apple") {
      return iphoneSpecsData;
    }
    if (activeBrand === "samsung") {
      if (samsungSubTab === "s-series") return samsungSSpecsData;
      if (samsungSubTab === "z-series") return samsungZSpecsData;
      return samsungASpecsData;
    }
    if (activeBrand === "huawei") {
      if (huaweiSubTab === "pura") return huaweiPuraModels;
      if (huaweiSubTab === "mate") return huaweiMateModels;
      return huaweiNovaModels;
    }
    // Xiaomi
    if (xiaomiSubTab === "xiaomi-leica") return xiaomiLeicaModels;
    if (xiaomiSubTab === "xiaomi-t") return xiaomiTModels;
    if (xiaomiSubTab === "redmi-note") return redmiNoteModels;
    return pocoModels;
  }, [activeBrand, samsungSubTab, huaweiSubTab, xiaomiSubTab, huaweiPuraModels, huaweiMateModels, huaweiNovaModels, xiaomiLeicaModels, xiaomiTModels, redmiNoteModels, pocoModels]);

  // Handle main brand switch
  const handleBrandSwitch = (brand: DeviceBrand) => {
    setActiveBrand(brand);
    setFilterType("all");
    setSearchQuery("");
    if (brand === "apple") {
      setSelectedModelId("iphone-17-pro-max");
    } else if (brand === "samsung") {
      setSelectedModelId(
        samsungSubTab === "s-series"
          ? "samsung-s25-ultra"
          : samsungSubTab === "z-series"
          ? "samsung-z-fold8-ultra"
          : "samsung-a56"
      );
    } else if (brand === "huawei") {
      setSelectedModelId(
        huaweiSubTab === "pura"
          ? "huawei-pura-80-ultra"
          : huaweiSubTab === "mate"
          ? "huawei-mate-70-pro"
          : "huawei-nova-14-pro"
      );
    } else {
      setSelectedModelId(
        xiaomiSubTab === "xiaomi-leica"
          ? "xiaomi-15-ultra"
          : xiaomiSubTab === "xiaomi-t"
          ? "xiaomi-14t-pro"
          : xiaomiSubTab === "redmi-note"
          ? "redmi-note-14-pro-plus-5g"
          : "poco-f6-pro"
      );
    }
  };

  // Handle Samsung sub-studio switch
  const handleSamsungSubSwitch = (sub: "s-series" | "z-series" | "a-series") => {
    setSamsungSubTab(sub);
    setFilterType("all");
    setSearchQuery("");
    if (sub === "s-series") {
      setSelectedModelId("samsung-s25-ultra");
    } else if (sub === "z-series") {
      setSelectedModelId("samsung-z-fold8-ultra");
    } else {
      setSelectedModelId("samsung-a56");
    }
  };

  // Handle Huawei sub-studio switch
  const handleHuaweiSubSwitch = (sub: "pura" | "mate" | "nova") => {
    setHuaweiSubTab(sub);
    setFilterType("all");
    setSearchQuery("");
    if (sub === "pura") {
      setSelectedModelId("huawei-pura-80-ultra");
    } else if (sub === "mate") {
      setSelectedModelId("huawei-mate-70-pro");
    } else {
      setSelectedModelId("huawei-nova-14-pro");
    }
  };

  // Handle Xiaomi sub-studio switch
  const handleXiaomiSubSwitch = (sub: "xiaomi-leica" | "xiaomi-t" | "redmi-note" | "poco") => {
    setXiaomiSubTab(sub);
    setFilterType("all");
    setSearchQuery("");
    if (sub === "xiaomi-leica") setSelectedModelId("xiaomi-15-ultra");
    else if (sub === "xiaomi-t") setSelectedModelId("xiaomi-14t-pro");
    else if (sub === "redmi-note") setSelectedModelId("redmi-note-14-pro-plus-5g");
    else setSelectedModelId("poco-f6-pro");
  };

  // Filter models
  const filteredModels = useMemo(() => {
    return currentStudioModels.filter((m) => {
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = m.name.toLowerCase().includes(query);
        const matchesSeries = m.series.toLowerCase().includes(query);
        const matchesBadge = m.badge.toLowerCase().includes(query);
        const matchesBest = m.bestShootingType.toLowerCase().includes(query);
        const matchesColor = m.signatureColor?.name?.toLowerCase().includes(query);
        if (!matchesName && !matchesSeries && !matchesBadge && !matchesBest && !matchesColor) {
          return false;
        }
      }

      // Category / Type filter
      if (filterType === "all") return true;

      if (activeBrand === "apple") {
        if (filterType === "pro") return m.isPro;
        if (filterType === "standard") return !m.isPro && !m.id.includes("se") && !m.id.includes("air") && !m.id.endsWith("e");
        if (filterType === "special") return m.id.includes("se") || m.id.includes("air") || m.id.endsWith("e");
      } else if (activeBrand === "samsung") {
        if (samsungSubTab === "s-series") {
          if (filterType === "ultra") return m.id.includes("ultra");
          if (filterType === "standard") return !m.id.includes("ultra") && !m.id.includes("fe") && !m.id.includes("edge");
          if (filterType === "fe-edge") return m.id.includes("fe") || m.id.includes("edge");
        } else if (samsungSubTab === "z-series") {
          if (filterType === "fold") return m.chassisDesign?.formFactor === "fold" || m.id.includes("fold");
          if (filterType === "flip") return m.chassisDesign?.formFactor === "flip" || m.id.includes("flip");
        } else {
          // A Series
          if (filterType === "a50") return m.id.includes("a56") || m.id.includes("a55") || m.id.includes("a54");
          if (filterType === "a30-down") return m.id.includes("a36") || m.id.includes("a35") || m.id.includes("a25") || m.id.includes("a16");
        }
      } else if (activeBrand === "huawei") {
        if (huaweiSubTab === "pura") {
          if (filterType === "ultra") return m.id.includes("ultra");
          if (filterType === "pro-standard") return !m.id.includes("ultra");
        } else if (huaweiSubTab === "mate") {
          if (filterType === "fold") return m.chassisDesign?.formFactor === "fold" || m.id.includes("mate-x");
          if (filterType === "pro") return !m.id.includes("mate-x");
        } else {
          // nova filters
          if (filterType === "pro") return m.isPro;
          if (filterType === "standard") return !m.isPro;
        }
      } else {
        // Xiaomi / Redmi / POCO filters
        if (xiaomiSubTab === "xiaomi-leica") {
          if (filterType === "ultra") return m.id.includes("ultra");
          if (filterType === "pro") return m.isPro && !m.id.includes("ultra");
          if (filterType === "standard") return !m.isPro;
        } else if (xiaomiSubTab === "xiaomi-t") {
          if (filterType === "pro") return m.isPro;
          if (filterType === "standard") return !m.isPro;
        } else if (xiaomiSubTab === "redmi-note") {
          if (filterType === "pro-plus") return m.id.includes("pro-plus");
          if (filterType === "pro") return m.id.includes("pro") && !m.id.includes("pro-plus");
          if (filterType === "standard") return !m.id.includes("pro");
        } else {
          // poco
          if (filterType === "f-series") return m.id.startsWith("poco-f");
          if (filterType === "x-series") return m.id.startsWith("poco-x");
        }
      }

      return true;
    });
  }, [currentStudioModels, filterType, searchQuery, activeBrand, samsungSubTab, huaweiSubTab, xiaomiSubTab]);

  // Current selected model
  const currentModel: DeviceModelSpec = useMemo(() => {
    const found = allDevices.find((m) => m.id === selectedModelId);
    if (found) return found;
    return currentStudioModels[0] || iphoneSpecsData[0];
  }, [selectedModelId, currentStudioModels]);

  // Category definitions
  const categories: {
    key: ShootingCategoryKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    accentColor: string;
  }[] = [
    { key: "portrait", label: "Portre & İnsan", icon: Users, accentColor: "text-amber-400" },
    { key: "night", label: "Gece & Düşük Işık", icon: Moon, accentColor: "text-indigo-400" },
    { key: "street", label: "Sokak & Şehir", icon: Compass, accentColor: "text-cyan-400" },
    { key: "landscape", label: "Manzara & Doğa", icon: Mountain, accentColor: "text-emerald-400" },
    { key: "foodMacro", label: "Yemek & Makro", icon: UtensilsCrossed, accentColor: "text-rose-400" },
    { key: "video", label: "Video & Sinematik", icon: Video, accentColor: "text-purple-400" },
  ];

  const activeRecipe = currentModel.recipes[activeCategory] || currentModel.recipes.portrait;

  // Average Score (handles both 0-10 and 0-100 scales gracefully)
  const normalizeScore = (v: number) => (v > 10 ? v / 10 : v);
  const averageScore = useMemo(() => {
    const s = currentModel.evaluation.scoreOverview;
    const scores = [s.night, s.portrait, s.street, s.macro, s.landscape].map(normalizeScore);
    if (s.video) scores.push(normalizeScore(s.video));
    const sum = scores.reduce((acc, val) => acc + val, 0);
    return (sum / scores.length).toFixed(1);
  }, [currentModel]);

  const totalAllCount = allDevices.length;

  return (
    <section id="iphone-studio" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-camera-darkest">
      {/* Dynamic Background Glows */}
      <div
        className={`absolute top-1/4 left-10 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none transition-colors duration-700 ${
          activeBrand === "apple"
            ? "bg-amber-500/10"
            : activeBrand === "samsung"
            ? samsungSubTab === "s-series"
              ? "bg-cyan-500/10"
              : samsungSubTab === "z-series"
              ? "bg-purple-500/10"
              : "bg-teal-500/10"
            : activeBrand === "huawei"
            ? "bg-red-500/10"
            : "bg-orange-500/10"
        }`}
      />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono mb-4 shadow-sm transition-colors ${
              activeBrand === "apple"
                ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                : activeBrand === "samsung"
                ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                : activeBrand === "huawei"
                ? "bg-red-500/10 border-red-500/30 text-red-400"
                : "bg-orange-500/10 border-orange-500/30 text-orange-400"
            }`}
          >
            <Smartphone className="w-4 h-4 animate-pulse" />
            <span>Cihaz & Sensör Stüdyosu ({totalAllCount} Telefon + {retroSpecsData.length} Retro Kamera)</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Cihazınızın Sensör Sınırlarını Keşfedin
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            iPhone 12 - 18 Pro Max, Samsung Galaxy S/Z/A serisi, Huawei Pura/Mate/nova XMAGE ve Xiaomi Leica, T Serisi, Redmi Note & POCO ailesi için optik rehber, tek imza lansman rengi ve çekim reçeteleri.
          </p>
        </div>

        {/* 1. BRAND & STUDIO SWITCHER TABS */}
        <div className="flex items-center justify-center mb-6">
          <div className="p-1.5 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-xl flex flex-wrap items-center justify-center gap-2 shadow-2xl">
            <button
              onClick={() => handleBrandSwitch("apple")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeBrand === "apple"
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-glow font-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-base">🍎</span>
              <span>Apple iPhone ({iphoneSpecsData.length})</span>
            </button>

            <button
              onClick={() => handleBrandSwitch("samsung")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeBrand === "samsung"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-cyanGlow font-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-base">🌌</span>
              <span>Samsung Galaxy ({samsungSpecsData.length})</span>
            </button>

            <button
              onClick={() => handleBrandSwitch("huawei")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeBrand === "huawei"
                  ? "bg-gradient-to-r from-red-500 via-rose-600 to-amber-600 text-white shadow-[0_0_25px_rgba(239,68,68,0.5)] font-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-base">🔴</span>
              <span>Huawei XMAGE ({huaweiSpecsData.length})</span>
            </button>

            <button
              onClick={() => handleBrandSwitch("xiaomi")}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeBrand === "xiaomi"
                  ? "bg-gradient-to-r from-orange-500 via-red-500 to-rose-600 text-white shadow-[0_0_25px_rgba(249,115,22,0.5)] font-black"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-base">🔸</span>
              <span>Xiaomi & POCO ({xiaomiSpecsData.length})</span>
            </button>

            <a
              href="#retro-studio"
              className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-gradient-to-r hover:from-amber-500 hover:to-rose-500 hover:text-black hover:border-transparent"
            >
              <Film className="w-4 h-4" />
              <span>Retro Stüdyosu ({retroSpecsData.length})</span>
            </a>
          </div>
        </div>

        {/* 2A. SAMSUNG SUB-STUDIO SELECTOR */}
        {activeBrand === "samsung" && (
          <div className="max-w-2xl mx-auto mb-8 p-1.5 rounded-2xl bg-camera-card/90 border border-cyan-500/20 backdrop-blur-md flex flex-wrap items-center justify-between gap-1.5 shadow-xl animate-in fade-in duration-300">
            <button
              onClick={() => handleSamsungSubSwitch("s-series")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                samsungSubTab === "s-series"
                  ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-black shadow-cyanGlow"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>S Serisi ({samsungSSpecsData.length})</span>
            </button>

            <button
              onClick={() => handleSamsungSubSwitch("z-series")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                samsungSubTab === "z-series"
                  ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Fold & Flip ({samsungZSpecsData.length})</span>
            </button>

            <button
              onClick={() => handleSamsungSubSwitch("a-series")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                samsungSubTab === "a-series"
                  ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>A Serisi ({samsungASpecsData.length})</span>
            </button>
          </div>
        )}

        {/* 2B. HUAWEI SUB-STUDIO SELECTOR */}
        {activeBrand === "huawei" && (
          <div className="max-w-2xl mx-auto mb-8 p-1.5 rounded-2xl bg-camera-card/90 border border-red-500/20 backdrop-blur-md flex flex-wrap items-center justify-between gap-1.5 shadow-xl animate-in fade-in duration-300">
            <button
              onClick={() => handleHuaweiSubSwitch("pura")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                huaweiSubTab === "pura"
                  ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Aperture className="w-3.5 h-3.5" />
              <span>Pura / P Serisi ({huaweiPuraModels.length})</span>
            </button>

            <button
              onClick={() => handleHuaweiSubSwitch("mate")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                huaweiSubTab === "mate"
                  ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Mate Serisi ({huaweiMateModels.length})</span>
            </button>

            <button
              onClick={() => handleHuaweiSubSwitch("nova")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                huaweiSubTab === "nova"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>nova Serisi ({huaweiNovaModels.length})</span>
            </button>
          </div>
        )}

        {/* 2C. XIAOMI & REDMI & POCO SUB-STUDIO SELECTOR */}
        {activeBrand === "xiaomi" && (
          <div className="max-w-3xl mx-auto mb-8 p-1.5 rounded-2xl bg-camera-card/90 border border-orange-500/20 backdrop-blur-md flex flex-wrap items-center justify-between gap-1.5 shadow-xl animate-in fade-in duration-300">
            <button
              onClick={() => handleXiaomiSubSwitch("xiaomi-leica")}
              className={`flex-1 min-w-[140px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                xiaomiSubTab === "xiaomi-leica"
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Aperture className="w-3.5 h-3.5" />
              <span>Xiaomi Leica ({xiaomiLeicaModels.length})</span>
            </button>

            <button
              onClick={() => handleXiaomiSubSwitch("xiaomi-t")}
              className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                xiaomiSubTab === "xiaomi-t"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>T Serisi ({xiaomiTModels.length})</span>
            </button>

            <button
              onClick={() => handleXiaomiSubSwitch("redmi-note")}
              className={`flex-1 min-w-[130px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                xiaomiSubTab === "redmi-note"
                  ? "bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Redmi Note ({redmiNoteModels.length})</span>
            </button>

            <button
              onClick={() => handleXiaomiSubSwitch("poco")}
              className={`flex-1 min-w-[105px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                xiaomiSubTab === "poco"
                  ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-black shadow-lg"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>POCO ({pocoModels.length})</span>
            </button>
          </div>
        )}

        {/* 2D. DEDICATED FEATURE BANNERS */}
        {activeBrand === "samsung" && samsungSubTab === "z-series" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-black/60 border border-purple-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  Katlanabilir İnovasyon & FlexCam Avantajı
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  Galaxy Z serisi, harici tripod olmadan 90° açıyla kendi başına dik durabilir; Kapak Ekranında Dual Preview ile arka kameradan yüksek kaliteli selfie'ler ve 90'lar el kamerası (Camcorder) tutuşu sağlar.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-purple-500/20 text-purple-200 border border-purple-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              Flex Stand & Dual Preview
            </div>
          </div>
        )}

        {activeBrand === "samsung" && samsungSubTab === "a-series" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 via-teal-950/30 to-black/60 border border-teal-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  Galaxy A Serisi • Fiyat/Performans & Key Island Tasarımı
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  50MP OIS ana kamera, Nightography, Super HDR 10-bit video ve Key Island ergonomisiyle günlük mobil fotoğrafçılıkta segmentinin en çok satan F/P modelleri.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-teal-500/20 text-teal-200 border border-teal-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              50MP OIS & Super HDR
            </div>
          </div>
        )}

        {activeBrand === "huawei" && huaweiSubTab === "pura" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-red-950/50 via-rose-950/30 to-black/70 border border-red-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-500/20 text-red-300 flex items-center justify-center shrink-0">
                <Aperture className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  XMAGE & 1 İnç Geri Çekilebilir (Retractable) Lens Teknolojisi
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  DXOMARK #1 zirve puanlı Huawei Pura serisi: 1 inç mekanik açılan lens, f/1.4 - f/4.0 fiziksel 10 kademeli diyafram, 300 km/s hız dondurma (Ultra Speed Snapshot) ve 35x süper makro telefoto.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-red-500/20 text-red-200 border border-red-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              1" Retractable & f/1.6-4.0
            </div>
          </div>
        )}

        {activeBrand === "huawei" && huaweiSubTab === "mate" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-950/50 via-orange-950/30 to-black/70 border border-amber-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  İş & İnovasyon Zirvesi • Star Ring & Red Maple Spektral Renk
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  Huawei Mate serisi: 4.6mm ultra ince katlanabilir Mate X6, Red Maple 1.5M spektral kanallı mutlak renk doğruluğu ve değişken diyaframlı efsanevi Star Ring tasarımı.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              Star Ring & Red Maple
            </div>
          </div>
        )}

        {activeBrand === "huawei" && huaweiSubTab === "nova" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-teal-950/30 to-black/70 border border-emerald-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  Vlog & Portre Uzmanı • 60MP 100° 4K Ön Kamera & Star Orbit
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  Huawei nova serisi: 60MP 100 derece ultra geniş açılı 4K ön kamera, 2x-5x selfie zoom, AI Best Expression göz kırpma düzeltme ve 6.88mm ultra ince şık kasa.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              60MP 4K Vlog & AI Expression
            </div>
          </div>
        )}

        {activeBrand === "xiaomi" && xiaomiSubTab === "xiaomi-leica" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-orange-950/50 via-red-950/30 to-black/70 border border-orange-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-300 flex items-center justify-center shrink-0">
                <Aperture className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  Leica Summilux Optik & 1 İnç Sony LYT-900 Sensör
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  Xiaomi × Leica ortaklığı: f/1.63 kademesiz değişken diyafram, 200MP periskop telefoto, Fastshot sokak modu ve Leica Authentic / Vibrant analog renk stilleri.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-orange-500/20 text-orange-200 border border-orange-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              1&quot; LYT-900 &amp; Leica
            </div>
          </div>
        )}

        {activeBrand === "xiaomi" && xiaomiSubTab === "xiaomi-t" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-950/50 via-orange-950/30 to-black/70 border border-amber-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  T Serisi • Erişilebilir Leica & 8K MasterCinema
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  Xiaomi T serisi: Light Fusion 900 sensör, Leica Summilux lensler, 10-bit Log ve MasterCinema HDR ile orta-üst segmentin Leica amiral alternatifi.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              Light Fusion 900 &amp; Leica
            </div>
          </div>
        )}

        {activeBrand === "xiaomi" && xiaomiSubTab === "redmi-note" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-rose-950/50 via-pink-950/30 to-black/70 border border-rose-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  Redmi Note • 200MP OIS &amp; FilmCamera F/P Şampiyonu
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  200MP Samsung HP3 OIS, 2x &amp; 4x sensör içi kayıpsız zoom, ProCut akıllı kadraj ve yerleşik vintage FilmCamera filtreleriyle Türkiye&apos;nin en popüler serisi.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-rose-500/20 text-rose-200 border border-rose-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              200MP OIS &amp; ProCut
            </div>
          </div>
        )}

        {activeBrand === "xiaomi" && xiaomiSubTab === "poco" && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-yellow-950/50 via-amber-950/30 to-black/70 border border-yellow-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-500/20 text-yellow-300 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  POCO • 8K Video &amp; f/1.59 Hız Canavarları
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed block">
                  POCO F6 Pro: 8K 24fps &amp; Light Fusion 800. POCO F6: f/1.59 Sony IMX882. POCO X6 Pro/X6: Snapdragon hızında OIS sıfır gecikmeli anlık çekim.
                </span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-yellow-500/20 text-yellow-200 border border-yellow-500/30 font-mono text-[10px] shrink-0 self-start sm:self-auto">
              8K Video &amp; f/1.59 OIS
            </div>
          </div>
        )}

        {/* 3. SEARCH & SUB-FILTERS */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          {/* Sub-Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {activeBrand === "apple" ? (
              <>
                <button
                  onClick={() => setFilterType("all")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    filterType === "all"
                      ? "bg-white text-black font-bold shadow-md"
                      : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                  }`}
                >
                  Tümü ({iphoneSpecsData.length})
                </button>
                <button
                  onClick={() => setFilterType("pro")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    filterType === "pro"
                      ? "bg-amber-500 text-black font-bold shadow-glow"
                      : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                  }`}
                >
                  Pro & Pro Max
                </button>
                <button
                  onClick={() => setFilterType("standard")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    filterType === "standard"
                      ? "bg-amber-500/80 text-black font-bold"
                      : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                  }`}
                >
                  Standart & Plus
                </button>
                <button
                  onClick={() => setFilterType("special")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    filterType === "special"
                      ? "bg-amber-500/80 text-black font-bold"
                      : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                  }`}
                >
                  Air & e / SE Serisi
                </button>
              </>
            ) : activeBrand === "samsung" ? (
              samsungSubTab === "s-series" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm S Serisi ({samsungSSpecsData.length})
                  </button>
                  <button
                    onClick={() => setFilterType("ultra")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "ultra"
                        ? "bg-cyan-500 text-black font-bold shadow-cyanGlow"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Ultra (100x Zoom & 200MP)
                  </button>
                  <button
                    onClick={() => setFilterType("standard")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "standard"
                        ? "bg-cyan-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Standart & Plus
                  </button>
                  <button
                    onClick={() => setFilterType("fe-edge")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "fe-edge"
                        ? "bg-cyan-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    FE & Edge Serisi
                  </button>
                </>
              ) : samsungSubTab === "z-series" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm Z Modelleri ({samsungZSpecsData.length})
                  </button>
                  <button
                    onClick={() => setFilterType("fold")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "fold"
                        ? "bg-purple-500 text-white font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Galaxy Z Fold (Büyük Ekran)
                  </button>
                  <button
                    onClick={() => setFilterType("flip")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "flip"
                        ? "bg-purple-500 text-white font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Galaxy Z Flip (FlexWindow & Vlog)
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm A Serisi ({samsungASpecsData.length})
                  </button>
                  <button
                    onClick={() => setFilterType("a50")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "a50"
                        ? "bg-teal-500 text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    A50 Serisi (Amiral Katili)
                  </button>
                  <button
                    onClick={() => setFilterType("a30-down")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "a30-down"
                        ? "bg-teal-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    A30 / A20 / A10 Serisi
                  </button>
                </>
              )
            ) : activeBrand === "huawei" ? (
              // Huawei Filters
              huaweiSubTab === "pura" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm Pura Modelleri ({huaweiPuraModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("ultra")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "ultra"
                        ? "bg-red-500 text-white font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Ultra (1" Retractable & RYYB)
                  </button>
                  <button
                    onClick={() => setFilterType("pro-standard")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro-standard"
                        ? "bg-red-500/80 text-white font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Pro & Standart & P60
                  </button>
                </>
              ) : huaweiSubTab === "mate" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm Mate Modelleri ({huaweiMateModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("fold")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "fold"
                        ? "bg-amber-500 text-black font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Katlanabilir (Mate X6)
                  </button>
                  <button
                    onClick={() => setFilterType("pro")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro"
                        ? "bg-amber-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Mate 70 / 50 Pro
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm nova Modelleri ({huaweiNovaModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("pro")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro"
                        ? "bg-emerald-500 text-black font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Pro (Çift Ön Portre & Diyafram)
                  </button>
                  <button
                    onClick={() => setFilterType("standard")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "standard"
                        ? "bg-emerald-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Ultra İnce (nova 13 / 12s)
                  </button>
                </>
              )
            ) : (
              xiaomiSubTab === "xiaomi-leica" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm Leica Modelleri ({xiaomiLeicaModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("ultra")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "ultra"
                        ? "bg-orange-500 text-black font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Ultra (1&quot; LYT-900 &amp; Periskop)
                  </button>
                  <button
                    onClick={() => setFilterType("pro")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro"
                        ? "bg-orange-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Pro Serisi (13 Pro)
                  </button>
                  <button
                    onClick={() => setFilterType("standard")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "standard"
                        ? "bg-orange-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Kompakt Amiral (14 / 15)
                  </button>
                </>
              ) : xiaomiSubTab === "xiaomi-t" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm T Serisi ({xiaomiTModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("pro")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro"
                        ? "bg-amber-500 text-black font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Pro (14T Pro / 13T Pro)
                  </button>
                  <button
                    onClick={() => setFilterType("standard")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "standard"
                        ? "bg-amber-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Standart (14T / 13T)
                  </button>
                </>
              ) : xiaomiSubTab === "redmi-note" ? (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm Redmi Note ({redmiNoteModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("pro-plus")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro-plus"
                        ? "bg-rose-500 text-white font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Pro+ (200MP OIS)
                  </button>
                  <button
                    onClick={() => setFilterType("pro")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "pro"
                        ? "bg-rose-500/80 text-white font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Pro Modelleri
                  </button>
                  <button
                    onClick={() => setFilterType("standard")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "standard"
                        ? "bg-rose-500/80 text-white font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Standart (4G / 5G)
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "all"
                        ? "bg-white text-black font-bold shadow-md"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    Tüm POCO ({pocoModels.length})
                  </button>
                  <button
                    onClick={() => setFilterType("f-series")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "f-series"
                        ? "bg-yellow-500 text-black font-bold shadow-lg"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    F Serisi (F6 / F6 Pro)
                  </button>
                  <button
                    onClick={() => setFilterType("x-series")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      filterType === "x-series"
                        ? "bg-yellow-500/80 text-black font-bold"
                        : "bg-camera-card text-zinc-400 hover:text-white border border-white/5"
                    }`}
                  >
                    X Serisi (X6 / X6 Pro)
                  </button>
                </>
              )
            )}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`${
                activeBrand === "apple"
                  ? "iPhone"
                  : activeBrand === "samsung"
                  ? samsungSubTab === "s-series"
                    ? "Galaxy S"
                    : samsungSubTab === "z-series"
                    ? "Galaxy Z Fold / Flip"
                    : "Galaxy A"
                  : activeBrand === "huawei"
                  ? huaweiSubTab === "pura"
                    ? "Huawei Pura / P"
                    : huaweiSubTab === "mate"
                    ? "Huawei Mate"
                    : "Huawei nova"
                  : xiaomiSubTab === "xiaomi-leica"
                  ? "Xiaomi Leica"
                  : xiaomiSubTab === "xiaomi-t"
                  ? "Xiaomi T Serisi"
                  : xiaomiSubTab === "redmi-note"
                  ? "Redmi Note"
                  : "POCO"
              } veya renk ara...`}
              className="w-full bg-camera-card border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-all font-mono"
            />
          </div>
        </div>

        {/* 4. MODEL SELECTION GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 mb-10 max-h-80 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10">
          {filteredModels.map((model) => {
            const isSelected = model.id === currentModel.id;
            const sigColor = model.signatureColor || {
              name: "Standart",
              hex: "#71717A",
            };
            const lensCount = model.chassisDesign?.lensCount || (model.isPro ? 3 : 2);

            return (
              <button
                key={model.id}
                onClick={() => setSelectedModelId(model.id)}
                className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? activeBrand === "apple"
                      ? "bg-gradient-to-b from-amber-500/20 to-camera-card border-amber-500 shadow-glow"
                      : activeBrand === "samsung"
                      ? samsungSubTab === "s-series"
                        ? "bg-gradient-to-b from-cyan-500/20 to-camera-card border-cyan-400 shadow-cyanGlow"
                        : samsungSubTab === "z-series"
                        ? "bg-gradient-to-b from-purple-500/20 to-camera-card border-purple-400 shadow-lg"
                        : "bg-gradient-to-b from-teal-500/20 to-camera-card border-teal-400 shadow-lg"
                      : activeBrand === "huawei"
                      ? "bg-gradient-to-b from-red-600/25 to-camera-card border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                      : "bg-gradient-to-b from-orange-500/25 to-camera-card border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                    : "bg-camera-card/80 border-white/5 hover:border-white/20 hover:bg-white/5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                        model.isPro
                          ? activeBrand === "apple"
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            : activeBrand === "samsung"
                            ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                            : activeBrand === "huawei"
                            ? "bg-red-500/20 text-red-300 border border-red-500/30"
                            : "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      {model.series}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-400">
                      {lensCount}L
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white tracking-tight line-clamp-1">
                    {model.name}
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 truncate max-w-[85%]">
                    <span
                      className="w-2 h-2 rounded-full shrink-0 border border-white/30"
                      style={{ backgroundColor: sigColor.hex }}
                    />
                    <span className="truncate">{sigColor.name.split("(")[0].trim()}</span>
                  </div>
                  {isSelected && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        activeBrand === "apple"
                          ? "bg-amber-400"
                          : activeBrand === "samsung"
                          ? samsungSubTab === "s-series"
                            ? "bg-cyan-400"
                            : samsungSubTab === "z-series"
                            ? "bg-purple-400"
                            : "bg-teal-400"
                          : activeBrand === "huawei"
                          ? "bg-red-400"
                          : "bg-orange-400"
                      }`}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* 5. SELECTED MODEL SHOWCASE CARD (Visual + Specs + Performance) */}
        <div className="rounded-3xl bg-camera-card/90 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 shadow-2xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-white/10">
            {/* Left 4 Cols: Realistic Back-View Device Visual */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-3 px-2">
                <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5 font-semibold">
                  <Aperture
                    className={`w-3.5 h-3.5 ${
                      activeBrand === "apple"
                        ? "text-amber-400"
                        : activeBrand === "samsung"
                        ? samsungSubTab === "s-series"
                          ? "text-cyan-400"
                          : samsungSubTab === "z-series"
                          ? "text-purple-400"
                          : "text-teal-400"
                        : activeBrand === "huawei"
                        ? "text-red-400"
                        : "text-orange-400"
                    }`}
                  />
                  <span>Şeffaf Arka Yüzey & Optik Kasa</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400">
                  {currentModel.releaseYear}
                </span>
              </div>

              {/* The Back-View Component with Single Iconic Launch Color */}
              <DeviceBackViewVisual device={currentModel} />
            </div>

            {/* Right 8 Cols: Title, Hardware & Score Radar */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg border text-xs font-mono font-bold ${
                      activeBrand === "apple"
                        ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                        : activeBrand === "samsung"
                        ? samsungSubTab === "s-series"
                          ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                          : samsungSubTab === "z-series"
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                          : "bg-teal-500/20 text-teal-300 border-teal-500/30"
                        : activeBrand === "huawei"
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                    }`}
                  >
                    {currentModel.series}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-white text-xs font-mono font-semibold">
                    {currentModel.badge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-mono">
                    {currentModel.generation}
                  </span>

                  {/* Single Iconic Launch Color Badge */}
                  {currentModel.signatureColor && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-black/60 border border-white/15 text-xs font-mono flex items-center gap-1.5 shadow-sm">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/30"
                        style={{ backgroundColor: currentModel.signatureColor.hex }}
                      />
                      <span className="text-zinc-300">
                        İkonik Lansman Rengi:{" "}
                        <strong className="text-white font-bold">
                          {currentModel.signatureColor.name}
                        </strong>
                      </span>
                    </span>
                  )}
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {currentModel.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 max-w-2xl leading-relaxed">
                  {currentModel.evaluation.verdictBadge} • {currentModel.hardware.mainSensor}
                </p>

                {/* BEST SHOOTING TYPE & RECOMMENDED SETTINGS HIGHLIGHT */}
                <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-black/40 to-cyan-500/10 border border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5 mb-1">
                        <Flame className="w-3.5 h-3.5" />
                        <span>En Performanslı Çekim Türü</span>
                      </div>
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        <span>{currentModel.bestShootingType}</span>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold mb-1">
                        Önerilen Lens / Kamera Ayarı
                      </div>
                      <div className="text-xs font-mono text-zinc-200 bg-black/60 px-2.5 py-1 rounded-lg border border-white/10 inline-block">
                        {currentModel.recommendedSetting}
                      </div>
                    </div>
                  </div>

                  {currentModel.evaluation.bestShootingScenarioDetails && (
                    <p className="text-xs text-zinc-300 mt-2.5 pt-2.5 border-t border-white/5 leading-relaxed">
                      💡 {currentModel.evaluation.bestShootingScenarioDetails}
                    </p>
                  )}
                </div>
              </div>

              {/* Performance Radar & Hardware Matrix */}
              <div className="mt-6">
                {/* Score Overview */}
                <div className="bg-black/50 border border-white/5 rounded-2xl p-4">
                  <div className="text-[11px] font-mono text-zinc-400 mb-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      Kamera Performans Puanı ({averageScore} / 10)
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">Sensör & Optik Değerlendirme</span>
                  </div>

                  <div className="grid grid-cols-6 gap-1.5 text-center">
                    <div>
                      <div className="h-10 bg-white/5 rounded flex flex-col justify-end p-0.5">
                        <div
                          className="bg-indigo-500 rounded-sm w-full transition-all duration-500"
                          style={{ height: `${Math.min(100, normalizeScore(currentModel.evaluation.scoreOverview.night) * 10)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 mt-1 block">Gece</span>
                    </div>
                    <div>
                      <div className="h-10 bg-white/5 rounded flex flex-col justify-end p-0.5">
                        <div
                          className="bg-amber-500 rounded-sm w-full transition-all duration-500"
                          style={{ height: `${Math.min(100, normalizeScore(currentModel.evaluation.scoreOverview.portrait) * 10)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 mt-1 block">Portre</span>
                    </div>
                    <div>
                      <div className="h-10 bg-white/5 rounded flex flex-col justify-end p-0.5">
                        <div
                          className="bg-cyan-500 rounded-sm w-full transition-all duration-500"
                          style={{ height: `${Math.min(100, normalizeScore(currentModel.evaluation.scoreOverview.street) * 10)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 mt-1 block">Sokak</span>
                    </div>
                    <div>
                      <div className="h-10 bg-white/5 rounded flex flex-col justify-end p-0.5">
                        <div
                          className="bg-rose-500 rounded-sm w-full transition-all duration-500"
                          style={{ height: `${Math.min(100, normalizeScore(currentModel.evaluation.scoreOverview.macro) * 10)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 mt-1 block">Makro</span>
                    </div>
                    <div>
                      <div className="h-10 bg-white/5 rounded flex flex-col justify-end p-0.5">
                        <div
                          className="bg-emerald-500 rounded-sm w-full transition-all duration-500"
                          style={{ height: `${Math.min(100, normalizeScore(currentModel.evaluation.scoreOverview.landscape) * 10)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 mt-1 block">Manzara</span>
                    </div>
                    <div>
                      <div className="h-10 bg-white/5 rounded flex flex-col justify-end p-0.5">
                        <div
                          className="bg-purple-500 rounded-sm w-full transition-all duration-500"
                          style={{ height: `${Math.min(100, normalizeScore(currentModel.evaluation.scoreOverview.video || 8.5) * 10)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 mt-1 block">Video</span>
                    </div>
                  </div>
                </div>

                {/* Key Hardware Summary Pill Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">ZOOM ARALIĞI</span>
                    <span className="text-white font-semibold truncate block">
                      {currentModel.hardware.zoomCapabilities}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">RAW / FORMAT</span>
                    <span className="text-amber-400 font-semibold truncate block">
                      {currentModel.hardware.rawSupport.split("(")[0].trim()}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">MAKRO</span>
                    <span className="text-emerald-400 font-semibold truncate block">
                      {currentModel.hardware.macroSupport ? "✓ Otofokuslu Makro" : "✗ Yok"}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-[9px] text-zinc-500 block">ÖNE ÇIKAN TEKNOLOJİ</span>
                    <span className="text-white font-semibold truncate block">
                      {currentModel.topFeatureBadge.split("&")[0].trim()}
                    </span>
                  </div>
                </div>

                {/* Hardware Special Tech Pills */}
                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  {currentModel.hardware.leicaOptics && (
                    <span className="px-2 py-0.5 rounded-lg bg-orange-500/15 border border-orange-500/30 text-[10px] font-mono text-orange-300 font-semibold">
                      Leica Optik{currentModel.hardware.leicaStyles ? ` • ${currentModel.hardware.leicaStyles}` : ""}
                    </span>
                  )}
                  {currentModel.hardware.lightFusionSensor && (
                    <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono text-amber-300 font-semibold">
                      {currentModel.hardware.lightFusionSensor}
                    </span>
                  )}
                  {currentModel.hardware.filmCameraFilters && (
                    <span className="px-2 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-[10px] font-mono text-rose-300 font-semibold">
                      FilmCamera Filtreleri
                    </span>
                  )}
                  {currentModel.hardware.proCutEngine && (
                    <span className="px-2 py-0.5 rounded-lg bg-pink-500/15 border border-pink-500/30 text-[10px] font-mono text-pink-300 font-semibold">
                      ProCut AI
                    </span>
                  )}
                  {currentModel.hardware.xmageEngine && (
                    <span className="px-2 py-0.5 rounded-lg bg-red-500/15 border border-red-500/30 text-[10px] font-mono text-red-300 font-semibold">
                      XMAGE Motoru
                    </span>
                  )}
                  {currentModel.hardware.specialTech?.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Strength & Weakness Verdict Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-0.5">
                  ★ En Güçlü Olduğu Yanı (Uzman Görüşü)
                </span>
                <p className="text-xs sm:text-sm text-zinc-200 leading-snug">
                  {currentModel.evaluation.strongestSide}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-0.5">
                  ⚠ Sınırlı / Zayıf Olduğu Yanı & Dikkat Edilmesi Gereken
                </span>
                <p className="text-xs sm:text-sm text-zinc-300 leading-snug">
                  {currentModel.evaluation.weakestSide}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 6. SIX SCENARIO TABS & MODEL-SPECIFIC RECIPES */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>{currentModel.name} İçin Özel Çekim Reçeteleri</span>
                <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-white/10 text-zinc-300">
                  6 Senaryo
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Bu telefonun optik donanımına ve form faktörüne göre hazırlanmış profesyonel çekim reçeteleri.
              </p>
            </div>

            {/* Category Nav Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-camera-card rounded-2xl border border-white/10">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isActive
                        ? activeBrand === "apple"
                          ? "bg-amber-500 text-black shadow-glow font-bold"
                          : activeBrand === "samsung"
                          ? samsungSubTab === "s-series"
                            ? "bg-cyan-500 text-black shadow-cyanGlow font-bold"
                            : samsungSubTab === "z-series"
                            ? "bg-purple-500 text-white shadow-lg font-bold"
                            : "bg-teal-500 text-black shadow-lg font-bold"
                          : activeBrand === "huawei"
                          ? "bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)] font-bold"
                          : "bg-orange-500 text-black shadow-[0_0_15px_rgba(249,115,22,0.5)] font-bold"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE CATEGORY RECIPE CARD */}
          {activeRecipe && (
            <div className="rounded-3xl bg-camera-card/95 border border-white/10 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div
                className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${
                  activeBrand === "apple"
                    ? "from-amber-500 via-orange-400 to-amber-600"
                    : activeBrand === "samsung"
                    ? samsungSubTab === "s-series"
                      ? "from-cyan-400 via-blue-500 to-indigo-500"
                      : samsungSubTab === "z-series"
                      ? "from-purple-500 via-fuchsia-500 to-indigo-500"
                      : "from-teal-400 via-cyan-500 to-emerald-500"
                    : activeBrand === "huawei"
                    ? "from-red-500 via-rose-500 to-amber-500"
                    : "from-orange-500 via-red-500 to-amber-500"
                }`}
              />

              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/10">
                <div>
                  <div
                    className={`text-xs font-mono uppercase tracking-widest mb-1.5 flex items-center gap-1.5 font-bold ${
                      activeBrand === "apple"
                        ? "text-amber-400"
                        : activeBrand === "samsung"
                        ? samsungSubTab === "s-series"
                          ? "text-cyan-400"
                          : samsungSubTab === "z-series"
                          ? "text-purple-300"
                          : "text-teal-300"
                        : activeBrand === "huawei"
                        ? "text-red-400"
                        : "text-orange-400"
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {currentModel.name} • {activeRecipe.categoryName}
                    </span>
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {activeRecipe.title}
                  </h4>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-cyan-300">
                      🎯 Lens: {activeRecipe.recommendedLens}
                    </span>
                    <span className="px-3 py-1 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-amber-300">
                      ⚙️ Değerler: {activeRecipe.isoShutterEv}
                    </span>
                  </div>
                </div>

                <div
                  className={`border rounded-2xl p-4 lg:max-w-xs shrink-0 ${
                    activeBrand === "apple"
                      ? "bg-amber-500/10 border-amber-500/20"
                      : activeBrand === "samsung"
                      ? samsungSubTab === "s-series"
                        ? "bg-cyan-500/10 border-cyan-500/20"
                        : samsungSubTab === "z-series"
                        ? "bg-purple-500/10 border-purple-500/20"
                        : "bg-teal-500/10 border-teal-500/20"
                      : activeBrand === "huawei"
                      ? "bg-red-500/10 border-red-500/20"
                      : "bg-orange-500/10 border-orange-500/20"
                  }`}
                >
                  <div
                    className={`text-[11px] font-mono uppercase font-bold mb-1 flex items-center gap-1 ${
                      activeBrand === "apple"
                        ? "text-amber-400"
                        : activeBrand === "samsung"
                        ? samsungSubTab === "s-series"
                          ? "text-cyan-400"
                          : samsungSubTab === "z-series"
                          ? "text-purple-300"
                          : "text-teal-300"
                        : activeBrand === "huawei"
                        ? "text-red-400"
                        : "text-orange-400"
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Bu Modeldeki Donanım Avantajı</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {activeRecipe.hardwareAdvantage}
                  </p>
                </div>
              </div>

              {/* 3 Step Pillars: How To, Secret Trick, Common Trap */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
                {/* 1. Step by Step */}
                <div className="p-5 rounded-2xl bg-camera-darkest/90 border border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="w-7 h-7 rounded-xl bg-cyan-500/20 text-cyan-400 font-mono text-xs font-bold flex items-center justify-center mb-3">
                      1
                    </div>
                    <h5 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2 font-bold">
                      Nasıl Uygulanır? (Adım Adım)
                    </h5>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {activeRecipe.stepByStepTip}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-zinc-500">
                    Kamera uygulamasında sırayla uygulayın.
                  </div>
                </div>

                {/* 2. Secret Trick */}
                <div className="p-5 rounded-2xl bg-camera-darkest/90 border border-amber-500/20 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-3xl" />
                  <div>
                    <div className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-400 font-mono text-xs font-bold flex items-center justify-center mb-3">
                      ★
                    </div>
                    <h5 className="text-xs font-mono uppercase text-amber-400 tracking-wider mb-2 font-bold">
                      Fotoğrafçının Gizli Hilesi
                    </h5>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {activeRecipe.secretTrick}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-amber-400/70 font-mono">
                    Bu modelin sensör sınırlarını zorlar.
                  </div>
                </div>

                {/* 3. Common Trap */}
                <div className="p-5 rounded-2xl bg-camera-darkest/90 border border-rose-500/20 flex flex-col justify-between">
                  <div>
                    <div className="w-7 h-7 rounded-xl bg-rose-500/20 text-rose-400 font-mono text-xs font-bold flex items-center justify-center mb-3">
                      ✕
                    </div>
                    <h5 className="text-xs font-mono uppercase text-rose-400 tracking-wider mb-2 font-bold">
                      Kaçınılması Gereken Hata
                    </h5>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {activeRecipe.commonTrap}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-rose-400/70">
                    Fotoğrafı en çok bozan yaygın alışkanlık.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
