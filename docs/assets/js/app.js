// Vue 3 响应式健康平安账本主逻辑 — 通俗易懂爸妈友好版（支持手机与电脑双端、关怀大字模式）
(function () {
  const { createApp, ref, reactive, computed, watch, onMounted, nextTick } = window.Vue;

  const STORAGE_PROFILE = "health_cockpit_profile_v4_plain";
  const STORAGE_POINTS = "health_cockpit_points_v2";
  const STORAGE_PREFS = "health_cockpit_prefs_v2";

  createApp({
    setup() {
      const rawBundle = JSON.parse(JSON.stringify(window.__HEALTH_COCKPIT_DATA__ || {}));
      const baseData = reactive(rawBundle);

      const isLocalServer =
        window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost";

      const activeTab = ref("overview");
      const isDark = ref(false);
      const largeFont = ref(false);

      // 首屏总表筛选状态
      const homeTableFilter = ref("all");
      const tumorMode = ref("uln");
      const c12ViewMode = ref("bars");

      // Tab 2 状态
      const spotFilter = ref("all");
      const explorerCat = ref("all");
      const selectedMetricId = ref("ALT");
      const compareMetricId = ref("");

      // Tab 5 状态
      const repBatch = ref("all");
      const repCat = ref("all");
      const repOnlyAbn = ref(false);
      const repKeyword = ref("");
      const expandedReports = reactive({});

      const modalState = reactive({
        open: false,
        mode: "image",
        title: "",
        imgUrl: "",
        hintPath: "",
        metric: null
      });

      const saveToast = ref(false);
      const profileForm = reactive({
        pathology: "",
        endocrine: "",
        otherMeds: "",
        vitals: "",
        giNotes: ""
      });

      const newPointForm = reactive({
        metricId: "ALT",
        date: "2027-03-15",
        value: ""
      });
      const customPoints = ref([]);

      const c12Items = [
        { short: "乳腺指标(CA15-3)", name: "乳腺防复发指标 (CA15-3)", val: 6.04, text: "6.04", max: 35.0 },
        { short: "全身防癌(CEA)", name: "全身通用防癌指标 (CEA)", val: 0.77, text: "0.77", max: 5.0 },
        { short: "妇科指标(CA125)", name: "妇科与胸腹指标 (CA125)", val: 6.93, text: "6.93", max: 35.0 },
        { short: "肠胃指标(CA19-9)", name: "肠胃与胆胰指标 (CA19-9)", val: 4.26, text: "4.26", max: 35.0 },
        { short: "肝脏指标(AFP)", name: "肝脏防癌指标·甲胎蛋白", val: 3.16, text: "3.16", max: 20.0 },
        { short: "消化道(CA242)", name: "消化道防癌指标 (CA242)", val: 2.36, text: "2.36", max: 20.0 },
        { short: "神经指标(NSE)", name: "神经元指标 (NSE)", val: 4.86, text: "4.86", max: 13.0 },
        { short: "铁蛋白", name: "铁蛋白（看铁储备与炎症）", val: 125.01, text: "125.01", max: 219.0 },
        { short: "β-HCG", name: "人绒毛膜促性腺激素", val: 0.3, text: "<0.30", max: 3.0 },
        { short: "生长激素", name: "生长激素 (GH)", val: 0.5, text: "<0.50", max: 7.5 }
      ];

      function syncCustomPointsIntoMetrics() {
        Object.values(baseData.metrics).forEach((m) => {
          m.series = m.series.filter((s) => !s.isCustom);
        });
        customPoints.value.forEach((p) => {
          const m = baseData.metrics[p.metricId];
          if (!m) return;
          let flag = "normal";
          if (m.refMax !== undefined && p.value > m.refMax) flag = "high";
          else if (m.refMin !== undefined && p.value < m.refMin) flag = "low";
          m.series.push({
            date: p.date,
            value: Number(p.value),
            refText: `${m.refMin ?? 0}～${m.refMax ?? ""}`,
            refMaxAtTime: m.refMax,
            flag,
            isCustom: true
          });
        });
        Object.values(baseData.metrics).forEach((m) => {
          m.series.sort((a, b) => a.date.localeCompare(b.date));
        });
      }

      function calcDelta(series) {
        if (!series || series.length < 2) {
          return { pct: 0, first: 0, last: 0, text: "单次", plainText: "查过1次" };
        }
        const first = series[0].value;
        const last = series[series.length - 1].value;
        const pct = first !== 0 ? ((last - first) / first) * 100 : 0;
        const dir = pct > 2 ? "升了" : pct < -2 ? "降了" : "基本没变";
        const plainText =
          Math.abs(pct) <= 2 ? "很平稳" : `比最早${dir} ${Math.abs(pct).toFixed(0)}%`;
        return {
          pct,
          first,
          last,
          text: `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`,
          plainText
        };
      }

      const heroSubtypeLabel = computed(() => {
        if (baseData.patient?.therapyBadge) return baseData.patient.therapyBadge;
        const parts = [profileForm.pathology, profileForm.endocrine].filter(Boolean);
        return parts.length ? parts.join(" · ") : "正在吃：依西美坦(近3年) + 维D3滴剂";
      });

      const spotlightCards = computed(() => {
        const ids = ["ALT", "LDLC", "TC", "VITD", "CEA", "CA153", "AST", "NONHDLC", "PLT"];
        const list = [];
        ids.forEach((id) => {
          const m = baseData.metrics[id];
          if (!m) return;
          const d = calcDelta(m.series);
          const latest = m.series[m.series.length - 1];
          const type = m.status === "high" ? "high" : m.status === "watch" ? "watch" : "improved";
          if (spotFilter.value === "high" && m.status !== "high") return;
          if (spotFilter.value === "delta" && Math.abs(d.pct) < 30) return;
          if (spotFilter.value === "improved" && type !== "improved") return;
          list.push({
            key: id,
            isMetric: true,
            id,
            name: m.name,
            refText: latest.refText,
            date: latest.date,
            latestVal:
              latest.value +
              (latest.flag === "high" ? " ↑偏高" : latest.flag === "low" ? " ↓偏低" : " (正常)"),
            deltaText: `从 ${d.first} 变到 ${d.last}（${d.plainText}）`,
            note: m.trendSummary,
            type,
            badgeText:
              type === "high" ? "目前偏高 · 要调理" : type === "watch" ? "正常范围 · 顺便留意" : "表现很棒 · 放心 ✓"
          });
        });

        if (spotFilter.value === "all" || spotFilter.value === "high") {
          (baseData.singlePointHighlights || []).forEach((sp, i) => {
            if (spotFilter.value === "high" && sp.status !== "high") return;
            if (sp.status !== "high" && sp.status !== "watch") return;
            list.push({
              key: "sp-" + i,
              isMetric: false,
              name: sp.name,
              refText: sp.ref,
              date: sp.date,
              latestVal: sp.value,
              deltaText: `正常标准：${sp.ref}`,
              note: sp.note,
              type: sp.status === "high" ? "high" : "watch",
              badgeText: sp.status === "high" ? "单项偏高 ↑" : "复查小提醒"
            });
          });
        }
        return list;
      });

      const allMetricsList = computed(() => Object.values(baseData.metrics));

      const homeFilteredMetrics = computed(() => {
        return allMetricsList.value.filter((m) => {
          if (homeTableFilter.value === "abnormal") {
            return m.status === "high" || m.status === "watch" || m.status === "improved";
          }
          if (homeTableFilter.value === "tumor") return m.category === "tumor";
          if (homeTableFilter.value === "liver_lipid") {
            return m.category === "liver" || m.category === "lipid";
          }
          if (homeTableFilter.value === "other") {
            return m.category === "bone" || m.category === "blood" || m.category === "renal";
          }
          return true;
        });
      });

      const explorerMetrics = computed(() =>
        allMetricsList.value.filter(
          (m) => explorerCat.value === "all" || m.category === explorerCat.value
        )
      );

      const activePrimaryMetric = computed(() => baseData.metrics[selectedMetricId.value]);
      const activeSecondaryMetric = computed(() =>
        compareMetricId.value ? baseData.metrics[compareMetricId.value] : null
      );

      const matrixVisits = ["2024-03", "2025-05", "2025-12", "2026-12"];
      const visitShortMap = {
        "2024-03": "24.03",
        "2025-05": "25.05",
        "2025-12": "25.12",
        "2026-12": "26.12最新"
      };
      const visitLabelMap = {
        "2024-03": "24年3月",
        "2025-05": "25年5月",
        "2025-12": "25年12月",
        "2026-12": "今年12月"
      };
      const catLabelMap = {
        tumor: "防癌指标",
        liver: "肝脏指标",
        lipid: "血脂胆固醇",
        bone: "骨头/维D",
        blood: "气血抵抗力",
        renal: "肾功能"
      };
      const plainCatMap = {
        "肿瘤标志物": "防癌抽血",
        "生化/肝肾血脂": "肝功/血脂/肾功",
        "超声检查": "B超/彩超",
        "CT/MRI影像": "CT/核磁拍片",
        "核医学/ECT": "全身骨扫描",
        "骨代谢/内分泌": "骨头营养/维D",
        "血常规": "血常规(气血抵抗力)"
      };

      function getVisitCell(metric, visitPrefix) {
        return metric.series.find((s) => s.date.startsWith(visitPrefix)) || null;
      }

      function shortRef(metric) {
        if (metric.id === "VITD") return "≥75 充足";
        const r = metric.series[metric.series.length - 1]?.refText || "";
        return r.length > 14 ? `${metric.refMin ?? 0}～${metric.refMax ?? ""}` : r;
      }

      const reversedMilestones = computed(() => (baseData.timelineMilestones || []).slice().reverse());

      const filteredReports = computed(() => {
        const kw = repKeyword.value.trim().toLowerCase();
        return (baseData.reports || []).filter((r) => {
          if (repBatch.value !== "all" && r.batch !== repBatch.value) return false;
          if (repCat.value !== "all" && r.category !== repCat.value) return false;
          if (repOnlyAbn.value && !r.hasAbnormal) return false;
          if (kw) {
            const hay = `${r.title} ${r.conclusion} ${r.detail} ${r.tag} ${r.date} ${r.category}`.toLowerCase();
            if (!hay.includes(kw)) return false;
          }
          return true;
        });
      });

      function drawActiveTabCharts() {
        nextTick(() => {
          if (activeTab.value === "trends") {
            window.HealthCharts.renderTumorMainChart(
              "echart-tumor-main",
              baseData.metrics,
              tumorMode.value,
              isDark.value
            );
            if (c12ViewMode.value === "radar") {
              window.HealthCharts.renderC12RadarChart("echart-c12-radar", c12Items, isDark.value);
            }
            window.HealthCharts.renderLiverOverviewChart("echart-overview-liver", baseData.metrics, isDark.value);
            window.HealthCharts.renderLipidOverviewChart("echart-overview-lipid", baseData.metrics, isDark.value);
            window.HealthCharts.renderDeltaRankingChart(
              "echart-delta-ranking",
              baseData.metrics,
              isDark.value,
              (clickedId) => {
                selectMetricInWorkbench(clickedId);
              }
            );
            window.HealthCharts.renderExplorerWorkbench(
              "echart-explorer-workbench",
              activePrimaryMetric.value,
              activeSecondaryMetric.value,
              isDark.value
            );
          }
          if (modalState.open && modalState.mode === "metric" && modalState.metric) {
            window.HealthCharts.renderExplorerWorkbench(
              "echart-modal-metric",
              modalState.metric,
              null,
              isDark.value
            );
          }
          window.HealthCharts.resizeAll();
        });
      }

      function openMetricTrendModal(metric) {
        modalState.mode = "metric";
        modalState.title = `${metric.name} · 历年变化曲线`;
        modalState.metric = metric;
        modalState.open = true;
        nextTick(() => {
          window.HealthCharts.renderExplorerWorkbench(
            "echart-modal-metric",
            metric,
            null,
            isDark.value
          );
          window.HealthCharts.resizeAll();
        });
      }

      function switchTab(tab) {
        activeTab.value = tab;
        window.scrollTo({ top: 0, behavior: "smooth" });
        drawActiveTabCharts();
      }

      function jumpToBatchReports(batchId) {
        const validBatches = ["2026-12", "2025-12", "2025-05", "2024-09", "2024-03"];
        if (!validBatches.includes(batchId)) return;
        repBatch.value = batchId;
        repCat.value = "all";
        repOnlyAbn.value = false;
        switchTab("reports");
      }

      function selectMetricInWorkbench(metricId) {
        explorerCat.value = "all";
        selectedMetricId.value = metricId;
        if (activeTab.value !== "trends") {
          activeTab.value = "trends";
        }
        drawActiveTabCharts();
        nextTick(() => {
          const el = document.getElementById("workbench-anchor");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }

      function setExplorerCategory(cat) {
        explorerCat.value = cat;
        const list = explorerMetrics.value;
        if (list.length && !list.some((m) => m.id === selectedMetricId.value)) {
          selectedMetricId.value = list[0].id;
        }
        drawActiveTabCharts();
      }

      function toggleTheme() {
        isDark.value = !isDark.value;
        document.documentElement.setAttribute("data-theme", isDark.value ? "dark" : "light");
        savePrefs();
        drawActiveTabCharts();
      }

      function toggleFontSize() {
        largeFont.value = !largeFont.value;
        document.documentElement.setAttribute("data-fontsize", largeFont.value ? "large" : "normal");
        savePrefs();
        nextTick(() => window.HealthCharts.resizeAll());
      }

      function savePrefs() {
        try {
          localStorage.setItem(
            STORAGE_PREFS,
            JSON.stringify({ isDark: isDark.value, largeFont: largeFont.value })
          );
        } catch (e) {}
      }

      function openReportImage(rep, imgName) {
        if (isLocalServer && imgName) {
          modalState.mode = "image";
          modalState.title = `${rep.date.slice(0, 10)} · ${rep.title}`;
          modalState.imgUrl = `/__local_raw__/${imgName}`;
          modalState.open = true;
        } else {
          modalState.mode = "privacy-hint";
          modalState.title = "原图隐私保护说明";
          modalState.hintPath = `${rep.archiveFolderHint || "02_原始检查报告归档"} (${imgName})`;
          modalState.open = true;
        }
      }

      function toggleReportDetail(id) {
        expandedReports[id] = !expandedReports[id];
      }

      function saveProfile() {
        localStorage.setItem(STORAGE_PROFILE, JSON.stringify({ ...profileForm }));
        saveToast.value = true;
        setTimeout(() => {
          saveToast.value = false;
        }, 2400);
      }

      function addMetricPoint() {
        if (!newPointForm.metricId || !newPointForm.date || newPointForm.value === "") return;
        customPoints.value.push({
          metricId: newPointForm.metricId,
          date: newPointForm.date,
          value: Number(newPointForm.value)
        });
        localStorage.setItem(STORAGE_POINTS, JSON.stringify(customPoints.value));
        newPointForm.value = "";
        syncCustomPointsIntoMetrics();
        drawActiveTabCharts();
      }

      function removeCustomPoint(idx) {
        customPoints.value.splice(idx, 1);
        localStorage.setItem(STORAGE_POINTS, JSON.stringify(customPoints.value));
        syncCustomPointsIntoMetrics();
        drawActiveTabCharts();
      }

      function exportSupplementJson() {
        const snapshot = {
          exportedAt: new Date().toISOString(),
          buildHash: baseData.meta?.buildHash || "",
          supplementProfile: { ...profileForm },
          addedMetricPoints: customPoints.value
        };
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
          type: "application/json;charset=utf-8"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `健康备忘本记录_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }

      function printSummary() {
        window.print();
      }

      watch([tumorMode, c12ViewMode, selectedMetricId, compareMetricId], () => {
        drawActiveTabCharts();
      });

      onMounted(() => {
        try {
          const prefs = JSON.parse(localStorage.getItem(STORAGE_PREFS) || "{}");
          if (prefs.isDark) {
            isDark.value = true;
            document.documentElement.setAttribute("data-theme", "dark");
          }
          if (prefs.largeFont) {
            largeFont.value = true;
            document.documentElement.setAttribute("data-fontsize", "large");
          }
          if (baseData.patient?.supplementedProfile) {
            Object.assign(profileForm, baseData.patient.supplementedProfile);
          }
          const savedProf = JSON.parse(localStorage.getItem(STORAGE_PROFILE) || "{}");
          Object.assign(profileForm, savedProf);

          const savedPts = JSON.parse(localStorage.getItem(STORAGE_POINTS) || "[]");
          if (Array.isArray(savedPts)) customPoints.value = savedPts;
        } catch (e) {}

        syncCustomPointsIntoMetrics();
        drawActiveTabCharts();
      });

      return {
        baseData,
        isLocalServer,
        activeTab,
        isDark,
        largeFont,
        homeTableFilter,
        homeFilteredMetrics,
        openMetricTrendModal,
        visitShortMap,
        tumorMode,
        c12ViewMode,
        c12Items,
        spotFilter,
        spotlightCards,
        explorerCat,
        selectedMetricId,
        compareMetricId,
        allMetricsList,
        explorerMetrics,
        activePrimaryMetric,
        activeSecondaryMetric,
        matrixVisits,
        visitLabelMap,
        catLabelMap,
        plainCatMap,
        getVisitCell,
        shortRef,
        calcDelta,
        reversedMilestones,
        repBatch,
        repCat,
        repOnlyAbn,
        repKeyword,
        filteredReports,
        expandedReports,
        toggleReportDetail,
        modalState,
        openReportImage,
        heroSubtypeLabel,
        profileForm,
        saveToast,
        saveProfile,
        newPointForm,
        customPoints,
        addMetricPoint,
        removeCustomPoint,
        exportSupplementJson,
        printSummary,
        switchTab,
        jumpToBatchReports,
        selectMetricInWorkbench,
        setExplorerCategory,
        toggleTheme,
        toggleFontSize
      };
    }
  }).mount("#app");
})();
