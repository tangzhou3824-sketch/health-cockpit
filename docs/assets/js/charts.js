// ECharts 5 动态可视化引擎 — 通俗大白话标注版（爸妈一眼能看懂红线与绿区）
(function () {
  const instances = new Map();

  function getPalette(isDark) {
    return {
      text: isDark ? "#e2e8f0" : "#1e293b",
      muted: isDark ? "#94a3b8" : "#64748b",
      gridLine: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(148, 163, 184, 0.22)",
      tooltipBg: isDark ? "rgba(15, 23, 42, 0.96)" : "rgba(15, 23, 42, 0.93)",
      safeArea: isDark ? "rgba(16, 185, 129, 0.12)" : "rgba(16, 185, 129, 0.11)"
    };
  }

  function formatFriendlyMonth(ym) {
    const map = {
      "2024-03": "24年3月",
      "2024-09": "24年9月",
      "2025-05": "25年5月",
      "2025-12": "25年12月",
      "2026-12": "今年12月"
    };
    return map[ym] || ym;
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
      if (typeof window.ResizeObserver !== "undefined") {
        const ro = new window.ResizeObserver(() => {
          try {
            inst.resize();
          } catch (e) {}
        });
        ro.observe(el);
      }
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

  // 1. 首页：防癌指标三年走势图（全部翻译成通俗“离警戒线有多远”）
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
      { id: "CA153", label: "乳腺核心(CA15-3)", color: "#0284c7" },
      { id: "CEA", label: "全身通用(CEA)", color: "#10b981" },
      { id: "CA125", label: "妇科胸腹(CA125)", color: "#8b5cf6" },
      { id: "CA199", label: "肠胃胆胰(CA19-9)", color: "#f59e0b" }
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
          cap,
          fullDate: hit.date
        };
      });

      const base = {
        name: d.label,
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
          lineStyle: { color: "#ef4444", type: "dashed", width: 1.6 },
          label: {
            formatter: "医院最高警戒线 (100%：在这条线下面就是安全！)",
            position: "insideEndTop",
            color: "#ef4444",
            fontSize: 11.5,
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
        grid: { left: 48, right: 20, top: 38, bottom: 36 },
        legend: {
          top: 4,
          textStyle: { color: P.text, fontSize: 12, fontWeight: 600 }
        },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12.5 },
          formatter(params) {
            const valid = params.filter((p) => p.data && p.data.value !== null);
            if (!valid.length) return "";
            let html = `<div style="font-weight:700;margin-bottom:6px;">检查时间：${valid[0].axisValue}</div>`;
            valid.forEach((p) => {
              html += `<div style="display:flex;justify-content:space-between;gap:14px;margin-bottom:3px;">
                <span>${p.marker}${p.seriesName}</span>
                <span>实测 <strong>${p.data.rawVal}</strong> <span style="opacity:0.8">(上限 ${p.data.cap} · 非常安全 ✓)</span></span>
              </div>`;
            });
            return html;
          }
        },
        xAxis: {
          type: "category",
          data: months.map(formatFriendlyMonth),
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

  // 2. 首页右侧：10项防癌指标安全雷达图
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
          radius: "60%",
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
                name: "红虚线外圈 = 医院最高上限",
                symbol: "none",
                lineStyle: { color: "#ef4444", type: "dashed", width: 1.5 },
                areaStyle: { opacity: 0 }
              },
              {
                value: pctValues,
                name: "绿色内圈 = 今年实测水平（全在安全区内）",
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

  // 3. 首页左下：转氨酶双曲线
  function renderLiverOverviewChart(domId, metrics, isDark) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);
    const alt = metrics.ALT;
    const ast = metrics.AST;
    const dates = alt.series.map((s) => formatFriendlyMonth(s.date.slice(0, 7)));

    chart.setOption(
      {
        animationDuration: 550,
        grid: { left: 42, right: 20, top: 36, bottom: 32 },
        legend: { top: 2, textStyle: { color: P.text, fontSize: 12, fontWeight: 600 } },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12.5 }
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
            name: "谷丙转氨酶 (正常≤40)",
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
            label: { show: true, position: "top", color: "#ef4444", fontWeight: 700, fontSize: 11.5 },
            markLine: {
              silent: true,
              symbol: "none",
              lineStyle: { color: "#ef4444", type: "dashed", width: 1.4 },
              label: { formatter: "正常上限 40", position: "insideEndTop", color: "#ef4444", fontSize: 11 },
              data: [{ yAxis: 40 }]
            },
            data: alt.series.map((s) => s.value)
          },
          {
            name: "谷草转氨酶 (正常≤35)",
            type: "line",
            smooth: 0.25,
            symbolSize: 7,
            lineStyle: { width: 2.5, color: "#f59e0b" },
            itemStyle: { color: "#f59e0b" },
            label: { show: true, position: "bottom", color: P.text, fontSize: 11 },
            data: ast.series.map((s) => s.value)
          }
        ]
      },
      true
    );
  }

  // 4. 首页右下：血脂胆固醇三曲线
  function renderLipidOverviewChart(domId, metrics, isDark) {
    const chart = ensureChart(domId);
    if (!chart) return;
    const P = getPalette(isDark);
    const tc = metrics.TC;
    const ldl = metrics.LDLC;
    const nonHdl = metrics.NONHDLC;
    const dates = tc.series.map((s) => formatFriendlyMonth(s.date.slice(0, 7)));

    chart.setOption(
      {
        animationDuration: 550,
        grid: { left: 42, right: 20, top: 36, bottom: 32 },
        legend: { top: 2, textStyle: { color: P.text, fontSize: 11.5, fontWeight: 600 } },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12.5 }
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
            name: "总胆固醇 (正常≤5.2)",
            type: "line",
            smooth: 0.25,
            symbolSize: 8,
            lineStyle: { width: 3, color: "#dc2626" },
            itemStyle: { color: "#dc2626" },
            label: { show: true, position: "top", color: "#dc2626", fontWeight: 700, fontSize: 11.5 },
            data: tc.series.map((s) => s.value)
          },
          {
            name: "血管负担胆固醇 (<4.2)",
            type: "line",
            smooth: 0.25,
            symbolSize: 7,
            lineStyle: { width: 2.4, color: "#9333ea" },
            itemStyle: { color: "#9333ea" },
            data: nonHdl.series.map((s) => s.value)
          },
          {
            name: "坏胆固醇 (正常<3.4)",
            type: "line",
            smooth: 0.25,
            symbolSize: 8,
            lineStyle: { width: 2.8, color: "#ea580c" },
            itemStyle: { color: "#ea580c" },
            label: { show: true, position: "bottom", color: "#ea580c", fontWeight: 700, fontSize: 11.5 },
            markLine: {
              silent: true,
              symbol: "none",
              lineStyle: { color: "#ef4444", type: "dashed", width: 1.4 },
              label: { formatter: "坏胆固醇吃药评估线 4.9", position: "insideStartTop", color: "#ef4444", fontSize: 11 },
              data: [{ yAxis: 4.9 }]
            },
            data: ldl.series.map((s) => s.value)
          }
        ]
      },
      true
    );
  }

  // 5. Tab 2: 变化幅度排行（通俗大白话版）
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
      let color = "#10b981";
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
        grid: { left: 118, right: 56, top: 16, bottom: 26 },
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "shadow" },
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12.5 },
          formatter(params) {
            const p = params[0];
            const r = rows[p.dataIndex];
            const word = r.pct >= 0 ? `升了 ${r.pct}%` : `降了 ${Math.abs(r.pct)}%`;
            return `<div><strong>${r.label}</strong>（点一下可在下方看详细走势图）</div>
                    <div>数值变化：<strong>从 ${r.first} 变到 ${r.last}（${word}）</strong></div>`;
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

  // 6. Tab 2: 单项指标正常范围走势图
  function renderSingleMetricOption(chart, primary, secondary, isDark) {
    const P = getPalette(isDark);

    if (secondary && secondary.id !== primary.id) {
      const allMonths = Array.from(
        new Set([
          ...primary.series.map((s) => s.date.slice(0, 7)),
          ...secondary.series.map((s) => s.date.slice(0, 7))
        ])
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
            textStyle: { color: "#fff", fontSize: 12.5 }
          },
          xAxis: {
            type: "category",
            data: allMonths.map(formatFriendlyMonth),
            axisLabel: { color: P.text, fontWeight: 600 },
            axisLine: { lineStyle: { color: P.gridLine } }
          },
          yAxis: [
            {
              type: "value",
              name: primary.shortName,
              nameTextStyle: { color: "#2563eb", fontWeight: 700 },
              axisLabel: { color: P.muted },
              splitLine: { lineStyle: { color: P.gridLine, type: "dashed" } }
            },
            {
              type: "value",
              name: secondary.shortName,
              nameTextStyle: { color: "#ea580c", fontWeight: 700 },
              axisLabel: { color: P.muted },
              splitLine: { show: false }
            }
          ],
          series: [
            {
              name: primary.shortName,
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
              name: secondary.shortName,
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
        lineStyle: { color: "#10b981", type: "dashed", width: 1.6 },
        label: { formatter: "充足达标线 75（超过它就够用了！）", color: "#10b981", position: "insideEndTop", fontWeight: 700 }
      });
      markLines.push({
        yAxis: 50,
        lineStyle: { color: "#f59e0b", type: "dashed" },
        label: { formatter: "缺乏提醒线 50", color: "#f59e0b", position: "insideEndBottom" }
      });
    } else {
      markLines.push({
        yAxis: refMax,
        lineStyle: { color: "#ef4444", type: "dashed", width: 1.5 },
        label: { formatter: `正常最高线 ${refMax}`, color: "#ef4444", position: "insideEndTop", fontWeight: 700 }
      });
      if (primary.id === "LDLC") {
        markLines.push({
          yAxis: 4.9,
          lineStyle: { color: "#991b1b", type: "dotted", width: 1.6 },
          label: { formatter: "建议找医生配降脂药线 4.9", color: "#ef4444", position: "insideStartTop", fontWeight: 700 }
        });
      }
    }

    chart.setOption(
      {
        animationDuration: 500,
        grid: { left: 50, right: 24, top: 36, bottom: 34 },
        tooltip: {
          trigger: "axis",
          backgroundColor: P.tooltipBg,
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 12.5 },
          formatter(params) {
            const p = params[0];
            const item = primary.series[p.dataIndex];
            const statusWord =
              item.flag === "high" ? " ↑ 偏高了" : item.flag === "low" ? " ↓ 偏低" : " ✓ 正常范围";
            return `<div style="font-weight:700;margin-bottom:4px;">${primary.name}</div>
                    <div>检查日期：${item.date} ${item.isCustom ? "(手动试填)" : ""}</div>
                    <div>查出结果：<strong>${item.value}</strong>${statusWord}</div>
                    <div>医院正常标准：${item.refText}</div>`;
          }
        },
        xAxis: {
          type: "category",
          data: primary.series.map((s) => formatFriendlyMonth(s.date.slice(0, 7))),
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
