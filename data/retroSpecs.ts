import {
  RetroCameraSpec,
  RetroSettingGuideCard,
  RetroScenarioProfile,
} from "@/types";

export const retroSpecsData: RetroCameraSpec[] = [
  {
    id: "torima-cmr50-cmr51",
    brand: "Torima",
    name: "Torima CMR50 / CMR51",
    category: "Mini Dijital",
    filterGroup: "mini-keychain",
    badge: "2.4\" Ekran & 8x Dijital Zoom",
    eraTag: "Lo-Fi Cep Retro (2000'ler)",
    priceRangeTry: "1.100 ₺ – 1.850 ₺",
    imageUrl: "/retro/torima-cmr50.jpg",
    chassisType: "mini-retro-toy",
    signatureColor: {
      name: "Klasik Gümüş & Mat Siyah",
      hex: "#D4A373",
      accentHex: "#F59E0B",
      gradient: "from-stone-800 via-neutral-900 to-black",
    },
    sensorAndLens: {
      sensor: "Kompakt CMOS Retro Sensör (Yüksek Kontrast JPEG Motoru)",
      lens: "Sabit Odaklı f/2.8 Vintage Optik",
      zoom: "8x Dijital Zoom",
      displayOrPrint: "2.4 İnç IPS Renkli Arka Ekran",
      storageAndPort: "MicroSD Kart Desteği + Dahili Şarjlı Batarya",
    },
    retroFeatures: [
      "2.4\" Geniş Ön İzleme Ekranı",
      "8x Dijital Zoom",
      "Yerleşik Nostaljik Renk Filtreleri",
      "MicroSD Depolama & Video Kaydı",
      "Ultra Hafif Vintage Gövde",
    ],
    bestUseCase:
      "Bütçe dostu günlük cep anıları, Lo-Fi sokak videoları, konser atmosferi ve öğrencilere ilk retro kamera deneyimi",
    recommendedSettings: {
      flashMode: "Zorunlu Flaş / LED Dolgu Açık (Gece ve kapalı mekânda sert Y2K kontrastı verir)",
      exposureComp: "-0.3 EV veya -0.7 EV (Sert güneş altında patlamaları önleyip renkleri doygun tutar)",
      whiteBalance: "Bulutlu / Sıcak Film (Oto ayardan çıkarıp yeşilimsi ton yerine altın sarısı ton alır)",
      dateStampAndDistance: "Tarih Damgası Açık • Portrede en iyi netlik için 1.0 - 1.5 metre mesafe bırakın",
    },
    suitableScenarios: ["nostalgic-cafe", "flash-night-portrait"],
    strongestSide:
      "Türkiye pazarında en ulaşılabilir fiyat bandıyla MicroSD karta kayıt, 2.4 inç ekran ve otantik düşük çözünürlüklü 2000'ler başı dijital estetiğini zahmetsiz sunması.",
    watchOutFor:
      "8x dijital zoom tamamen yazılımsaldır; karanlıkta zoom yapmak görüntüde bloklaşmayı artırır. Düşük ışıkta sabit tutup flaşı kullanın.",
    scores: {
      nostalgiaVibe: 8.6,
      portability: 9.4,
      flashLook: 7.5,
      easeOfUse: 9.6,
    },
  },
  {
    id: "yashica-peanuts-keychain",
    brand: "Yashica",
    name: "Yashica x Peanuts Anahtarlık",
    category: "Mini Dijital",
    filterGroup: "mini-keychain",
    badge: "Snoopy Koleksiyon & Ultra Kompakt",
    eraTag: "Mini Anahtarlık Retro",
    priceRangeTry: "2.200 ₺ – 3.400 ₺",
    imageUrl: "/retro/yashica-peanuts.jpg",
    chassisType: "keychain-mini",
    signatureColor: {
      name: "Krem Fildişi & Snoopy Siyahı",
      hex: "#F5EFE6",
      accentHex: "#EF4444",
      gradient: "from-amber-950/60 via-stone-900 to-black",
    },
    sensorAndLens: {
      sensor: "Mini CMOS Sensör (Nostaljik Sıcak Renk Kalibrasyonu)",
      lens: "Sabit Odaklı Geniş Mini Lens (f/2.8)",
      zoom: "Sabit Odak (1x Doğal Cep Perspektifi)",
      displayOrPrint: "Mini Durum Göstergesi & Optik Bakış Çerçevesi",
      storageAndPort: "MicroSD Kart Yuvası + USB-C Şarj / Anahtarlık Halkası",
    },
    retroFeatures: [
      "~30gr Ultra Kompakt Anahtarlık Gövde",
      "Resmi Peanuts / Snoopy Özel Tasarım",
      "Nostaljik Film Benzeri Renk Tonları",
      "Bakmadan Anlık Çekim (Point & Shoot)",
      "Çantaya & Kemere Takılabilir Askı",
    ],
    bestUseCase:
      "Çanta veya anahtarlıkta 7/24 taşıma, kafe masası anıları, spontane arkadaş kareleri ve sürpriz kadrajlar",
    recommendedSettings: {
      flashMode: "Gün Işığında Kapalı / Kafe Masasında Vitrin veya Pencere Işığını Karşınıza Alın",
      exposureComp: "Otomatik Sensör Ölçümü (En canlı tonlar için gölgeden parlak alana doğru çekin)",
      whiteBalance: "Yerleşik Sıcak Film Tonu (Doğal sarı/kahverengi nostaljik renk paleti)",
      dateStampAndDistance: "Ekransız vizör çekimi için nesneye 80 cm – 1.2 m mesafede durun",
    },
    suitableScenarios: ["nostalgic-cafe", "sunset-travel"],
    strongestSide:
      "Çanta süsü gibi her yere götürülebilen ikon tasarım ve ekrana bakmadan analog makine hissiyle spontane anlar yakalaması.",
    watchOutFor:
      "Dahili ksenon flaşı yoktur; gece çok karanlık sokaklar yerine gün ışığı, kafe lambaları ve aydınlık şehir saatlerinde parlar.",
    scores: {
      nostalgiaVibe: 9.2,
      portability: 10.0,
      flashLook: 5.5,
      easeOfUse: 9.8,
    },
  },
  {
    id: "kodak-charmera-millennium",
    brand: "Kodak",
    name: "Kodak Charmera Milenyum",
    category: "Mini Dijital",
    filterGroup: "mini-keychain",
    badge: "Milenyum Y2K Estetiği & Ultra Hafif",
    eraTag: "2000'ler Milenyum Serisi",
    priceRangeTry: "2.000 ₺ – 3.200 ₺",
    imageUrl: "/retro/kodak-charmera.jpg",
    chassisType: "keychain-mini",
    signatureColor: {
      name: "Kodak İkonik Sarı & Kırmızı",
      hex: "#FACC15",
      accentHex: "#DC2626",
      gradient: "from-yellow-950/50 via-neutral-900 to-black",
    },
    sensorAndLens: {
      sensor: "Y2K Milenyum Renk İşlemcili Mini Sensör",
      lens: "Sabit Geniş Açı Cep Lensi (Hiperfokal Odak)",
      zoom: "Sabit 1x Milenyum Çerçevesi",
      displayOrPrint: "Kompakt Optik Vizör & LED Çekim Sayacı",
      storageAndPort: "MicroSD Hafıza + USB Type-C Veri Aktarımı",
    },
    retroFeatures: [
      "Otantik 2000'ler Dijital Renk & Gren Motoru",
      "Tarih Damgası (Date Stamp) Desteği",
      "Kodak İkonik Sarı-Kırmızı Kasa Tasarımı",
      "Ultra Hafif Anahtarlık Taşıma Formu",
      "Tek Tuş Hızlı Deklanşör",
    ],
    bestUseCase:
      "Festivaller, sahil yürüyüşleri, şehir içi günlük yaşam ve 2003-2006 dönemi erken dijital albüm hissi isteyenler",
    recommendedSettings: {
      flashMode: "Gün Batımı & Parlak Dış Mekân Önerilir • Konserde sahne ışıklarını arka plana alın",
      exposureComp: "Doğal Işık Dengesi (Sarı/Kırmızı renk patlaması için güneşi arkanıza alın)",
      whiteBalance: "Kodak Altın Ton Kalibrasyonu (Ten ve günbatımı tonlarını otomatik ısıtır)",
      dateStampAndDistance: "Tarih Damgası Aktif • 1 metre ve üzeri her nesneyi şartsız netler (Sonsuz Odak)",
    },
    suitableScenarios: ["sunset-travel", "nostalgic-cafe"],
    strongestSide:
      "Ultra hafif cep boyutunda Kodak renk mirasını ve tarih damgalı Y2K dijital karakterini ikonik sarı-kırmızı tasarımla sunması.",
    watchOutFor:
      "Çok yakındaki objelerde (30 cm altı) netleme yumuşayabilir; kafe objelerini çekerken en az bir kol boyu (60-80 cm) mesafe bırakın.",
    scores: {
      nostalgiaVibe: 9.4,
      portability: 9.9,
      flashLook: 6.0,
      easeOfUse: 9.7,
    },
  },
  {
    id: "yashica-digimate-4k-city",
    brand: "Yashica",
    name: "Yashica Digimate 4K / City Tank",
    category: "Kompakt Y2K",
    filterGroup: "y2k-digital",
    badge: "18x Zoom & 4K Video Klasik Kasa",
    eraTag: "Modern-Retro Kompakt Dijital",
    priceRangeTry: "4.500 ₺ – 7.200 ₺",
    imageUrl: "/retro/yashica-digimate.jpg",
    chassisType: "y2k-compact-zoom",
    signatureColor: {
      name: "City Tank Metalik Füme & Siyah",
      hex: "#64748B",
      accentHex: "#F59E0B",
      gradient: "from-slate-800 via-zinc-900 to-black",
    },
    sensorAndLens: {
      sensor: "Yüksek Çözünürlüklü CMOS Sensör (4K Video + Yüksek MP JPEG)",
      lens: "Klasik Uzayan Gövde Tipi Retro Lens (Auto Focus)",
      zoom: "18x Dijital Zoom Desteği",
      displayOrPrint: "Büyük LCD Vizör Ekranı (Kadraj & Renk Kontrolü)",
      storageAndPort: "SD/MicroSD + Type-C Şarj + Tripod Yuvası",
    },
    retroFeatures: [
      "18x Zoom & Uzak Mesafe Sokak Kadrajı",
      "4K Retro Estetikli Video Kaydı",
      "Klasik City Tank Dayanıklı Gövde",
      "Manuel EV Pozlama & Beyaz Dengesi Ayarları",
      "Dahili Flaş Modları (Zorunlu / Oto)",
    ],
    bestUseCase:
      "Şehir gezileri, seyahat vlogları, mimari detaylar ve hem video hem fotoğrafı tek retro kasada isteyen içerik üreticileri",
    recommendedSettings: {
      flashMode: "Gece Portresinde Zorunlu Flaş (Forced Flash) • Gündüz sokakta Kapalı",
      exposureComp: "-0.3 EV veya -0.7 EV (Gündüz gökyüzünü ve neon tabelaları kurtarır)",
      whiteBalance: "Bulutlu (Cloudy) seçerek 4K videolarda bile 90'lar kaset sıcaklığı elde edin",
      dateStampAndDistance: "Tarih Damgası Açık • Sokakta 2x–4x zoom arası tatlı keskinlik, portrede 1.5m",
    },
    suitableScenarios: ["street-neon", "sunset-travel", "flash-night-portrait"],
    strongestSide:
      "Hem 4K video hem manuel pozlama/beyaz dengesi kontrolü sunup klasik kompakt makine ağırlığını elinizde hissettirmesi.",
    watchOutFor:
      "18x zoom'un son kademelerinde el titremesi belirginleşir; 5x üstü çekimlerde iki elinizle destekleyip sabit durun.",
    scores: {
      nostalgiaVibe: 8.5,
      portability: 8.4,
      flashLook: 8.2,
      easeOfUse: 8.9,
    },
  },
  {
    id: "fujifilm-instax-mini-12-13",
    brand: "Fujifilm",
    name: "Fujifilm Instax Mini 12 / Mini 13",
    category: "Şipşak / Instant",
    filterGroup: "instax",
    badge: "Otomatik Pozlama & Fiziksel Baskı",
    eraTag: "İkonik Şipşak (Instant Film)",
    priceRangeTry: "3.800 ₺ – 5.200 ₺",
    imageUrl: "/retro/instax-mini-12.jpg",
    chassisType: "instax-bubble",
    signatureColor: {
      name: "Pastel Nane Yeşili (Mint Green)",
      hex: "#6EE7B7",
      accentHex: "#34D399",
      gradient: "from-emerald-950/60 via-teal-950/40 to-black",
    },
    sensorAndLens: {
      sensor: "Fujifilm Instax Mini Instant Film (62 x 46 mm Baskı Alanı)",
      lens: "60mm f/12.7 Çevirmeli Fujinon Lens (Close-Up Modlu)",
      zoom: "Sabit 60mm + Yakın Çekim Modu (30 - 50 cm)",
      displayOrPrint: "Ön Selfie Aynası + Paralaks Düzeltmeli Vizör + 90sn Baskı",
      storageAndPort: "2x AA Pil ile Yüzlerce Çekim & Mekanik Film Kartuşu",
    },
    retroFeatures: [
      "Otomatik Ortam Pozlaması & Akıllı Flaş Senkronu",
      "Lensten Çevirmeli Close-Up & Selfie Aynası",
      "Paralaks Hatalarını Azaltan Optik Vizör",
      "90 Saniyede Elinizde Fiziksel Anı",
      "İkonik Yuvarlak Pastel Tasarım",
    ],
    bestUseCase:
      "Doğum günleri, düğün/mezuniyet, ev partileri, arkadaş buluşmaları ve hemen çerçevelenecek somut hatıra baskıları",
    recommendedSettings: {
      flashMode: "Daima Otomatik Senkronize Aktif (Öndeki 2 flaş sensör penceresini parmağınızla kapatmayın!)",
      exposureComp: "Tam Otomatik Enstantane (1/2 - 1/250sn) — Yansıma yapan aynaya tam dik değil çapraz flaş atın",
      whiteBalance: "Gerçek Kimyasal Gümüş Halojenür Emülsiyon (İç mekânı krem, ten rengini yumuşak çıkarır)",
      dateStampAndDistance: "Tarih Damgası Yok (Beyaz çerçeveye asetatlı kalemle tarih yazın) • Selfie/Yakın için 35 cm",
    },
    suitableScenarios: ["flash-night-portrait", "nostalgic-cafe"],
    strongestSide:
      "Dijital dosyada kalmayan, saniyeler içinde elinize geçen, eşi benzeri olmayan gerçek kimyasal şipşak baskı büyüsü.",
    watchOutFor:
      "Her kare ayrı bir film maliyeti taşır ve ekran önizlemesi yoktur. Çekim öncesi ışığı ve 1-2.5 metre flaş menzilini kontrol edin.",
    scores: {
      nostalgiaVibe: 9.9,
      portability: 7.4,
      flashLook: 9.2,
      easeOfUse: 9.3,
    },
  },
  {
    id: "kodak-pixpro-c1",
    brand: "Kodak",
    name: "Kodak Pixpro C1",
    category: "Kompakt Y2K",
    filterGroup: "y2k-digital",
    badge: "Deri Dokulu Gövde & 26mm Geniş Açı",
    eraTag: "Klasik Retro Kompakt",
    priceRangeTry: "4.800 ₺ – 6.800 ₺",
    imageUrl: "/retro/kodak-pixpro-c1.jpg",
    chassisType: "leather-rangefinder",
    signatureColor: {
      name: "Deri Dokulu Siyah & Gümüş",
      hex: "#C08457",
      accentHex: "#F59E0B",
      gradient: "from-amber-950/60 via-stone-900 to-black",
    },
    sensorAndLens: {
      sensor: "13 MP 1/3\" BSI CMOS Sensör",
      lens: "26mm Geniş Açı Sabit Lens (f/2.0 Parlak Diyafram)",
      zoom: "4x Dijital Zoom + 26mm Sokak Perspektifi",
      displayOrPrint: "180° Yukarı Dönebilen 2.8\" Retro Vlog & Selfie Ekranı",
      storageAndPort: "USB Type-C Hızlı Şarj + MicroSD Kart",
    },
    retroFeatures: [
      "Suni Deri Kaplamalı Klasik Telemetre Formu",
      "26mm Geniş Açı & f/2.0 Aydınlık Lens",
      "180° Çevrilebilen Selfie / Vlog Ekranı",
      "USB Type-C Port (Ekstra Şarj Aleti Gerektirmez)",
      "Yerleşik Renk Stilleri & Tarih Damgası",
    ],
    bestUseCase:
      "Kafe masası estetikleri, şehir sokak yürüyüşleri, 26mm geniş açılı arkadaş grupları ve tek Type-C kabloyla seyahat",
    recommendedSettings: {
      flashMode: "Karanlık Kafe & Gece Dış Mekânda Zorunlu Flaş • Gündüz Kapalı",
      exposureComp: "-0.3 EV (26mm geniş açıda gökyüzü ve binalar arasında yüksek kontrast dengesi sağlar)",
      whiteBalance: "Bulutlu (Cloudy) veya Gün Işığı — Deri gövde ruhuna uygun sıcak Kodachrome tadı",
      dateStampAndDistance: "Tarih Damgası Açık • 26mm ile yakın mesafeden (50-80 cm) dinamik çevre portresi",
    },
    suitableScenarios: ["nostalgic-cafe", "street-neon", "sunset-travel"],
    strongestSide:
      "Deri dokulu gövdesi ile şık bir stil aksesuarı gibi görünürken 26mm f/2.0 parlak lensi ve USB-C şarjıyla modern pratiklik sunması.",
    watchOutFor:
      "Optik zoom yerine dijital zoom kullanır; 26mm'nin doğal geniş perspektifini bozmamak için yakınlaşmak istediğinizde bir adım öne yürüyün.",
    scores: {
      nostalgiaVibe: 9.0,
      portability: 9.1,
      flashLook: 8.6,
      easeOfUse: 9.2,
    },
  },
  {
    id: "kodak-pixpro-fz55",
    brand: "Kodak",
    name: "Kodak Pixpro FZ55",
    category: "Kompakt Y2K",
    filterGroup: "y2k-digital",
    badge: "16MP CMOS, 5x Optik Zoom & 106gr",
    eraTag: "Viral 2000'ler Y2K Cep Kralı",
    priceRangeTry: "6.500 ₺ – 9.000 ₺",
    imageUrl: "/retro/kodak-pixpro-fz55.jpg",
    chassisType: "y2k-compact-zoom",
    signatureColor: {
      name: "Fırçalanmış Gümüş / Metalik Siyah",
      hex: "#A1A1AA",
      accentHex: "#F59E0B",
      gradient: "from-zinc-700 via-neutral-900 to-black",
    },
    sensorAndLens: {
      sensor: "16 MP 1/2.3\" CMOS Sensör (Keskin Y2K Flaş Motoru)",
      lens: "28mm–140mm Eşdeğeri f/3.9–6.3 5x Optik Zoom Lens",
      zoom: "5x Gerçek Optik Zoom + 6x Dijital",
      displayOrPrint: "2.7 İnç LCD Ekran (Anlık EV / WB / Flaş Kontrollü)",
      storageAndPort: "SD Kart + Değişebilir Şarjlı Lityum Pil (LB-012)",
    },
    retroFeatures: [
      "Gerçek 5x Optik Telefoto Zoom Lensi",
      "106gr Tüy Gibi İnce Metalik Cep Kasası",
      "Viral 'Forced Flash' (Y2K Parti Işığı) Etkisi",
      "İnce Ayarlı -2/+2 EV & Bulutlu Beyaz Dengesi",
      "Yüksek Çözünürlüklü 16MP Detay",
    ],
    bestUseCase:
      "Türkiye ve dünyada en çok aranan viral Y2K flaşlı gece portreleri, plaj tatilleri, akşam yemeği & festival çekimleri",
    recommendedSettings: {
      flashMode: "Zorunlu Flaş (Forced Flash - Yıldırım İkonu) gece/partide 1.5m mesafeden ikonik 2000'ler görünümü",
      exposureComp: "-0.3 EV veya -0.7 EV (Sert flaşta yüzün parlamasını önler, arka planı sinematik karartır)",
      whiteBalance: "Bulutlu (Cloudy) seçildiğinde doğrudan dijital film reçetesi gibi altın-kehribar sıcaklık üretir",
      dateStampAndDistance: "Tarih Damgası 'YYYY/MM/DD' Açık • 2x (50mm) optik zooma alıp portre çekerseniz arka plan sıkışır!",
    },
    suitableScenarios: ["flash-night-portrait", "sunset-travel", "street-neon", "nostalgic-cafe"],
    strongestSide:
      "Sadece 106 gramlık gövdesinde gerçek 5x optik zoom, harika Y2K flaş karakteri ve doğrudan JPEG'te renk reçetesi üretebilmesi.",
    watchOutFor:
      "Optik görüntü sabitlemesi (OIS) yerine elektronik sabitleme (DIS) kullanır; akşam flaş kapalıyken 5x zoom yaparsanız hareket bulanıklığı oluşabilir.",
    scores: {
      nostalgiaVibe: 9.7,
      portability: 9.5,
      flashLook: 9.8,
      easeOfUse: 9.0,
    },
  },
  {
    id: "fujifilm-instax-mini-evo",
    brand: "Fujifilm",
    name: "Fujifilm Instax Mini Evo",
    category: "Hibrit",
    filterGroup: "instax",
    badge: "10 Lens x 10 Film Efekti & Ekranlı Baskı",
    eraTag: "Premium Hibrit Şipşak",
    priceRangeTry: "9.500 ₺ – 12.800 ₺",
    imageUrl: "/retro/instax-mini-evo.jpg",
    chassisType: "instax-evo-hybrid",
    signatureColor: {
      name: "Klasik Siyah & Gümüş Telekomünikasyon Kadranı",
      hex: "#D6D3D1",
      accentHex: "#E11D48",
      gradient: "from-stone-800 via-zinc-900 to-black",
    },
    sensorAndLens: {
      sensor: "1/5\" CMOS Hibrit Dijital Sensör (Ekranlı Ön İzleme)",
      lens: "28mm f/2.0 Sabit Aydınlık Fujinon Lens + Selfie Aynası",
      zoom: "10 Mekanik Lens Kadranı (Vignette, Soft Focus, Light Leak vb.)",
      displayOrPrint: "3.0\" LCD Ekran + 100 Efekt Kombinasyonu + Mekanik Baskı Kolu",
      storageAndPort: "MicroSD + USB-C + Telefondan Bluetooth Şipşak Baskı",
    },
    retroFeatures: [
      "10 Lens Efekti x 10 Film Efekti = 100 Kombinasyon",
      "Ekranlı Ön İzleme & Sadece Beğendiğini Basma",
      "Analog Kurma Kollu Fiziksel Baskı Hissi",
      "Telefondaki Fotoğrafları Bluetooth ile Yazdırma",
      "Üst Düzey Mekanik Kadran & Deri Görünüm",
    ],
    bestUseCase:
      "Film paketi yakmadan kusursuz şipşak baskı almak isteyen yaratıcılar, sokak/kafe estetiği ve telefondan baskı istasyonu arayanlar",
    recommendedSettings: {
      flashMode: "Üst Menüyü açıp Makro + Zorunlu Flaş veya Işık Sızması (Light Leak) lens kadranıyla birleştirin",
      exposureComp: "-0.3 EV / -0.7 EV (Instax fiziksel baskıya gönderirken kontrastın yanmamasını garantiler)",
      whiteBalance: "Gün Işığı + 'Amber' veya 'Retro' Film Kadranı ile kusursuz analog renk dengesi",
      dateStampAndDistance: "10 cm'ye kadar yakın odak • Baskı Modu: 'Instax-Rich' canlı baskı, 'Instax-Natural' klasik film",
    },
    suitableScenarios: ["street-neon", "sunset-travel", "nostalgic-cafe", "flash-night-portrait"],
    strongestSide:
      "Çift kadranlı 100 efekt kombinasyonu, analog baskı kolu ve beğenmediğiniz kareyi silip tek film israfı yapmadan baskı alabilme özgürlüğü.",
    watchOutFor:
      "Dijital sensör çözünürlüğü baskı boyutuna (Instax Mini) göre optimize edilmiştir; büyük ekran duvar kağıdından çok şipşak baskı ve Instagram estetiğinde parlar.",
    scores: {
      nostalgiaVibe: 9.8,
      portability: 8.6,
      flashLook: 9.1,
      easeOfUse: 9.5,
    },
  },
];

export const retroSettingGuides: RetroSettingGuideCard[] = [
  {
    id: "flash",
    title: "Flaş Modu (Y2K Gece / Parti Etkisi)",
    subtitle: "Forced Flash / Zorunlu Flaş Kuralı",
    recommendedValue: "Zorunlu Flaş Açık (Yıldırım Simgesi)",
    visualEffect: "Ön plandaki yüz/obje keskin & parlak, arka plan koyu & dramatik, gözlerde ikonik Y2K parlaklığı",
    whyItWorks:
      "Küçük sensörlü retro dijital makineler karanlıkta yavaş enstantaneye düşüp bulanıklaşır. Flaş açıldığında makine enstantaneyi 1/60sn'ye sabitler; sert önden gelen ışık 2000'ler parti ve dergi çekimi dokusunu anında oluşturur.",
    proTip:
      "Kodak Pixpro FZ55 / C1 veya Digimate ile gece arkada neon tabela varken flaşı açın ve özneden 1.2 - 1.8 metre uzakta durun; ön plan patlamadan arka ışıklar derinleşir.",
    avoidMistake:
      "Oto flaşı (Auto Flash) bırakmak — az aydınlık kafede flaş patlamaz ve tüm kare titrek çıkar. Instax'ta parmağınızı küçük ışık ölçüm deliklerinin üstüne koymayın.",
  },
  {
    id: "ev",
    title: "Pozlama Telafisi (Gün Işığı Doygunluğu)",
    subtitle: "EV (-0.3 / -0.7 EV Altına Çekme)",
    recommendedValue: "-0.3 EV (Standart) veya -0.7 EV (Sert Güneş / Flaş)",
    visualEffect: "Daha zengin mavi gökyüzü, doygun renkler, yanmayan beyaz ten ve film benzeri kontrastlı gölgeler",
    whyItWorks:
      "Retro dijital sensörlerin dinamik aralığı telefonlara göre daha dardır; bu da onların çekici yanıdır! Pozlamayı -0.3 ile -0.7 EV kısmak beyaz bölgelerin patlamasını engelleyip Kodak/Fujifilm renklerini koyu ve doygun tutar.",
    proTip:
      "Öğle güneşinde veya beyaz duvara karşı flaşlı çekimde direkt -0.7 EV ayarlayın; hem güneş yanıkları hem flaş parlaması ipeksi bir film dokusuna dönüşür.",
    avoidMistake:
      "+1.0 EV ve üstüne çıkmak; küçük sensörde gökyüzünü bembeyaz kağıda çevirir ve nostaljik sıcaklığı yok eder.",
  },
  {
    id: "wb",
    title: "Beyaz Dengesi (Sıcak Film Tonu)",
    subtitle: "Cloudy (Bulutlu) & Shade (Gölge) Sırrı",
    recommendedValue: "Bulutlu (Cloudy) • Gölge (Shade)",
    visualEffect: "Soğuk hastane beyazı yerine altın, kehribar ve 90'lar Kodak Gold 200 film sıcaklığı",
    whyItWorks:
      "Kameralar 'Bulutlu' veya 'Gölge' moduna alındığında sahneyi normalden soğuk sanarak görüntüye kasten sıcak turuncu/altın pigmenti ekler. Gün ışığında Bulutlu WB seçmek edit yapmadan film filtresi verir!",
    proTip:
      "Özellikle Kodak Pixpro FZ55 ve Yashica Digimate'te WB'yi 'Bulutlu'da bırakın; EV'yi -0.3 yaptığınız an fotoğraflarınız Lightroom'a girmeden altın tonlu analog baskıya benzer.",
    avoidMistake:
      "Sürekli 'Oto WB (AWB)' kullanmak; dijital sensör sıcak sarı kafe ışığını nötr griye çevirip tüm büyüyü öldürür.",
  },
  {
    id: "datestamp",
    title: "Tarih Damgası & Kadraj Mesafesi",
    subtitle: "Date Stamp & Odak Mesafesi İpuçları",
    recommendedValue: "YYYY.MM.DD Açık • Min. 0.6m - 1.5m Mesafe",
    visualEffect: "Sağ altta parlayan turuncu/kırmızı dijital tarih ve kadrajda nefes alan 3:4 / 4:3 kompozisyon",
    whyItWorks:
      "Sabit odaklı mini kameralarda (Peanuts, Charmera, Torima) odak mesafesi 60-80 cm sonrası sonsuza ayarlıdır. Ayrıca köşedeki tarih damgası kareyi bir fotoğraf albümünden koparılmış gibi gerçek kılar.",
    proTip:
      "Gece flaşlı arkadaş portresi çekiyorsanız kadrajı biraz daha geniş tutun (bel üstü / yarım boy) ve tarih damgasını 'Ay/Gün/Yıl' veya '2004' nostalji yılında başlatmayı deneyin!",
    avoidMistake:
      "Makro desteği olmayan mini kameralarla kahve fincanına 15 cm yaklaşmak — obje flu çıkar, arka duvar netleşir.",
  },
];

export const retroScenarios: RetroScenarioProfile[] = [
  {
    id: "street-neon",
    label: "Sokak & Neon",
    shortLabel: "Sokak & Neon",
    tagline: "Islak asfalt, vitrin ışıkları, neon tabelalar ve sinematik karanlık kontrast",
    recommendedSettings: {
      flash: "Kapalı (Vitrini Patlatmamak İçin) • Yakın süjelerde Slow Sync",
      ev: "-0.7 EV (Neon tabelaların yazıları patlamadan okunsun)",
      whiteBalance: "Oto veya Floresan/Tungsten (Neon mavisini ve morunu korur)",
      distanceAndStamp: "Tarih Damgası Açık • 26mm-28mm Geniş açı + 2.0m+ hiperfokal kadraj",
    },
    visualMood: "Siber-nostaljik derin siyahlar ve parlayan kırmızı/turuncu vitrin haleleri",
    tip: "Yağmur sonrası bir büfe veya kafe vitrini önünden geçen silueti bekleyin; -0.7 EV sayesinde sadece ışık kaynağı parlar, etrafı dramatik karanlıkta kalır.",
    recommendedCameraIds: [
      "kodak-pixpro-fz55",
      "kodak-pixpro-c1",
      "yashica-digimate-4k-city",
      "fujifilm-instax-mini-evo",
    ],
  },
  {
    id: "flash-night-portrait",
    label: "Flaşlı Gece Portresi",
    shortLabel: "Flaşlı Portre",
    tagline: "Y2K 2000'ler dergi & gece eğlencesi estetiği: net ön plan, kararan arka fon",
    recommendedSettings: {
      flash: "Zorunlu Flaş AÇIK (Forced Flash) — Işık dolu mekan olsa bile zorla patlatın",
      ev: "-0.3 EV (Yüz parlamasını keser, ten tonunu pürüzsüzleştirir)",
      whiteBalance: "Bulutlu (Cloudy) veya Otomatik (Sıcak/Soğuk Y2K geçişi)",
      distanceAndStamp: "Tarih Damgası Açık • 1.2 - 1.8 metre (Çok yaklaşırsanız yüz beyazlaşır!)",
    },
    visualMood: "Klasik 2004 flaş patlamalı parti, konser veya doğum günü samimiyeti",
    tip: "Modelin tam karşısından değil, hafif yandan durup flaşlı çekim yapın; FZ55 kullanıyorsanız 2x (50mm) optik zooma alıp biraz geri çekilmek yüz oranlarını muhteşem düzeltir.",
    recommendedCameraIds: [
      "kodak-pixpro-fz55",
      "fujifilm-instax-mini-12-13",
      "fujifilm-instax-mini-evo",
      "torima-cmr50-cmr51",
    ],
  },
  {
    id: "sunset-travel",
    label: "Gün Batımı & Seyahat",
    shortLabel: "Gün Batımı",
    tagline: "Deniz kenarı, vapur, yaz tatili ve Kodak Gold sıcaklığında altın saat anıları",
    recommendedSettings: {
      flash: "Güneş arkadayken Dolgu Flaşı Açık • Manzara çekiminde Kapalı",
      ev: "-0.7 EV (Altın bulutlar ve deniz yansıması kartpostal gibi derinleşir)",
      whiteBalance: "Bulutlu (Cloudy) veya Gölge (Shade) ile yoğun kehribar sıcaklık",
      distanceAndStamp: "Tarih Damgası Açık • 1x Geniş kadraj ile ufku alt çizgiye oturtun",
    },
    visualMood: "90'lar tatil fotoğraf albümü sıcaklığı, pastel gökyüzü ve yumuşak gölgeler",
    tip: "Vapur kenarında ya da sahilde güneşe ters duran bir arkadaşınızı çekerken flaşı açıp -0.7 EV yapın: hem güneş batımı arkada yanmaz hem arkadaşınız aydınlanır!",
    recommendedCameraIds: [
      "kodak-pixpro-c1",
      "kodak-charmera-millennium",
      "kodak-pixpro-fz55",
      "fujifilm-instax-mini-evo",
    ],
  },
  {
    id: "nostalgic-cafe",
    label: "Nostaljik Obje / Kafe",
    shortLabel: "Obje & Kafe",
    tagline: "Kahve fincanı, kruvasan, plak dükkanı, masa üstü defter ve estetik gündelik detaylar",
    recommendedSettings: {
      flash: "Kapalı (Doğal Pencere Işığını Kullanın) — Dış mekân masası tercih edin",
      ev: "0.0 EV ile -0.3 EV (Loş kafede karanlık kalmamak için 0.0 EV dengesi)",
      whiteBalance: "Bulutlu (Cloudy) ile ahşap masa ve kahve köpüğü tonlarını zenginleştirin",
      distanceAndStamp: "Tarih Damgası Açık • Mini kameralarda min. 60-80 cm, Evo/Instax Close-Up 35 cm",
    },
    visualMood: "Sakin, samimi analog film günlüğü ve tatlı Instagram Stories dokusu",
    tip: "Masadaki objeleri çekerken pencere ışığını objenin sağ/sol yanından (45° açı) alın; sabit odaklı mini kameralarda flu çıkmamak için bir kol boyu mesafe kuralını unutmayın.",
    recommendedCameraIds: [
      "yashica-peanuts-keychain",
      "kodak-pixpro-c1",
      "fujifilm-instax-mini-evo",
      "torima-cmr50-cmr51",
    ],
  },
];
