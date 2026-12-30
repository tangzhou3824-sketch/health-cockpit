// Vue 3 响应式健康管理驾驶舱主逻辑 — 兼容手机与桌面双端、支持本地/公网双模式与无缓存数据同步
(function () {
  const { createApp, ref, reactive, computed, watch, onMounted, nextTick } = window.Vue;

  const STORAGE_PROFILE = "health_cockpit_profile_v2";
  const STORAGE_POINTS = "health_cockpit_points_v2";
  const STORAGE_PREFS = "health_cockpit_prefs_v2";

  createApp({
    setup() {
      const rawBundle = JSON.parse(JSON.stringify(window.__HEALTH_COCKPIT_DATA__ || {}));
      const baseData = reactive(rawBundle);

      // 检测是否处于本地 preview.mjs 服务（可安全加载本地归档原图）
      const isLocalServer =
        window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost";

      // UI 偏好（明暗主题 + 关怀大字版）
      const activeTab = ref("overview");
      const isDark = ref(false);
      const largeFont = ref(false);

      // Tab 1 状态
      const tumorMode = ref("uln");
      const c12ViewMode = ref("radar"); // 'radar' | 'bars'

      // Tab 2 状态
      const spotFilter = ref("all");
      const explorerCat = ref("all");
      const selectedMetricId = ref("ALT");
      const compareMetricId = ref("");

      // Tab 5 报告档案状态
      const repBatch = ref("all");
      const repCat = ref("all");
      const repOnlyAbn = ref(false);
      const repKeyword = ref("");
      const expandedReports = reactive({});

      // 弹窗状态
      const modalState = reactive({
        open: false,
        mode: "image", // 'image' | 'privacy-hint'
        title: "",
        imgUrl: "",
        hintPath: ""
      });

      // 交互补充表单状态
      const saveToast = ref(false);
      const profileForm = reactive({
        pathology: "",
        endocrine: "",
        otherMeds: "",
        vitals: "",
        giNotes: ""
      });

      const newPointForm = reactive({
        metricId: "CA153",
        date: "2023-07-27",
        value: ""
      });
      const customPoints = ref([]);

      const c12Items = [
        { short: "CA15-3", name: "CA15-3 (乳腺核心)", val: 6.04, text: "6.04", max: 35.0 },
        { short: "CEA", name: "CEA (癌胚抗原)", val: 0.77, text: "0.77", max: 5.0 },
        { short: "CA125", name: "CA125 (糖类抗原125)", val: 6.93, text: "6.93", max: 35.0 },
        { short: "CA19-9", name: "CA19-9 (胰胆胃肠)", val: 4.26, text: "4.26", max: 35.0 },
        { short: "AFP", name: "AFP (甲胎蛋白/肝)", val: 3.16, text: "3.16", max: 20.0 },
        { short: "CA242", name: "CA242 (消化道)", val: 2.36, text: "2.36", max: 20.0 },
        { short: "NSE", name: "NSE (神经元烯醇化酶)", val: 4.86, text: "4.86", max: 13.0 },
        { short: "铁蛋白", name: "铁蛋白 (Ferritin)", val: 125.01, text: "125.01", max: 219.0 },
        { short: "β-HCG", name: "β-HCG", val: 0.3, text: "<0.30", max: 3.0 },
        { short: "生长激素", name: "生长激素 (GH)", val: 0.5, text: "<0.50", max: 7.5 }
      ];

      // 合并用户手动补录的指标点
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
        if (!series || series.length < 2) return { pct: 0, first: 0, last: 0, text: "单次" };
        const first = series[0].value;
        const last = series[series.length - 1].value;
        const pct = first !== 0 ? ((last - first) / first) * 100 : 0;
        return {
          pct,
          first,
          last,
          text: `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`
        };
      }

      const heroSubtypeLabel = computed(() => {
        if (baseData.patient?.therapyBadge) return baseData.patient.therapyBadge;
        const parts = [profileForm.pathology, profileForm.endocrine].filter(Boolean);
        return parts.length ? parts.join(" · ") : "内分泌序贯治疗（现服：来曲唑）";
      });

      const spotlightCards = computed(() => {
        const ids = ["ALT", "LDLC", "TC", "NONHDLC", "AST", "PDW", "PLT", "VITD", "CEA"];
        const list = [];
        ids.forEach((id) => {
          const m = baseData.metrics[id];
          if (!m) return;
          const d = calcDelta(m.series);
          const latest = m.series[m.series.length - 1];
          const type = m.status === "high" ? "high" : m.status === "watch" ? "watch" : "improved";
          if (spotFilter.value === "high" && m.status !== "high") return;
          if (spotFilter.value === "delta" && Math.abs(d.pct) < 30) return;
          if (spotFilter.value === "improved" && m.status !== "improved" && id !== "CEA") return;
          list.push({
            key: id,
            isMetric: true,
            id,
            name: m.name,
            refText: latest.refText,
            date: latest.date,
            latestVal: latest.value + (latest.flag === "high" ? " ↑" : latest.flag === "low" ? " ↓" : ""),
            deltaText: `${d.first} → ${d.last} (${d.text})`,
            note: m.trendSummary,
            type,
            badgeText: type === "high" ? "当前超标 ↑" : type === "watch" ? "跨年漂移关注" : "达标 / 向好 ✓"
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
              deltaText: sp.category,
              note: sp.note,
              type: sp.status === "high" ? "high" : "watch",
              badgeText: sp.status === "high" ? "单次超标 ↑" : "专项关注"
            });
          });
        }
        return list;
      });

      const allMetricsList = computed(() => Object.values(baseData.metrics));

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
      const catLabelMap = {
        tumor: "肿瘤标志物",
        liver: "肝功能酶学",
        lipid: "血脂代谢",
        bone: "骨代谢/维D",
        blood: "血常规/血小板",
        renal: "肾功能"
      };

      function getVisitCell(metric, visitPrefix) {
        return metric.series.find((s) => s.date.startsWith(visitPrefix)) || null;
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

      // 渲染对应 Tab 的 ECharts
      function drawActiveTabCharts() {
        nextTick(() => {
          if (activeTab.value === "overview") {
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
          } else if (activeTab.value === "trends") {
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
          modalState.title = "公网隐私脱敏保护说明";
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
        a.download = `健康档案补充记录_${new Date().toISOString().slice(0, 10)}.json`;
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
        catLabelMap,
        getVisitCell,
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
