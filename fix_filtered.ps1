$filePath = "c:\Users\alier\OneDrive\Desktop\MobilVizör\components\iphone\IphoneSpecsStudio.tsx"
$lines = Get-Content $filePath -Encoding UTF8

$before = $lines[0..147]   # lines 1-148 (0-indexed)
$after  = $lines[252..]    # lines 253+ (0-indexed, skip the mangled block)

$newBlock = @'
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
      } else if (activeBrand === "xiaomi") {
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
      } else {
        // Huawei filters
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
      }

      return true;
    });
  }, [currentStudioModels, filterType, searchQuery, activeBrand, samsungSubTab, huaweiSubTab, xiaomiSubTab]);
'@

$combined = $before + ($newBlock -split "`n") + $after
Set-Content $filePath -Value $combined -Encoding UTF8
Write-Host "Done. Total lines: $($combined.Count)"
