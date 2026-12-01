export type GuideCategory = 
  | "portrait" 
  | "night" 
  | "street" 
  | "macro" 
  | "video";

export interface CameraSetting {
  lens: string;
  iso: string;
  shutter: string;
  ev: string;
  focusMode: string;
  lighting: string;
}

export interface GuideStep {
  title: string;
  description: string;
  proTip: string;
  commonMistake: string;
  iconName?: string;
}

export interface RealWorldCase {
  scenario: string;
  solution: string;
}

export interface GuideItem {
  id: GuideCategory;
  title: string;
  subtitle: string;
  tag: string;
  coverImage: string;
  beforeImage?: string;
  afterImage?: string;
  accentColor: string;
  difficulty: "Başlangıç" | "Orta" | "İleri Seviye";
  duration: string;
  summary: string;
  recommendedSettings: CameraSetting;
  steps: GuideStep[];
  rules: {
    title: string;
    description: string;
  }[];
  equipmentTips?: string[];
  proChecklist?: string[];
  realWorldCases?: RealWorldCase[];
}

export interface BeforeAfterScenario {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeDetails: string;
  afterDetails: string;
  appliedSettings: {
    lens: string;
    shutter: string;
    iso: string;
    ev: string;
    keyTechnique: string;
  };
}

export interface DeviceShortcut {
  id: string;
  os: "ios" | "android";
  title: string;
  category: "Odak & Pozlama" | "Gece Modu" | "RAW & Kalite" | "Hızlı Çekim" | "Pro Mod";
  icon: string;
  steps: string[];
  shortcutTip: string;
  testedDevices: string;
}

export interface QuizState {
  subject: string;
  light: string;
  device: string;
  iphoneModel?: string;
  samsungModel?: string;
  vibe: string;
}

export interface ShotRecipe {
  title: string;
  subtitle: string;
  lensChoice: string;
  focusAndEV: string;
  compositionTip: string;
  goldenRule: string;
  recommendedSettings: {
    iso: string;
    shutter: string;
    ev: string;
    lens: string;
  };
  proChecklist: string[];
  modelSpecificTip?: string;
}

/* ================= DEVICE & CAMERA MODEL SPECIFICATIONS & RECIPES ================= */

export type DeviceBrand = "apple" | "samsung" | "huawei" | "xiaomi";

export interface DeviceSignatureColor {
  name: string; // Tek imza lansman rengi, örn: "Titanyum Turuncu"
  hex: string;  // Ana renk kodu, örn: "#E05A2B"
  accentHex?: string;
  gradient?: string; // CSS veya Tailwind gradient sınıfı
}

export interface DeviceChassisDesign {
  lensCount: number; // 1, 2, 3, 4, 5
  layout: 
    | "single-center"       // iPhone SE (2022)
    | "dual-diagonal"       // iPhone 13, 14, 15
    | "dual-vertical"       // iPhone 16, 16e, 17e
    | "triple-pro-triangle" // iPhone 12 Pro - 18 Pro Max
    | "slim-single-fusion"  // iPhone Air
    | "samsung-traffic-3"   // Galaxy S22 - S26, Plus, FE
    | "samsung-s21-contour" // Galaxy S21 / S21+ (Contour-cut altın/menekşe)
    | "samsung-ultra-multi" // Galaxy S21U - S26U (5 lens + periskop + lazer AF)
    | "z-fold-vertical"     // Galaxy Z Fold 5, 6, 7, 8 (3 dikey lens ada)
    | "z-fold-ultra"        // Galaxy Z Fold 8 Ultra (4 lens periskop ada)
    | "z-flip-dual"         // Galaxy Z Flip 5, 6, 7, 8 (FlexWindow + çift lens)
    | "huawei-pura-triangle"// Huawei Pura 70 / 80 serisi ikonik üçgen kamera adası
    | "huawei-mate-ring"    // Huawei Mate 50 / 60 / 70 / X6 dairesel Star Ring adası
    | "huawei-nova-oval"    // Huawei nova serisi Star Orbit oval kamera adası
    | "huawei-p60-rococo"   // Huawei P60 Pro büyük merkezi lens + çift yardımcı lens
    | "xiaomi-ultra-circle" // Xiaomi 13/14/15 Ultra dev dairesel Leica kamera adası
    | "xiaomi-square-leica" // Xiaomi 14, 15, 14T, 14T Pro, 13, 13T karemsi Leica kamera modülü
    | "redmi-note-deco"     // Redmi Note 13/14 Pro serisi kavisli/merkezi veya karemsi kamera deco
    | "poco-visor-deco";    // POCO X/F serisi geniş yatay vizör veya büyük çift ada
  formFactor: "slab" | "fold" | "flip";
}

export type ShootingCategoryKey = 
  | "night" 
  | "street" 
  | "landscape" 
  | "portrait" 
  | "foodMacro" 
  | "video";

export interface DeviceShootingRecipe {
  categoryName: string;
  title: string;
  recommendedLens: string;
  isoShutterEv: string;
  hardwareAdvantage: string;
  stepByStepTip: string;
  secretTrick: string;
  commonTrap: string;
}

export type IphoneShootingRecipe = DeviceShootingRecipe;

export interface DeviceModelSpec {
  id: string;
  brand: DeviceBrand;
  series: string;
  name: string;
  badge: string;
  generation: string;
  releaseYear: number;
  isPro: boolean;
  imageUrl?: string;
  backViewImage?: string;
  accentColor?: string;
  signatureColor: DeviceSignatureColor;
  chassisDesign: DeviceChassisDesign;
  samsungSubSeries?: "galaxy-s" | "galaxy-z" | "galaxy-a";
  huaweiSubSeries?: "pura" | "mate" | "nova";
  xiaomiSubSeries?: "xiaomi-leica" | "xiaomi-t" | "redmi-note" | "poco";
  bestShootingType: string;
  recommendedSetting: string;
  topFeatureBadge: string;
  hardware: {
    mainSensor: string;
    ultraWide: string;
    telephoto: string;
    zoomCapabilities: string;
    apertures: string;
    rawSupport: string;
    macroSupport: boolean;
    sensorShiftOis?: boolean;
    ois?: boolean | string;
    specialTech?: string[];
    // Apple-specific tags
    lidar?: boolean;
    actionButton?: boolean;
    cameraControl?: boolean;
    photonicEngine?: boolean;
    // Samsung-specific tags
    spaceZoom?: string;
    proVisualEngine?: boolean;
    expertRawSupport?: boolean;
    // Fold & Flip specific tags
    flexModeSupport?: boolean;
    coverScreenPreview?: boolean;
    handsFreeStand?: boolean;
    // Huawei-specific tags
    variableAperture?: string;
    xmageEngine?: boolean;
    ryybSensor?: boolean;
    retractableLens?: boolean;
    telephotoMacro?: boolean;
    redMapleSensor?: boolean;
    // Xiaomi & Leica specific tags
    leicaOptics?: boolean;
    leicaStyles?: string;
    lightFusionSensor?: string;
    hyperOsAi?: boolean;
    proCutEngine?: boolean;
    filmCameraFilters?: boolean;
  };
  evaluation: {
    strongestSide: string;
    weakestSide: string;
    scoreOverview: {
      night: number;
      portrait: number;
      street: number;
      macro: number;
      landscape: number;
      video?: number;
    };
    verdictBadge: string;
    bestShootingScenarioDetails?: string;
  };
  recipes: Partial<Record<ShootingCategoryKey, DeviceShootingRecipe>> & {
    night: DeviceShootingRecipe;
    street: DeviceShootingRecipe;
    landscape: DeviceShootingRecipe;
    portrait: DeviceShootingRecipe;
    foodMacro: DeviceShootingRecipe;
    video?: DeviceShootingRecipe;
  };
}

export interface IphoneModelSpec extends DeviceModelSpec {
  brand: "apple";
}

export interface SamsungModelSpec extends DeviceModelSpec {
  brand: "samsung";
  samsungSubSeries: "galaxy-s" | "galaxy-z" | "galaxy-a";
}

export interface HuaweiModelSpec extends DeviceModelSpec {
  brand: "huawei";
  huaweiSubSeries: "pura" | "mate" | "nova";
}

export interface XiaomiModelSpec extends DeviceModelSpec {
  brand: "xiaomi";
  xiaomiSubSeries: "xiaomi-leica" | "xiaomi-t" | "redmi-note" | "poco";
}

/* ================= RETRO CAMERA STUDIO SPECIFICATIONS & GUIDES ================= */

export type RetroCameraCategory =
  | "Mini Dijital"
  | "Kompakt Y2K"
  | "Şipşak / Instant"
  | "Hibrit";

export type RetroFilterCategory =
  | "all"
  | "mini-keychain"
  | "y2k-digital"
  | "instax";

export type RetroChassisType =
  | "mini-retro-toy"
  | "keychain-mini"
  | "y2k-compact-zoom"
  | "leather-rangefinder"
  | "instax-bubble"
  | "instax-evo-hybrid";

export type RetroScenarioTagId =
  | "street-neon"
  | "flash-night-portrait"
  | "sunset-travel"
  | "nostalgic-cafe";

export interface RetroSignatureColor {
  name: string;
  hex: string;
  accentHex?: string;
  gradient?: string;
}

export interface RetroInteractiveGuideSettings {
  flashMode: string;
  exposureComp: string;
  whiteBalance: string;
  dateStampAndDistance: string;
}

export interface RetroCameraSpec {
  id: string;
  brand: string;
  name: string;
  category: RetroCameraCategory;
  filterGroup: Exclude<RetroFilterCategory, "all">;
  badge: string;
  eraTag: string;
  priceRangeTry: string;
  imageUrl: string;
  chassisType: RetroChassisType;
  signatureColor: RetroSignatureColor;
  sensorAndLens: {
    sensor: string;
    lens: string;
    zoom: string;
    displayOrPrint: string;
    storageAndPort: string;
  };
  retroFeatures: string[];
  bestUseCase: string;
  recommendedSettings: RetroInteractiveGuideSettings;
  suitableScenarios: RetroScenarioTagId[];
  strongestSide: string;
  watchOutFor: string;
  scores: {
    nostalgiaVibe: number;
    portability: number;
    flashLook: number;
    easeOfUse: number;
  };
}

export interface RetroSettingGuideCard {
  id: "flash" | "ev" | "wb" | "datestamp";
  title: string;
  subtitle: string;
  recommendedValue: string;
  visualEffect: string;
  whyItWorks: string;
  proTip: string;
  avoidMistake: string;
}

export interface RetroScenarioProfile {
  id: RetroScenarioTagId;
  label: string;
  shortLabel: string;
  tagline: string;
  recommendedSettings: {
    flash: string;
    ev: string;
    whiteBalance: string;
    distanceAndStamp: string;
  };
  visualMood: string;
  tip: string;
  recommendedCameraIds: string[];
}
