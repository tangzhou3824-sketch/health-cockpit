// ECharts 5 动态医疗可视化引擎 — 支持浅色/深色双主题、自适应缩放与多指标双轴联动
(function () {
  const instances = new Map();

  function getPalette(isDark) {
    return {
      text: isDark ? "#e2e8f0" : "#1e293b",
      muted: isDark ? "#94a3b8" : "#64748b",
      gridLine: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(148, 163, 184, 0.22)",
      tooltipBg: isDark ? "rgba(15, 23, 42, 0.96)" : "rgba(15, 23, 42, 0.92)",
      safeArea: isDark ? "rgba(16, 185, 129, 0.11)" : "rgba(16, 185, 129, 0.10)"
    };
  }

  function ensureChart(domId) {
    const el = document.getElementById(domId);
    if (!el || typeof window.echarts === "undefined") return null;
    let inst = instances.get(domId);
    if (inst && inst.getDom() !== el) {
      inst.dispose();
      inst = null;
    }
    if (!inst) {
      inst = window.echarts.init(el);
      instances.set(domId, inst);
    }
    return inst;
  }

  function resizeAll() {
    instances.forEach((inst) => {
      try {
        inst.resize();
      } catch (e) {}
    });
  }

  window.addEventListener("resize", resizeAll);

  // 1. 首页：肿瘤标志物动态监测图（%ULN 四线联动 或 单指标原始值深钻）
  function renderTumorMainChart(domId, metrics, mode, isDark) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);

    if (mode !== "uln" && metrics[mode]) {
      renderSingleMetricOption(chart, metrics[mode], null, isDark);
      return;
    }

    const months = ["2024-03", "2025-05", "2025-12", "2026-12"];
    const defs = [
      { id: "CA153", color: "#0284c7" },
      { id: "CEA", color: "#10b981" },
      { id: "CA125", color: "#8b5cf6" },
      { id: "CA199", color: "#f59e0b" }
    ];

    const series = defs.map((d, idx) => {
      const m = metrics[d.id];
      const data = months.map((mon) => {
        const hit = m.series.find((s) => s.date.startsWith(mon));
        if (!hit) return null;
        const cap = hit.refMaxAtTime || m.refMax;
        return {
          value: Number(((hit.value / cap) * 100).toFixed(1)),
          rawVal: hit.value,
          unit: m.unit,
          refText: hit.refText,
          fullDate: hit.date
        };
      });

      const base = {
        name: m.shortName,
        type: "line",
        smooth: 0.3,
        connectNulls: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: { width: 3, color: d.color },
        itemStyle: { color: d.color, borderWidth: 2, borderColor: "#fff" },
        data
      };

      if (idx === 0) {
        base.markArea = {
          silent: true,
          itemStyle: { color: P.safeArea },
          data: [[{ yAxis: 0 }, { yAxis: 100 }]]
        };
        base.markLine = {
          silent: true,
          symbol: "none",
          lineStyle: { color: "#ef4444", type: "dashed", width: 1.5 },
          label: {
            formatter: "100% 参考上限警戒线",
            position: "insideEndTop",
            color: "#ef4444",
            fontSize: 11,
            fontWeight: 700
          },
          data: [{ yAxis: 100 }]
        };
      }
      return base;
    });

    chart.setOption(
      {
        animationDuration: 550,
        grid: { left: 46, right: 20, top: 34, bottom: 36 },
        legend: {
          top: 4,
          textStyle: { color: P.text, fontSize: 12, fontWeight: 600 }
        },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12 },
          formatter(params) {
            const valid = params.filter((p) => p.data && p.data.value !== null);
            if (!valid.length) return "";
            let html = `<div style="font-weight:700;margin-bottom:5px;">复查批次：${valid[0].axisValue}</div>`;
            valid.forEach((p) => {
              html += `<div style="display:flex;justify-content:space-between;gap:14px;">
                <span>${p.marker}${p.seriesName}</span>
                <span><strong>${p.data.rawVal}</strong> ${p.data.unit} <span style="opacity:0.75">(占上限 ${p.data.value}%)</span></span>
              </div>`;
            });
            return html;
          }
        },
        xAxis: {
          type: "category",
          data: months,
          axisLabel: { color: P.text, fontWeight: 600 },
          axisLine: { lineStyle: { color: P.gridLine } }
        },
        yAxis: {
          type: "value",
          min: 0,
          max: 115,
          axisLabel: { color: P.muted, formatter: "{value}%" },
          splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
        },
        series
      },
      true
    );
  }

  // 2. 首页右侧：2026-12 最新 C12 十项全套安全雷达图
  function renderC12RadarChart(domId, c12Items, isDark) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);

    const indicator = c12Items.map((it) => ({
      name: `${it.short}\n(${it.text})`,
      max: 100
    }));
    const pctValues = c12Items.map((it) => Number(((it.val / it.max) * 100).toFixed(1)));

    chart.setOption(
      {
        animationDuration: 600,
        tooltip: {
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12 }
        },
        radar: {
          radius: "62%",
          center: ["50%", "52%"],
          indicator,
          axisName: {
            color: P.text,
            fontSize: 11,
            fontWeight: 600,
            lineHeight: 14
          },
          splitNumber: 4,
          splitArea: {
            areaStyle: {
              color: isDark
                ? ["rgba(16,185,129,0.16)", "rgba(16,185,129,0.10)", "rgba(16,185,129,0.05)", "rgba(239,68,68,0.06)"]
                : ["rgba(16,185,129,0.16)", "rgba(16,185,129,0.10)", "rgba(16,185,129,0.05)", "rgba(241,245,249,0.6)"]
            }
          },
          splitLine: { lineStyle: { color: P.gridLine } },
          axisLine: { lineStyle: { color: P.gridLine } }
        },
        series: [
          {
            type: "radar",
            data: [
              {
                value: new Array(c12Items.length).fill(100),
                name: "100% 参考上限边界",
                symbol: "none",
                lineStyle: { color: "#ef4444", type: "dashed", width: 1.5 },
                areaStyle: { opacity: 0 }
              },
              {
                value: pctValues,
                name: "2026-12 实测占上限比例 (%)",
                symbol: "circle",
                symbolSize: 6,
                lineStyle: { color: "#10b981", width: 2.5 },
                itemStyle: { color: "#10b981" },
                areaStyle: { color: "rgba(16, 185, 129, 0.28)" }
              }
            ]
          }
        ]
      },
      true
    );
  }

  // 3. 首页左下：肝转氨酶 ALT / AST 双曲线
  function renderLiverOverviewChart(domId, metrics, isDark) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);
    const alt = metrics.ALT;
    const ast = metrics.AST;
    const dates = alt.series.map((s) => s.date.slice(0, 7));

    chart.setOption(
      {
        animationDuration: 550,
        grid: { left: 42, right: 20, top: 34, bottom: 32 },
        legend: { top: 2, textStyle: { color: P.text, fontSize: 12, fontWeight: 600 } },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12 }
        },
        xAxis: {
          type: "category",
          data: dates,
          axisLabel: { color: P.text, fontWeight: 600 },
          axisLine: { lineStyle: { color: P.gridLine } }
        },
        yAxis: {
          type: "value",
          min: 0,
          max: 80,
          axisLabel: { color: P.muted },
          splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
        },
        series: [
          {
            name: "谷丙 ALT (上限40)",
            type: "line",
            smooth: 0.25,
            symbolSize: 8,
            lineStyle: { width: 3, color: "#ef4444" },
            itemStyle: { color: "#ef4444" },
            areaStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(239, 68, 68, 0.26)" },
                { offset: 1, color: "rgba(239, 68, 68, 0.01)" }
              ])
            },
            label: { show: true, position: "top", color: "#ef4444", fontWeight: 700, fontSize: 11 },
            markLine: {
              silent: true,
              symbol: "none",
              lineStyle: { color: "#ef4444", type: "dashed", width: 1.4 },
              label: { formatter: "ALT上限 40", position: "insideEndTop", color: "#ef4444", fontSize: 10.5 },
              data: [{ yAxis: 40 }]
            },
            data: alt.series.map((s) => s.value)
          },
          {
            name: "谷草 AST (上限35)",
            type: "line",
            smooth: 0.25,
            symbolSize: 7,
            lineStyle: { width: 2.5, color: "#f59e0b" },
            itemStyle: { color: "#f59e0b" },
            label: { show: true, position: "bottom", color: P.text, fontSize: 10.5 },
            data: ast.series.map((s) => s.value)
          }
        ]
      },
      true
    );
  }

  // 4. 首页右下：血脂三曲线 (TC / 非HDL-C / LDL-C)
  function renderLipidOverviewChart(domId, metrics, isDark) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);
    const tc = metrics.TC;
    const ldl = metrics.LDLC;
    const nonHdl = metrics.NONHDLC;
    const dates = tc.series.map((s) => s.date.slice(0, 7));

    chart.setOption(
      {
        animationDuration: 550,
        grid: { left: 42, right: 20, top: 34, bottom: 32 },
        legend: { top: 2, textStyle: { color: P.text, fontSize: 11.5, fontWeight: 600 } },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12 }
        },
        xAxis: {
          type: "category",
          data: dates,
          axisLabel: { color: P.text, fontWeight: 600 },
          axisLine: { lineStyle: { color: P.gridLine } }
        },
        yAxis: {
          type: "value",
          min: 2.5,
          max: 7.6,
          axisLabel: { color: P.muted },
          splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
        },
        series: [
          {
            name: "总胆固醇 TC (≤5.2)",
            type: "line",
            smooth: 0.25,
            symbolSize: 8,
            lineStyle: { width: 3, color: "#dc2626" },
            itemStyle: { color: "#dc2626" },
            label: { show: true, position: "top", color: "#dc2626", fontWeight: 700, fontSize: 11 },
            data: tc.series.map((s) => s.value)
          },
          {
            name: "非HDL-C (<4.2)",
            type: "line",
            smooth: 0.25,
            symbolSize: 7,
            lineStyle: { width: 2.4, color: "#9333ea" },
            itemStyle: { color: "#9333ea" },
            data: nonHdl.series.map((s) => s.value)
          },
          {
            name: "LDL-C 坏胆固醇 (<3.4)",
            type: "line",
            smooth: 0.25,
            symbolSize: 8,
            lineStyle: { width: 2.8, color: "#ea580c" },
            itemStyle: { color: "#ea580c" },
            label: { show: true, position: "bottom", color: "#ea580c", fontWeight: 700, fontSize: 11 },
            markLine: {
              silent: true,
              symbol: "none",
              lineStyle: { color: "#ef4444", type: "dashed", width: 1.3 },
              label: { formatter: "LDL干预线 4.9", position: "insideStartTop", color: "#ef4444", fontSize: 10.5 },
              data: [{ yAxis: 4.9 }]
            },
            data: ldl.series.map((s) => s.value)
          }
        ]
      },
      true
    );
  }

  // 5. Tab 2: 跨年度变化幅度偏离排行榜 (Diverging Horizontal Bar Chart)
  function renderDeltaRankingChart(domId, metrics, isDark, onSelectMetric) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);

    const ids = ["CEA", "PLT", "CA199", "CA153", "LDLC", "TC", "NONHDLC", "VITD", "PDW", "AST", "ALT"];
    const rows = [];
    ids.forEach((id) => {
      const m = metrics[id];
      if (!m || m.series.length < 2) return;
      const first = m.series[0].value;
      const last = m.series[m.series.length - 1].value;
      const pct = Number((((last - first) / first) * 100).toFixed(1));
      let color = "#10b981"; // 绿色向好/正常
      if (m.status === "high") color = "#ef4444";
      else if (m.status === "watch") color = "#f59e0b";
      rows.push({
        id,
        label: m.shortName,
        pct,
        first,
        last,
        color
      });
    });

    chart.off("click");
    chart.on("click", (params) => {
      const item = rows[params.dataIndex];
      if (item && typeof onSelectMetric === "function") {
        onSelectMetric(item.id);
      }
    });

    chart.setOption(
      {
        animationDuration: 550,
        grid: { left: 82, right: 54, top: 16, bottom: 26 },
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "shadow" },
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12 },
          formatter(params) {
            const p = params[0];
            const r = rows[p.dataIndex];
            return `<div><strong>${r.label}</strong>（点击可切换下方详细曲线）</div>
                    <div>首末变化：<strong>${r.first} → ${r.last} (${r.pct >= 0 ? "+" : ""}${r.pct}%)</strong></div>`;
          }
        },
        xAxis: {
          type: "value",
          axisLabel: { color: P.muted, formatter: "{value}%" },
          splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
        },
        yAxis: {
          type: "category",
          data: rows.map((r) => r.label),
          axisLabel: { color: P.text, fontWeight: 700, fontSize: 11.5 },
          axisLine: { lineStyle: { color: P.gridLine } }
        },
        series: [
          {
            type: "bar",
            barWidth: 15,
            data: rows.map((r) => ({
              value: r.pct,
              itemStyle: {
                color: r.color,
                borderRadius: r.pct >= 0 ? [0, 5, 5, 0] : [5, 0, 0, 5]
              },
              label: {
                show: true,
                position: r.pct >= 0 ? "right" : "left",
                formatter: `${r.pct >= 0 ? "+" : ""}${r.pct}%`,
                color: P.text,
                fontSize: 11,
                fontWeight: 700
              }
            }))
          }
        ]
      },
      true
    );
  }

  // 6. Tab 2: 全系统单指标深钻 / 双指标双Y轴叠加对比工作台
  function renderSingleMetricOption(chart, primary, secondary, isDark) {
    const P = getPalette(isDark);

    // 若开启双指标叠加对比
    if (secondary && secondary.id !== primary.id) {
      const allMonths = Array.from(
        new Set([...primary.series.map((s) => s.date.slice(0, 7)), ...secondary.series.map((s) => s.date.slice(0, 7))])
      ).sort();

      const mapData = (m) =>
        allMonths.map((mon) => {
          const hit = m.series.find((s) => s.date.startsWith(mon));
          return hit ? hit.value : null;
        });

      chart.setOption(
        {
          animationDuration: 500,
          grid: { left: 50, right: 52, top: 38, bottom: 34 },
          legend: { top: 4, textStyle: { color: P.text, fontWeight: 700 } },
          tooltip: {
            trigger: "axis",
            backgroundColor: P.tooltipBg,
            borderWidth: 0,
            textStyle: { color: "#fff", fontSize: 12 }
          },
          xAxis: {
            type: "category",
            data: allMonths,
            axisLabel: { color: P.text, fontWeight: 600 },
            axisLine: { lineStyle: { color: P.gridLine } }
          },
          yAxis: [
            {
              type: "value",
              name: `${primary.shortName} (${primary.unit})`,
              nameTextStyle: { color: "#2563eb", fontWeight: 700 },
              axisLabel: { color: P.muted },
              splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
            },
            {
              type: "value",
              name: `${secondary.shortName} (${secondary.unit})`,
              nameTextStyle: { color: "#ea580c", fontWeight: 700 },
              axisLabel: { color: P.muted },
              splitLine: { show: false }
            }
          ],
          series: [
            {
              name: primary.name,
              type: "line",
              yAxisIndex: 0,
              connectNulls: true,
              smooth: 0.25,
              symbolSize: 8,
              lineStyle: { width: 3, color: "#2563eb" },
              itemStyle: { color: "#2563eb" },
              label: { show: true, position: "top", color: "#2563eb", fontWeight: 700 },
              data: mapData(primary)
            },
            {
              name: secondary.name,
              type: "line",
              yAxisIndex: 1,
              connectNulls: true,
              smooth: 0.25,
              symbolSize: 8,
              lineStyle: { width: 2.8, type: "dashed", color: "#ea580c" },
              itemStyle: { color: "#ea580c" },
              label: { show: true, position: "bottom", color: "#ea580c", fontWeight: 700 },
              data: mapData(secondary)
            }
          ]
        },
        true
      );
      return;
    }

    // 单指标带安全参考区间深钻视图
    const vals = primary.series.map((s) => s.value);
    const refMin = primary.refMin ?? 0;
    const refMax = primary.refMax ?? Math.max(...vals) * 1.2;

    let yMax = Math.max(refMax * 1.15, Math.max(...vals) * 1.18);
    if (primary.id === "VITD") {
      yMax = Math.max(105, Math.max(...vals) * 1.22);
    }

    const mainColor =
      primary.status === "high" ? "#ef4444" : primary.status === "watch" ? "#f59e0b" : "#0284c7";

    const markLines = [];
    if (primary.id === "VITD") {
      markLines.push({
        yAxis: 75,
        lineStyle: { color: "#10b981", type: "dashed" },
        label: { formatter: "充足线 75", color: "#10b981", position: "insideEndTop" }
      });
      markLines.push({
        yAxis: 50,
        lineStyle: { color: "#f59e0b", type: "dashed" },
        label: { formatter: "缺乏临界 50", color: "#f59e0b", position: "insideEndBottom" }
      });
    } else {
      markLines.push({
        yAxis: refMax,
        lineStyle: { color: "#ef4444", type: "dashed", width: 1.5 },
        label: { formatter: `参考上限 ${refMax}`, color: "#ef4444", position: "insideEndTop", fontWeight: 700 }
      });
      if (primary.id === "LDLC") {
        markLines.push({
          yAxis: 4.9,
          lineStyle: { color: "#991b1b", type: "dotted", width: 1.6 },
          label: { formatter: "药物干预阈值 4.9", color: "#ef4444", position: "insideStartTop", fontWeight: 700 }
        });
      }
    }

    chart.setOption(
      {
        animationDuration: 500,
        grid: { left: 50, right: 24, top: 34, bottom: 34 },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12 },
          formatter(params) {
            const p = params[0];
            const item = primary.series[p.dataIndex];
            const arrow = item.flag === "high" ? " ↑ (超标)" : item.flag === "low" ? " ↓ (偏低)" : " (正常)";
            return `<div style="font-weight:700;margin-bottom:4px;">${primary.name}</div>
                    <div>检查日期：${item.date} ${item.isCustom ? "(手动补录)" : ""}</div>
                    <div>检测结果：<strong>${item.value} ${primary.unit}</strong>${arrow}</div>
                    <div>参考区间：${item.refText}</div>`;
          }
        },
        xAxis: {
          type: "category",
          data: primary.series.map((s) => s.date.slice(0, 10)),
          axisLabel: { color: P.text, fontWeight: 600 },
          axisLine: { lineStyle: { color: P.gridLine } }
        },
        yAxis: {
          type: "value",
          max: Number(yMax.toFixed(1)),
          axisLabel: { color: P.muted },
          splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
        },
        series: [
          {
            name: primary.name,
            type: "line",
            smooth: 0.25,
            symbol: "circle",
            symbolSize: 9,
            lineStyle: { width: 3.2, color: mainColor },
            itemStyle: {
              color(params) {
                const f = primary.series[params.dataIndex]?.flag;
                return f === "high" ? "#ef4444" : f === "low" ? "#f59e0b" : "#10b981";
              },
              borderColor: "#fff",
              borderWidth: 2
            },
            areaStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: mainColor + "33" },
                { offset: 1, color: mainColor + "03" }
              ])
            },
            label: {
              show: true,
              position: "top",
              fontWeight: 800,
              fontSize: 12,
              color: P.text,
              formatter(params) {
                const f = primary.series[params.dataIndex]?.flag;
                const arrow = f === "high" ? "↑" : f === "low" ? "↓" : "";
                return `${params.value}${arrow}`;
              }
            },
            markArea: {
              silent: true,
              itemStyle: { color: P.safeArea },
              data: [[{ yAxis: refMin }, { yAxis: Math.min(refMax, yMax) }]]
            },
            markLine: {
              silent: true,
              symbol: "none",
              data: markLines
            },
            data: vals
          }
        ]
      },
      true
    );
  }

  function renderExplorerWorkbench(domId, primary, secondary, isDark) {
    const chart = ensureChart(domId);
    if (!chart || !primary) return;
    renderSingleMetricOption(chart, primary, secondary, isDark);
  }

  window.HealthCharts = {
    resizeAll,
    renderTumorMainChart,
    renderC12RadarChart,
    renderLiverOverviewChart,
    renderLipidOverviewChart,
    renderDeltaRankingChart,
    renderExplorerWorkbench
  };
})();
