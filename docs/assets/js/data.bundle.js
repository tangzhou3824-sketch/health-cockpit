// 自动生成文件 — 请勿直接手改！请编辑 04_结构化数据源/medical_source.json 后运行 node scripts/sync_site.mjs
window.__HEALTH_COCKPIT_DATA__ = {
  "patient": {
    "name": "周女士",
    "gender": "女",
    "age": 53,
    "surgeryDate": "2021-08",
    "postOpDuration": "5年4个月（已顺利跨过5年康复大关）",
    "primaryDiagnosis": "2021年8月左乳手术后康复期（现吃“依西美坦”近3年防复发中）",
    "hospital": "中南大学湘雅二医院",
    "therapyBadge": "正在吃：依西美坦(近3年) + 维D3滴剂",
    "currentMedicationSummary": "最早吃他莫昔芬 → 换来曲唑吃了1年 → 现换吃“依西美坦”已近3年；平时只滴维生素D3（没吃护肝药、胃药和止痛药）",
    "anthropometrics": {
      "heightCm": 158,
      "weightJin": 117,
      "weightKg": 58.5,
      "bmi": 23.43,
      "bmiCategory": "标准正常身材！（健康标准是 18.5～23.9，妈妈是 23.4，一点都不算胖，只是脂肪偏爱往肝脏存）",
      "bloodPressure": "高压117 / 低压85（血压正常，没有高血压！）",
      "targetWeightJin": "112～114斤（人并不胖不用节食，平时散步快走把肚子和肝里的脂肪消耗掉3～5斤就足够好）",
      "summary": "身高1米58 · 体重117斤(标准身材) · 血压117/85(正常)"
    },
    "supplementedProfile": {
      "pathology": "适合吃内分泌药的类型（复发风险可控，原始病理单下次去医院可顺便让医生查一下）",
      "endocrine": "最早吃他莫昔芬 → 换来曲唑1年 → 现吃“依西美坦”已两年多接近3年（术后共5年4个月）",
      "otherMeds": "每天只用维生素D3滴剂（没有吃钙片、护肝药、胃药和止痛药）",
      "giNotes": "平时胃里就不太舒服、爱打嗝嗳气，吃完饭更明显，有时反酸烧心；身高1米58、体重117斤（BMI 23.4 标准体重）；血压117/85正常"
    },
    "knownHistory": [
      "2021年8月做了左边乳腺手术，至今平安走过 5 年 4 个月；防复发用药三阶段：最早吃“他莫昔芬” → 换“来曲唑”吃了1年 → 现换“依西美坦”吃了两年多（接近3年）",
      "身高1米58、体重117斤（体重指数23.4，属于标准正常体重，并不肥胖），血压117/85很正常；吃依西美坦这两三年来，最近三次抽血胆固醇和转氨酶持续偏高（期间没吃过护肝药）",
      "去年底查出缺维生素D，坚持滴了一年维生素D3滴剂，今年已经完全补够达标了"
    ],
    "currentSymptoms": [
      {
        "system": "最近胃不舒服（平时就有，吃完饭更明显）",
        "detail": "老觉得胃里不舒坦、反复打嗝嗳气（往上顶气），吃完饭更厉害，有时候还会反酸水、胸口窝发热烧心（目前还没吃过胃药）",
        "severity": "attention",
        "clinicalCorrelation": "先放宽心：肠胃防癌指标非常低，血色素高达140（一点没贫血），B超和CT也看清胆囊和胰腺干干净净没长结石。之所以吃完饭爱打嗝反酸，主要是胃消化变慢、食物在胃里停久了涨气，加上胃酸往上反流（另外提醒：依西美坦要求饭后半小时内吃，避免空腹刺激胃）。因为还没吃过胃药，去消化科吹口气（查幽门螺杆菌）、做个无痛胃镜，开点助消化和护胃的药就能明显好转。"
      },
      {
        "system": "人并不胖，但胆固醇偏高 + 脂肪肝转氨酶偏高",
        "detail": "身高1米58、体重117斤完全在标准范围内，但这次总胆固醇（6.88↑）和坏胆固醇（5.08↑）偏高，最近三次转氨酶也偏高（这次66.5↑）",
        "severity": "warning",
        "clinicalCorrelation": "这下彻底破案了：妈妈人并不胖，甘油三酯也不高（1.51），之所以有脂肪肝和高胆固醇，不是吃胖的，而是吃来曲唑（1年）和依西美坦（近3年）把雌激素压得很低之后引起的常见药物代谢反应！雌激素变少会让身体清理胆固醇变慢、脂肪偏爱往肝里存。好在肝脏底子和排毒能力依然特别棒！不用挨饿减肥，只要坚持每天快走散步、下次看医生问清依西美坦还要吃多久并配一点温和降脂药就能管住。"
      }
    ]
  },
  "summaryKPIs": {
    "totalScreenshots": 60,
    "uniqueReports": 38,
    "followUpBatches": 5,
    "dateSpan": "2024-03 至 2026-12（报告内追溯至 2023-03）",
    "metastasisRiskStatus": "未见复发或转移征象",
    "latestTumorMarkers": "10/10 项全优（CA15-3: 6.04, CEA: 0.77）",
    "activeAbnormalCount": 8,
    "improvedMetricCount": 3
  },
  "timelineMilestones": [
    {
      "id": "2021-08",
      "date": "2021-08",
      "postOp": "手术起点",
      "title": "2021年8月：顺利完成左边乳腺手术",
      "type": "surgery",
      "hasUploadedReports": false,
      "summary": "顺利做完手术，之后按医嘱分阶段吃防复发药：最早吃“他莫昔芬” → 中间换“来曲唑”吃1年 → 后换“依西美坦”吃近3年至今。",
      "pendingInfo": "小贴士：手术至今已满 5 年 4 个月（其中来曲唑1年+依西美坦近3年），下次复诊记得问主任：依西美坦现在能停药了吗，还是要把后两种药凑满5年再停？"
    },
    {
      "id": "2023-ref",
      "date": "2023-03 / 2023-07",
      "postOp": "术后约 1.5～2 年",
      "title": "2023年：常规拍片复查（医院系统里有底档）",
      "type": "reference",
      "hasUploadedReports": false,
      "summary": "从后来的报告记录能看到，2023年3月做过肝脏核磁和头部CT，2023年7月做过肺部CT，结果都很稳定，医院电脑里一直留着做对比。",
      "pendingInfo": ""
    },
    {
      "id": "2024-03",
      "date": "2024-03-14 ~ 03-18",
      "postOp": "术后 2年7个月",
      "title": "2024年3月：春季全面复查（7份检查单）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 7,
      "tumorStatus": "全身平安，肝功能和防癌指标全正常",
      "keyFindings": [
        "4项防癌指标全部正常（乳腺核心指标 CA15-3 只有 7.90，离上限31还远得很）",
        "这时候转氨酶完全正常（谷丙 25.5，谷草 18.9）；抽血确认雌激素压得很低（<10↓），正处于换吃“依西美坦”的早期阶段",
        "肺部CT：肺上几个不到5毫米的小结节跟2023年一样没变；有轻度脂肪肝",
        "B超：左边手术部位干干净净；右边乳房有个5毫米的良性小增生；肝上有良性小结节（考虑血管瘤）"
      ]
    },
    {
      "id": "2024-09",
      "date": "2024-09-25 ~ 09-27",
      "postOp": "术后 3年1个月",
      "title": "2024年9月：秋季全身拍片大排查（5份检查单）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 5,
      "tumorStatus": "全身骨头和脑部都安全；肝上一个小影子留待核磁复核",
      "keyFindings": [
        "全身骨扫描：从头到脚的骨头都查了，没有任何骨转移！（顺便排除了头CT里额骨小影子的嫌疑）",
        "肝脏增强CT：提示脂肪肝，另外怀疑肝上有个6毫米的小强化影，医生建议做更准的核磁共振确认一下",
        "头部增强CT：脑子里没有转移灶；有中老年人常见的轻度脑动脉硬化（提醒咱们后面要管好胆固醇）",
        "肺部CT和乳腺B超：肺上微小结节和右边乳房良性小增生都老老实实没变化"
      ]
    },
    {
      "id": "2025-05",
      "date": "2025-05-09 ~ 05-13",
      "postOp": "术后 3年9个月",
      "title": "2025年5月：春季复查 + 肝脏核磁共振定心丸（8份检查单）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 8,
      "tumorStatus": "【重要好消息】核磁共振证实肝上没长坏东西！转氨酶第一次开始偏高",
      "keyFindings": [
        "【大定心丸】专门做了最准的肝脏增强核磁共振（MR）：去年CT怀疑的那个肝上小影子根本不存在，只是脂肪肝！",
        "4项防癌指标继续全部正常（乳腺指标 8.20、全身指标 CEA 2.14）",
        "【身体发出的小提醒】吃依西美坦一年多后，转氨酶第一次超标（谷丙升到 62.1↑），坏胆固醇也升到了 3.75↑",
        "肺部CT、乳腺/甲状腺B超、妇科B超全部稳定正常"
      ]
    },
    {
      "id": "2025-12",
      "date": "2025-12-02 ~ 12-04",
      "postOp": "术后 4年4个月",
      "title": "2025年12月：冬季复查 + 骨头营养专项检查（11份检查单）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 11,
      "tumorStatus": "防癌继续平安；查出缺维生素D；胆固醇涨得更快了",
      "keyFindings": [
        "上腹部和肺部增强CT：脂肪肝比之前轻了一点，肝和肺都安安全全，没有转移",
        "防癌指标 CEA 降到了 1.63；血常规 24 项全部正常",
        "【血脂继续涨】总胆固醇涨到 6.11↑，坏胆固醇涨到 4.72↑；转氨酶 49.4↑（比5月份稍微降了一点）",
        "【骨头营养检查】查出维生素D只有 50（不够用），连累甲状旁腺素跟着升高（96.7↑），从此开始每天滴维生素D3滴剂"
      ]
    },
    {
      "id": "2026-12",
      "date": "2026-12-28 ~ 12-29",
      "postOp": "术后 5年4个月（跨过五年大关！）",
      "title": "2026年12月：最新五周年全面大复查（7份检查单）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 7,
      "tumorStatus": "🎉 跨过5年里程碑：10项防癌指标全优 + 骨扫描无转移！维D补够了，重点管血脂和胃",
      "keyFindings": [
        "【最开心的好消息】10项防癌指标全部正常，而且乳腺指标（6.04）和CEA（0.77）双双降到三年来最低！全身骨扫描也确认骨头没有转移（只有腰椎劳损老化）",
        "【维D补成功了】每天滴维生素D3立了大功，维生素D从去年的 50 涨到了 79，正式进入“充足”标准！",
        "【当前最需要管的】总胆固醇涨到 6.88↑、坏胆固醇涨到 5.08↑（超过了4.9的吃药调理线）；转氨酶也升到三年最高（谷丙 66.5↑、谷草 43.2↑）",
        "【B超顺带发现的小情况】右边乳房依然是良性增生；新看到甲状腺3毫米小水泡、肾里3毫米泥沙样小结石（多喝水）、子宫1厘米小肌瘤，全都是良性小问题，不用害怕"
      ]
    }
  ],
  "metrics": {
    "CA153": {
      "id": "CA153",
      "category": "tumor",
      "name": "乳腺防复发核心指标 (CA15-3)",
      "shortName": "乳腺防癌(CA15-3)",
      "unit": "U/mL",
      "unitNote": "标准临床单位（小程序未单列）",
      "refMin": 0,
      "refMax": 35,
      "clinicalRole": "专门盯防乳腺有没有复发转移的“头号哨兵”（数字越低越安全）",
      "priority": "critical",
      "status": "normal",
      "trendSummary": "连续 3 年稳稳停在非常安全的低位（医院上限是 35，咱们今年只有 6.04，还不到警戒线的五分之一），而且今年比前两年更低了，一百个放心！",
      "series": [
        {
          "date": "2024-03-14",
          "value": 7.9,
          "refText": "0.00～31.30",
          "refMaxAtTime": 31.3,
          "flag": "normal",
          "img": "img_58.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 8.2,
          "refText": "0.00～31.30",
          "refMaxAtTime": 31.3,
          "flag": "normal",
          "img": "img_43.jpg"
        },
        {
          "date": "2026-12-29",
          "value": 6.04,
          "refText": "≤35.00",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_07.jpg"
        }
      ]
    },
    "CEA": {
      "id": "CEA",
      "category": "tumor",
      "name": "全身防癌通用指标 (CEA)",
      "shortName": "全身防癌(CEA)",
      "unit": "ng/mL",
      "unitNote": "报告参考值内嵌单位 ng/mL",
      "refMin": 0,
      "refMax": 5,
      "clinicalRole": "观察全身（乳腺、肺、肝、肠胃）有没有肿瘤风险的通用指标",
      "priority": "critical",
      "status": "normal",
      "trendSummary": "4 次抽血全都正常（上限 5.0），从去年 5 月的 2.14 一路降到今年的 0.77，是三年来最低、最让人安心的一次！",
      "series": [
        {
          "date": "2024-03-14",
          "value": 1.35,
          "refText": "0.000～10.900",
          "refMaxAtTime": 5,
          "flag": "normal",
          "img": "img_56.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 2.14,
          "refText": "非吸烟:0-5ng/mL",
          "refMaxAtTime": 5,
          "flag": "normal",
          "img": "img_42.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 1.63,
          "refText": "非吸烟:0-5ng/mL",
          "refMaxAtTime": 5,
          "flag": "normal",
          "img": "img_28.jpg"
        },
        {
          "date": "2026-12-29",
          "value": 0.77,
          "refText": "≤5.00",
          "refMaxAtTime": 5,
          "flag": "normal",
          "img": "img_07.jpg"
        }
      ]
    },
    "CA125": {
      "id": "CA125",
      "category": "tumor",
      "name": "妇科与胸腹防癌指标 (CA125)",
      "shortName": "妇科防癌(CA125)",
      "unit": "U/mL",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 35,
      "clinicalRole": "排查妇科、肚子里和胸腔有没有异常隐患的指标",
      "priority": "high",
      "status": "normal",
      "trendSummary": "一直特别平稳（上限 35，咱们今年只有 6.93），完全正常。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 7.9,
          "refText": "0.00～35.00",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_58.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 10.8,
          "refText": "0.00～35.00",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_43.jpg"
        },
        {
          "date": "2026-12-29",
          "value": 6.93,
          "refText": "≤35.00",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_07.jpg"
        }
      ]
    },
    "CA199": {
      "id": "CA199",
      "category": "tumor",
      "name": "肠胃与胆胰防癌指标 (CA19-9)",
      "shortName": "肠胃防癌(CA19-9)",
      "unit": "U/mL",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 35,
      "clinicalRole": "排查胃、肠道、胆囊、胰腺隐患的指标（正好帮最近的胃不舒服把关）",
      "priority": "high",
      "status": "normal",
      "trendSummary": "连续 3 年一路微降（5.98 → 4.62 → 4.26，上限 35），有力说明最近胃胀反酸不是恶性的坏毛病，不用自己吓自己。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 5.98,
          "refText": "0.00～37.00",
          "refMaxAtTime": 37,
          "flag": "normal",
          "img": "img_58.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 4.62,
          "refText": "0.00～37.00",
          "refMaxAtTime": 37,
          "flag": "normal",
          "img": "img_43.jpg"
        },
        {
          "date": "2026-12-29",
          "value": 4.26,
          "refText": "≤35.00",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_07.jpg"
        }
      ]
    },
    "ALT": {
      "id": "ALT",
      "category": "liver",
      "name": "肝脏负荷·谷丙转氨酶 (ALT)",
      "shortName": "谷丙转氨酶(肝负荷)",
      "unit": "U/L",
      "unitNote": "标准临床单位",
      "refMin": 7,
      "refMax": 40,
      "clinicalRole": "最灵敏反映肝细胞累不累、有没有被脂肪“糊住”引起轻微发炎的指标",
      "priority": "critical",
      "status": "high",
      "trendSummary": "2024年刚吃依西美坦不久时还完全正常（25.5），吃到近两三年这 3 次都偏高（今年 66.5↑，正常应 ≤40）。妈妈1米58、117斤并不胖，主要是药把雌激素压低后脂肪容易存到肝里引起的轻度发炎，多散步运动+调理血脂就能好转。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 25.5,
          "refText": "7.0～40.0",
          "refMaxAtTime": 40,
          "flag": "normal",
          "img": "img_59.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 62.1,
          "refText": "7.0～40.0",
          "refMaxAtTime": 40,
          "flag": "high",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 49.4,
          "refText": "7.0～40.0",
          "refMaxAtTime": 40,
          "flag": "high",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 66.5,
          "refText": "7.0～40.0",
          "refMaxAtTime": 40,
          "flag": "high",
          "img": "img_10.jpg"
        }
      ]
    },
    "AST": {
      "id": "AST",
      "category": "liver",
      "name": "肝脏辅助·谷草转氨酶 (AST)",
      "shortName": "谷草转氨酶(肝辅助)",
      "unit": "U/L",
      "unitNote": "标准临床单位",
      "refMin": 13,
      "refMax": 35,
      "clinicalRole": "配合谷丙转氨酶一起看肝细胞受损深不深的搭档指标",
      "priority": "critical",
      "status": "high",
      "trendSummary": "跟着谷丙转氨酶一起轻微偏高（今年 43.2↑，正常应 ≤35），超标不多，说明只是表层脂肪偏多，肝脏深层底子依然很好。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 18.9,
          "refText": "13.0～35.0",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_59.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 39.2,
          "refText": "13.0～35.0",
          "refMaxAtTime": 35,
          "flag": "high",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 32.1,
          "refText": "13.0～35.0",
          "refMaxAtTime": 35,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 43.2,
          "refText": "13.0～35.0",
          "refMaxAtTime": 35,
          "flag": "high",
          "img": "img_10.jpg"
        }
      ]
    },
    "ALP": {
      "id": "ALP",
      "category": "liver",
      "name": "胆道与骨骼平安指标·碱性磷酸酶",
      "shortName": "碱性磷酸酶(胆/骨)",
      "unit": "U/L",
      "unitNote": "标准临床单位",
      "refMin": 50,
      "refMax": 135,
      "clinicalRole": "既看胆汁排得通不通畅，也帮着看骨头有没有异常破坏",
      "priority": "medium",
      "status": "normal",
      "trendSummary": "4 次检查全部稳稳正常（54～73，正常 50～135），既说明胆囊胆管没堵，也佐证骨头很安全。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 54,
          "refText": "50.0～135.0",
          "refMaxAtTime": 135,
          "flag": "normal",
          "img": "img_59.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 61,
          "refText": "50.0～135.0",
          "refMaxAtTime": 135,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 58,
          "refText": "50.0～135.0",
          "refMaxAtTime": 135,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 73,
          "refText": "50.0～135.0",
          "refMaxAtTime": 135,
          "flag": "normal",
          "img": "img_10.jpg"
        }
      ]
    },
    "TBIL": {
      "id": "TBIL",
      "category": "liver",
      "name": "肝脏排毒黄疸指标·总胆红素",
      "shortName": "总胆红素(看黄疸)",
      "unit": "μmol/L",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 21,
      "clinicalRole": "看肝脏排毒顺不顺畅、有没有黄疸的指标",
      "priority": "low",
      "status": "normal",
      "trendSummary": "一直很正常（13.0～16.3，正常 ≤21），肝脏排毒很通畅。",
      "series": [
        {
          "date": "2025-05-09",
          "value": 16.3,
          "refText": "0.0～21.0",
          "refMaxAtTime": 21,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 13,
          "refText": "0.0～21.0",
          "refMaxAtTime": 21,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 14.3,
          "refText": "0.0～21.0",
          "refMaxAtTime": 21,
          "flag": "normal",
          "img": "img_10.jpg"
        }
      ]
    },
    "ALB": {
      "id": "ALB",
      "category": "liver",
      "name": "身体营养底子·白蛋白",
      "shortName": "白蛋白(看营养)",
      "unit": "g/L",
      "unitNote": "标准临床单位",
      "refMin": 40,
      "refMax": 55,
      "clinicalRole": "看肝脏制造营养的能力和身体底子好不好的硬指标",
      "priority": "low",
      "status": "normal",
      "trendSummary": "一直保持在 48～50 的优秀高水平（正常 40～55），说明妈妈营养吸收和肝脏底子非常扎实！",
      "series": [
        {
          "date": "2025-05-09",
          "value": 48.2,
          "refText": "40.0～55.0",
          "refMaxAtTime": 55,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 48.4,
          "refText": "40.0～55.0",
          "refMaxAtTime": 55,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 50.1,
          "refText": "40.0～55.0",
          "refMaxAtTime": 55,
          "flag": "normal",
          "img": "img_10.jpg"
        }
      ]
    },
    "TC": {
      "id": "TC",
      "category": "lipid",
      "name": "血液总胆固醇",
      "shortName": "总胆固醇",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 2.9,
      "refMax": 5.2,
      "clinicalRole": "血液里胆固醇的总量（太高了会让血管慢慢变硬、加重脂肪肝）",
      "priority": "critical",
      "status": "high",
      "trendSummary": "这一年半涨得比较明显：从 5.06 涨到 6.11↑，今年到了 6.88↑（正常应 ≤5.20）。妈妈身材标准、饮食也不油腻，主要跟长期吃来曲唑、依西美坦压低雌激素后胆固醇代谢变慢有关，需要让医生帮忙管一管了。",
      "series": [
        {
          "date": "2025-05-09",
          "value": 5.06,
          "refText": "2.90～5.20",
          "refMaxAtTime": 5.2,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 6.11,
          "refText": "2.90～5.20",
          "refMaxAtTime": 5.2,
          "flag": "high",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 6.88,
          "refText": "2.90～5.20",
          "refMaxAtTime": 5.2,
          "flag": "high",
          "img": "img_10.jpg"
        }
      ]
    },
    "LDLC": {
      "id": "LDLC",
      "category": "lipid",
      "name": "“坏胆固醇”·低密度脂蛋白",
      "shortName": "坏胆固醇(LDL)",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 3.4,
      "clinicalRole": "最容易粘在血管壁上长斑块的“坏胆固醇”（超过 4.9 建议找医生评估吃降脂药）",
      "priority": "critical",
      "status": "high",
      "trendSummary": "连续 3 次升高（3.75↑ → 4.72↑ → 5.08↑，正常应 <3.40），今年刚超过 4.9 的吃药提醒线，下次复诊一定要让医生看看要不要配点温和的降脂药保护血管。",
      "series": [
        {
          "date": "2025-05-09",
          "value": 3.75,
          "refText": "< 3.40",
          "refMaxAtTime": 3.4,
          "flag": "high",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 4.72,
          "refText": "< 3.40",
          "refMaxAtTime": 3.4,
          "flag": "high",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 5.08,
          "refText": "< 3.40",
          "refMaxAtTime": 3.4,
          "flag": "high",
          "img": "img_10.jpg"
        }
      ]
    },
    "NONHDLC": {
      "id": "NONHDLC",
      "category": "lipid",
      "name": "给血管添堵的胆固醇总和 (非HDL-C)",
      "shortName": "血管负担胆固醇",
      "unit": "mmol/L",
      "unitNote": "总胆固醇 - HDL-C",
      "refMin": 0,
      "refMax": 4.2,
      "clinicalRole": "把“好胆固醇”扣掉以后，所有会增加血管负担的胆固醇总和",
      "priority": "high",
      "status": "high",
      "trendSummary": "从 3.88 升到 5.48↑（正常应 <4.20），和“坏胆固醇”一样提示咱们要少吃油腻甜食、看医生调理血脂。",
      "series": [
        {
          "date": "2025-05-09",
          "value": 3.88,
          "refText": "< 4.20",
          "refMaxAtTime": 4.2,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 4.77,
          "refText": "< 4.20",
          "refMaxAtTime": 4.2,
          "flag": "high",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 5.48,
          "refText": "< 4.20",
          "refMaxAtTime": 4.2,
          "flag": "high",
          "img": "img_10.jpg"
        }
      ]
    },
    "TG": {
      "id": "TG",
      "category": "lipid",
      "name": "血液油腻度·甘油三酯",
      "shortName": "甘油三酯(油腻度)",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 1.71,
      "clinicalRole": "直接受最近吃饭油不油、甜食白米饭多不多影响的指标",
      "priority": "medium",
      "status": "normal",
      "trendSummary": "一直没超标（今年 1.51，正常 <1.71），加上妈妈1米58、117斤身材很标准，说明胆固醇高并不是大鱼大肉吃胖的，而是吃依西美坦后的体质代谢变化。",
      "series": [
        {
          "date": "2025-05-09",
          "value": 1.44,
          "refText": "<1.71",
          "refMaxAtTime": 1.71,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 1.17,
          "refText": "<1.71",
          "refMaxAtTime": 1.71,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 1.51,
          "refText": "<1.71",
          "refMaxAtTime": 1.71,
          "flag": "normal",
          "img": "img_10.jpg"
        }
      ]
    },
    "HDLC": {
      "id": "HDLC",
      "category": "lipid",
      "name": "“好胆固醇”·高密度脂蛋白",
      "shortName": "好胆固醇(清道夫)",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 1.04,
      "refMax": 2.5,
      "clinicalRole": "帮血管清理垃圾的“好胆固醇”（这项越高越好）",
      "priority": "low",
      "status": "normal",
      "trendSummary": "从 1.18 稳步升到 1.40（大于 1.04 就很健康），血管自我保护能力不错！",
      "series": [
        {
          "date": "2025-05-09",
          "value": 1.18,
          "refText": ">1.04",
          "refMaxAtTime": 2.5,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 1.34,
          "refText": ">1.04",
          "refMaxAtTime": 2.5,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 1.4,
          "refText": ">1.04",
          "refMaxAtTime": 2.5,
          "flag": "normal",
          "img": "img_10.jpg"
        }
      ]
    },
    "VITD": {
      "id": "VITD",
      "category": "bone",
      "name": "护骨营养·维生素D水平",
      "shortName": "维生素D(护骨)",
      "unit": "nmol/L",
      "unitNote": "湘雅二院分层：缺乏<50；不足50-75；充足75-250",
      "refMin": 75,
      "refMax": 250,
      "clinicalRole": "帮骨头把钙吸收进去的“金钥匙”（吃来曲唑、依西美坦这类药容易让骨钙流失，全靠维生素D护航）",
      "priority": "high",
      "status": "improved",
      "trendSummary": "【今年最大进步！】去年只有 50（不够用），坚持滴了一年维生素D3滴剂后，今年涨到了 79（75以上就达标充足了），补得特别棒！",
      "series": [
        {
          "date": "2025-12-04",
          "value": 50,
          "refText": "缺乏<50;不足50-75;充足75-250",
          "refMaxAtTime": 250,
          "flag": "low",
          "img": "img_13.jpg"
        },
        {
          "date": "2026-12-29",
          "value": 79,
          "refText": "缺乏<50;不足50-75;充足75-250",
          "refMaxAtTime": 250,
          "flag": "normal",
          "img": "img_08.jpg"
        }
      ]
    },
    "PLT": {
      "id": "PLT",
      "category": "blood",
      "name": "止血小卫士·血小板数量",
      "shortName": "血小板数量",
      "unit": "×10⁹/L",
      "unitNote": "标准临床单位",
      "refMin": 125,
      "refMax": 350,
      "clinicalRole": "负责身体止血、凝血的细胞数量",
      "priority": "high",
      "status": "watch",
      "trendSummary": "目前 170 完全在正常安全线以内（正常 125～350），只是比前年（276）稍微往下降了点，不用吃药，每年抽血顺便看一眼就行。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 276,
          "refText": "125～350",
          "refMaxAtTime": 350,
          "flag": "normal",
          "img": "img_60.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 187,
          "refText": "125～350",
          "refMaxAtTime": 350,
          "flag": "normal",
          "img": "img_30.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 170,
          "refText": "125～350",
          "refMaxAtTime": 350,
          "flag": "normal",
          "img": "img_11.jpg"
        }
      ]
    },
    "PDW": {
      "id": "PDW",
      "category": "blood",
      "name": "血小板个头大小差异 (PDW)",
      "shortName": "血小板大小差异",
      "unit": "fL / %",
      "unitNote": "参考值 9.9～16.1",
      "refMin": 9.9,
      "refMax": 16.1,
      "clinicalRole": "看血小板个头均不均匀的附带小指标（只要血小板总数正常，这项单独高一点不用管）",
      "priority": "medium",
      "status": "high",
      "trendSummary": "今年 17.6↑（正常 9.9～16.1）稍微高一点点，在血小板总数（170）完全正常的情况下没有风险，不用紧张。",
      "series": [
        {
          "date": "2024-03-14",
          "value": 9.6,
          "refText": "9.9～16.1",
          "refMaxAtTime": 16.1,
          "flag": "low",
          "img": "img_60.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 14.6,
          "refText": "9.9～16.1",
          "refMaxAtTime": 16.1,
          "flag": "normal",
          "img": "img_30.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 17.6,
          "refText": "9.9～16.1",
          "refMaxAtTime": 16.1,
          "flag": "high",
          "img": "img_11.jpg"
        }
      ]
    },
    "WBC": {
      "id": "WBC",
      "category": "blood",
      "name": "身体抵抗力·白细胞",
      "shortName": "白细胞(抵抗力)",
      "unit": "×10⁹/L",
      "unitNote": "标准临床单位",
      "refMin": 3.5,
      "refMax": 9.5,
      "clinicalRole": "看身体免疫力好不好、有没有感染发炎的指标",
      "priority": "low",
      "status": "normal",
      "trendSummary": "连续 3 年稳稳保持在 5.5～6.1 的好水平（正常 3.5～9.5），妈妈平时抵抗力很稳！",
      "series": [
        {
          "date": "2024-03-14",
          "value": 6.12,
          "refText": "3.50～9.50",
          "refMaxAtTime": 9.5,
          "flag": "normal",
          "img": "img_60.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 5.53,
          "refText": "3.50～9.50",
          "refMaxAtTime": 9.5,
          "flag": "normal",
          "img": "img_30.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 5.47,
          "refText": "3.50～9.50",
          "refMaxAtTime": 9.5,
          "flag": "normal",
          "img": "img_11.jpg"
        }
      ]
    },
    "HGB": {
      "id": "HGB",
      "category": "blood",
      "name": "气血足不足·血红蛋白",
      "shortName": "血红蛋白(看贫血)",
      "unit": "g/L",
      "unitNote": "标准临床单位",
      "refMin": 115,
      "refMax": 150,
      "clinicalRole": "看有没有贫血、胃肠道有没有慢性出血的重要指标",
      "priority": "medium",
      "status": "normal",
      "trendSummary": "连续 3 年高达 137～140（正常 115～150），气血非常足，一点不贫血，也侧面证明最近胃不舒服并没有胃出血！",
      "series": [
        {
          "date": "2024-03-14",
          "value": 137,
          "refText": "115～150",
          "refMaxAtTime": 150,
          "flag": "normal",
          "img": "img_60.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 140,
          "refText": "115～150",
          "refMaxAtTime": 150,
          "flag": "normal",
          "img": "img_30.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 140,
          "refText": "115～150",
          "refMaxAtTime": 150,
          "flag": "normal",
          "img": "img_11.jpg"
        }
      ]
    },
    "CR": {
      "id": "CR",
      "category": "renal",
      "name": "肾脏排毒指标·肌酐",
      "shortName": "肌酐(看肾脏)",
      "unit": "μmol/L",
      "unitNote": "标准临床单位",
      "refMin": 44,
      "refMax": 133,
      "clinicalRole": "看肾脏过滤排毒功能好不好的核心指标",
      "priority": "low",
      "status": "normal",
      "trendSummary": "4 次检查都在 54～65 的健康区间（正常 44～133），肾功能很好！",
      "series": [
        {
          "date": "2024-03-14",
          "value": 54.7,
          "refText": "44.0～133.0",
          "refMaxAtTime": 133,
          "flag": "normal",
          "img": "img_59.jpg"
        },
        {
          "date": "2025-05-09",
          "value": 55,
          "refText": "44.0～133.0",
          "refMaxAtTime": 133,
          "flag": "normal",
          "img": "img_44.jpg"
        },
        {
          "date": "2025-12-02",
          "value": 58,
          "refText": "44.0～133.0",
          "refMaxAtTime": 133,
          "flag": "normal",
          "img": "img_31.jpg"
        },
        {
          "date": "2026-12-28",
          "value": 65,
          "refText": "44.0～133.0",
          "refMaxAtTime": 133,
          "flag": "normal",
          "img": "img_10.jpg"
        }
      ]
    }
  },
  "singlePointHighlights": [
    {
      "date": "2026-12-28",
      "name": "运送坏胆固醇的颗粒·载脂蛋白B",
      "value": "1.46 ↑",
      "ref": "0.60～1.17",
      "status": "high",
      "category": "血脂偏高项",
      "note": "和“坏胆固醇 5.08↑”是一个意思，说明血液里胆固醇颗粒偏多，需要一起调理降脂",
      "img": "img_10.jpg"
    },
    {
      "date": "2026-12-28",
      "name": "跑进肝脏的零散脂肪·游离脂肪酸",
      "value": "1.10 ↑",
      "ref": "0.10～0.90",
      "status": "high",
      "category": "脂肪肝相关",
      "note": "妈妈虽然不胖，但低雌激素状态下脂肪容易分解往肝脏里跑，从而推高转氨酶；每天坚持快走散步就能帮肝脏把这些脂肪烧掉",
      "img": "img_10.jpg"
    },
    {
      "date": "2025-12-04",
      "name": "管骨头钙平衡的激素·甲状旁腺素",
      "value": "96.70 ↑",
      "ref": "18.40～80.10",
      "status": "watch",
      "category": "骨头营养",
      "note": "去年是因为缺维生素D（当时只有50）才连累它升高的；今年维D已经补到79达标了，下次复查可以顺便抽血看它降回来没有",
      "img": "img_12.jpg"
    },
    {
      "date": "2025-12-04",
      "name": "骨头新陈代谢指标·骨钙素",
      "value": "11",
      "ref": "绝经后女性: 13～48",
      "status": "watch",
      "category": "骨头营养",
      "note": "去年稍微偏低一点点，另外两项骨指标都正常；平时记得多喝牛奶、吃豆制品补钙",
      "img": "img_15.jpg"
    },
    {
      "date": "2024-03-14",
      "name": "体内雌激素水平·雌二醇",
      "value": "<10 ↓（压得很低）",
      "ref": "绝经期: 10～28",
      "status": "info",
      "category": "吃药防癌效果",
      "note": "这是好现象！吃来曲唑和依西美坦的目的就是把雌激素压低、不给乳腺坏细胞营养，说明药效发挥得很到位",
      "img": "img_56.jpg"
    },
    {
      "date": "2026-12-29",
      "name": "肝癌/胃肠癌等其余 6 项防癌指标",
      "value": "全部正常 ✓",
      "ref": "甲胎蛋白 3.16 / 铁蛋白 125 等",
      "status": "normal",
      "category": "防癌大套餐",
      "note": "今年查的 10 项防癌大套餐里，管肝脏、消化道、神经内分泌的其余指标也全都稳稳正常",
      "img": "img_07.jpg"
    }
  ],
  "organSurveillance": [
    {
      "organ": "① 左边手术部位 & 两边腋窝、脖子淋巴结",
      "icon": "shield",
      "riskLevel": "safe",
      "badge": "连查5次 · 干干净净",
      "metastasisConclusion": "手术刀口周围和两边腋窝、脖子淋巴结全都干干净净，没有任何复发迹象！",
      "evolution": [
        {
          "date": "2024年3月",
          "modality": "B超 + 胸部CT",
          "finding": "左边术后恢复很好，没长包块也没积液；两边腋窝和脖子淋巴结都正常"
        },
        {
          "date": "2024年9月",
          "modality": "B超 + 胸部增强CT",
          "finding": "左边手术区和两边腋窝淋巴结继续保持正常"
        },
        {
          "date": "2025年5月",
          "modality": "B超 + 胸部CT",
          "finding": "胸壁、腋窝、脖子全都正常，无肿大淋巴结"
        },
        {
          "date": "2025年12月",
          "modality": "B超 + 胸部增强CT",
          "finding": "手术区和全身浅表、胸腔淋巴结全部正常"
        },
        {
          "date": "2026年12月",
          "modality": "最新乳腺/甲状腺B超",
          "finding": "满5年4个月复查：左边胸壁干干净净，两边腋窝和脖子淋巴结全都正常"
        }
      ]
    },
    {
      "organ": "② 右边健康的乳房（日常保护监测）",
      "icon": "breast",
      "riskLevel": "benign",
      "badge": "良性小增生 · 3年没变",
      "metastasisConclusion": "只是很常见的良性乳腺小增生/小水泡（B超评为安全的3类），连续3年只有5～7毫米没长大，不用吃药也不用手术",
      "evolution": [
        {
          "date": "2024年3月",
          "modality": "乳腺B超",
          "finding": "右乳有约 5×3 毫米的小增生结节（良性3类）"
        },
        {
          "date": "2024年9月",
          "modality": "乳腺B超",
          "finding": "还是 5×3 毫米，大小一点没变（良性3类）"
        },
        {
          "date": "2025年5月",
          "modality": "乳腺B超",
          "finding": "约 6×2 毫米，无异常血流（良性3类）"
        },
        {
          "date": "2025年12月",
          "modality": "乳腺B超",
          "finding": "7×3 毫米良性小增生（3类）+ 4×2 毫米良性小水泡囊肿（2类）"
        },
        {
          "date": "2026年12月",
          "modality": "最新乳腺B超",
          "finding": "较大一个约 6×3 毫米，边界清楚、形态规则，医生明确写“考虑增生可能性大”（良性3类），每年做B超看着就行"
        }
      ]
    },
    {
      "organ": "③ 肝脏、胆囊、胰腺与脾脏",
      "icon": "liver",
      "riskLevel": "attention",
      "badge": "核磁已排除坏东西 · 主要是脂肪肝",
      "metastasisConclusion": "去年核磁共振已经彻底排除肝转移嫌疑！目前主要是脂肪肝，外加良性的“肝血管瘤”可能；胆囊和胰腺都很健康",
      "evolution": [
        {
          "date": "2024年3月",
          "modality": "B超 + CT",
          "finding": "轻度脂肪肝；B超见肝上有 22×16 毫米边界清楚的小结节；胆囊胰腺都正常"
        },
        {
          "date": "2024年9月",
          "modality": "肝脏增强CT",
          "finding": "脂肪肝；CT怀疑肝上有个 6 毫米小影子，医生谨慎起见建议做核磁共振看清楚"
        },
        {
          "date": "2025年5月",
          "modality": "【最准】肝脏增强核磁(MR)",
          "finding": "【彻底放心】核磁共振看清了：之前CT怀疑的那个小影子根本没有，只是脂肪肝造成的虚惊一场！"
        },
        {
          "date": "2025年12月",
          "modality": "上腹增强CT + B超",
          "finding": "CT显示脂肪肝比之前轻了一点，也没见异常坏东西；B超考虑肝上原有小结节是良性血管瘤（像皮肤小红痣，不癌变）"
        },
        {
          "date": "2026年12月",
          "modality": "最新肝胆胰脾B超",
          "finding": "依然是脂肪肝 + 肝内良性表现的小结节（24×22毫米，3年大小基本稳定，考虑血管瘤）；胆囊光滑没结石，胰腺脾脏全正常"
        }
      ]
    },
    {
      "organ": "④ 两边肺部",
      "icon": "lung",
      "riskLevel": "safe",
      "badge": "微小肺结节连查5次没变",
      "metastasisConclusion": "肺上有几个不到5毫米的微小肺结节（普通人做CT也很常见），连续观察两年半一丁点没长大，不是转移瘤",
      "evolution": [
        {
          "date": "2023年7月",
          "modality": "高分辨肺CT（医院底档）",
          "finding": "最早拍片留底"
        },
        {
          "date": "2024年3月",
          "modality": "肺部三维CT",
          "finding": "不到5毫米的小结节跟2023年一样没变，胸腔无积水"
        },
        {
          "date": "2024年9月",
          "modality": "肺部增强CT",
          "finding": "小结节大小形态同前，完全稳定"
        },
        {
          "date": "2025年5月",
          "modality": "肺部三维CT",
          "finding": "继续保持稳定，医生明确写“肿瘤证据不足”"
        },
        {
          "date": "2025年12月",
          "modality": "肺部增强薄层CT",
          "finding": "连续两年半毫无变化，安全稳定（今年底还没拍肺CT，下次复诊可问医生是否按年度常规拍一个）"
        }
      ]
    },
    {
      "organ": "⑤ 全身骨头（骨扫描）",
      "icon": "bone",
      "riskLevel": "safe",
      "badge": "两次全身骨扫描都无转移",
      "metastasisConclusion": "2024年和今年12月做了两次全身骨头大扫描，全身骨头都没有肿瘤转移！腰椎那一点提示只是常见的腰肌腰椎老化",
      "evolution": [
        {
          "date": "2024年9月26日",
          "modality": "头部CT顺带看颅骨",
          "finding": "额头右边骨头有个小低密度影，医生建议做全身骨扫描确认"
        },
        {
          "date": "2024年9月27日",
          "modality": "第一次全身骨扫描",
          "finding": "第二天立刻做了全身骨扫描：全身骨头干干净净，没有任何骨转移！"
        },
        {
          "date": "2026年12月29日",
          "modality": "第二次高灵敏全身骨扫描",
          "finding": "最新复查：全身骨头依然没有转移！报告写的“腰椎L4、L5代谢活跃，考虑退变”就是中老年人常见的腰椎劳损老化，不用怕"
        }
      ]
    },
    {
      "organ": "⑥ 头部血管、甲状腺、双肾与妇科",
      "icon": "other",
      "riskLevel": "benign",
      "badge": "都是良性小毛病 · 多喝水多保养",
      "metastasisConclusion": "脑部无转移（有轻度血管硬化所以要降胆固醇）；今年B超顺带看到的甲状腺小水泡、肾泥沙小结晶、子宫小肌瘤全都是良性的",
      "evolution": [
        {
          "date": "头部血管 (2024.09)",
          "modality": "头部增强CT",
          "finding": "脑子里没长坏东西；有轻度脑动脉硬化（所以现在把胆固醇降下来对保护脑血管特别重要）"
        },
        {
          "date": "甲状腺 (2026.12)",
          "modality": "最新甲状腺B超",
          "finding": "右边长了个 3×2 毫米的小水泡（良性囊肿2类，完全不用治）"
        },
        {
          "date": "两个肾脏 (2026.12)",
          "modality": "最新双肾输尿管B超",
          "finding": "肾里有 3 毫米的泥沙样小结晶（还没堵住输尿管，平时每天多喝温开水就能帮着冲出来）"
        },
        {
          "date": "妇科子宫 (2024～2026)",
          "modality": "最新子宫附件B超",
          "finding": "绝经后正常表现（子宫内膜厚2毫米很安全），子宫壁上有个 1 厘米的小肌瘤（绝经后一般自己会慢慢变小，不用管）"
        }
      ]
    }
  ],
  "reports": [
    {
      "id": "R202612-01",
      "batch": "2026-12",
      "date": "2026-12-29 17:37:00",
      "category": "核医学/ECT",
      "title": "全身骨扫描 (18F-NaF)",
      "reportNo": "ECT2***015",
      "dept": "乳腺外科门诊 / 核医学科",
      "doctor": "叶医生",
      "hasAbnormal": false,
      "tag": "✓ 骨头无转移（仅腰椎老化）",
      "images": [
        "img_06.jpg"
      ],
      "conclusion": "【大白话解读】全身骨头都安全，没有骨转移！报告写的“腰椎L4、L5代谢活跃、考虑退变”就是咱们中老年人常见的腰椎劳损老化，平时别久坐弯腰提重物就行。",
      "detail": "【简要病史】乳腺恶性肿瘤，行骨显像评估骨骼情况。【显像方法】静脉注射18F-NaF 5.9mCi，1小时后行全身骨显像。【影像所见】全身骨骼采集完整，图像清晰，腰椎L4、L5见放射性浓聚；其余诸骨未见明显放射性分布异常浓聚或稀疏缺损区。可见肾脏及膀胱生理性显影。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_全身骨扫描_(18F-NaF)_img_06.jpg"
      ],
      "localImages": [
        "img_06.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202612-02",
      "batch": "2026-12",
      "date": "2026-12-29 13:40:11",
      "category": "肿瘤标志物",
      "title": "C12 肿瘤标志物十项 (核医学)",
      "reportNo": "2016***083",
      "dept": "乳腺外科门诊 / 核医学科化学发光室",
      "doctor": "潘医生",
      "hasAbnormal": false,
      "tag": "✓ 10项防癌指标全部正常",
      "images": [
        "img_07.jpg"
      ],
      "conclusion": "【大白话解读】10项防癌大套餐全部正常！最关键的乳腺指标 CA15-3（6.04）和全身指标 CEA（0.77）都降到了三年最低点，肠胃、肝脏防癌指标也全都很低，特别让人安心。",
      "detail": "CA19-9: 4.26 (≤35.00) | NSE: 4.86 (≤13.00) | CEA: 0.77 (≤5.00) | CA242: 2.36 (≤20.00) | 铁蛋白: 125.01 (0.00～219.00) | β-HCG: <0.30 (≤3.00) | AFP: 3.16 (≤20.00) | CA125: 6.93 (≤35.00) | 生长激素: <0.50 (≤7.50) | CA15-3: 6.04 (≤35.00)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_C12_肿瘤标志物十项_(核医学)_img_07.jpg"
      ],
      "localImages": [
        "img_07.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202612-03",
      "batch": "2026-12",
      "date": "2026-12-29 12:49:28",
      "category": "骨代谢/内分泌",
      "title": "25羟维生素D测定",
      "reportNo": "2016***476",
      "dept": "乳腺外科门诊 / 代谢内分泌实验室",
      "doctor": "刘医生",
      "hasAbnormal": false,
      "tag": "✓ 维生素D补够达标了",
      "images": [
        "img_08.jpg"
      ],
      "conclusion": "【大白话解读】维生素D从去年的 50 涨到了今年的 79（75以上就算充足达标）！说明这一年每天滴维生素D3滴剂效果特别好，继续保持。",
      "detail": "25-羟基维生素D: 79 | 参考值：成人(缺乏)<50; 成人(不足)50-75; 成人(充足)75-250",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_25羟维生素D测定_img_08.jpg"
      ],
      "localImages": [
        "img_08.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202612-04",
      "batch": "2026-12",
      "date": "2026-12-29 10:34:34",
      "category": "超声检查",
      "title": "双肾输尿管+肝胆胰脾+门脉系统+子宫附件经腹彩超",
      "reportNo": "US13***474",
      "dept": "超声诊断科",
      "doctor": "郭医生",
      "hasAbnormal": true,
      "tag": "脂肪肝 / 肾小结晶 / 子宫小肌瘤",
      "images": [
        "img_01.jpg",
        "img_02.jpg",
        "img_03.jpg",
        "img_04.jpg"
      ],
      "conclusion": "【大白话解读】①还是有脂肪肝，肝上2厘米多的小结节跟前两年差不多大，医生考虑是良性的“肝血管瘤”（不癌变）；②胆囊胰腺很健康；③两个肾里有3毫米泥沙样小结晶（平时要多喝水）；④子宫有个1厘米良性小肌瘤（绝经后不用管）。",
      "detail": "肝脏形态饱满，右肝斜径约128mm，肝内多个低回声结节（边界清形态规则，较大约24×22mm），余实质光点细密，近场增强远场衰减；门静脉宽10mm，向肝血流平均流速20cm/s；胆总管上段5mm；胆囊、胰腺（头20mm体12mm）、脾脏（厚29mm）正常。双肾集合系统多个强光点（左3×2mm，右3×3mm），无积液。子宫前位54×36×20mm，内膜厚约2mm，后壁低回声结节10×8mm。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_双肾输尿管_肝胆胰脾_门脉系统_子宫附件经腹彩超_p1_img_01.jpg",
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_双肾输尿管_肝胆胰脾_门脉系统_子宫附件经腹彩超_p2_img_02.jpg",
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_双肾输尿管_肝胆胰脾_门脉系统_子宫附件经腹彩超_p3_img_03.jpg",
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_双肾输尿管_肝胆胰脾_门脉系统_子宫附件经腹彩超_p4_img_04.jpg"
      ],
      "localImages": [
        "img_01.jpg",
        "img_02.jpg",
        "img_03.jpg",
        "img_04.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202612-05",
      "batch": "2026-12",
      "date": "2026-12-29 10:28:00",
      "category": "超声检查",
      "title": "乳腺彩超 + 甲状腺及颈部淋巴结彩超",
      "reportNo": "US13***473",
      "dept": "超声诊断科",
      "doctor": "郭医生",
      "hasAbnormal": false,
      "tag": "✓ 手术区干净 / 右乳良性增生",
      "images": [
        "img_05.jpg"
      ],
      "conclusion": "【大白话解读】①左边手术胸壁、两边腋窝和脖子淋巴结全都干干净净；②右边乳房有6毫米小结节，医生明确写“考虑良性增生”（3类）；③甲状腺有个3毫米良性小水泡（2类），都不用吃药处理。",
      "detail": "左乳切除术后，左侧胸壁未见明显肿块及液暗区声像；右乳可见多个低回声结节，边界清，形态规则，较大的位于11点，大小约6×3mm，无血彩；双侧腋窝及双侧颈部未见肿块或肿大淋巴结；甲状腺右侧叶见3×2mm囊性结节，边界清透声可。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261229_乳腺彩超_甲状腺及颈部淋巴结彩超_img_05.jpg"
      ],
      "localImages": [
        "img_05.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202612-06",
      "batch": "2026-12",
      "date": "2026-12-28 16:55:01",
      "category": "生化/肝肾血脂",
      "title": "肝功能 + 肾功能 + 血脂扩展全套（27项）",
      "reportNo": "2015***250",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "杨医生",
      "hasAbnormal": true,
      "tag": "注意：胆固醇和转氨酶偏高",
      "images": [
        "img_10.jpg"
      ],
      "conclusion": "【大白话解读】这份抽血单里有两个问题要管：①胆固醇高了（总胆固醇 6.88↑、坏胆固醇 5.08↑）；②脂肪肝导致转氨酶偏高（谷丙 66.5↑、谷草 43.2↑）。好消息是肝脏排毒（胆红素）、营养底子（白蛋白50.1）和肾功能全部非常好！",
      "detail": "前白蛋白 298.7 | GGT 33.0 | ALP 73.0 | TG 1.51 | TC 6.88↑ (2.90~5.20) | HDL-C 1.40 | LDL-C 5.08↑ (<3.40) | 非HDL-C 5.48↑ (<4.20) | HDL-C/TC 0.20 | 脂蛋白(a) 33.5 | 载脂蛋白-A1 1.70 | 载脂蛋白-B 1.46↑ (0.60~1.17) | ADA 11.6 | ALT 66.5↑ (7.0~40.0) | AST 43.2↑ (13.0~35.0) | AST/ALT 0.65 | 总蛋白 79.9 | 白蛋白 50.1 | 球蛋白 29.8 | 白球比 1.68 | 总胆红素 14.3 | 直接胆红素 <2.9 | 总胆汁酸 <5.0 | 尿素 3.90 | 肌酐 65.0 | 尿酸 268.0 | 游离脂肪酸 1.10↑ (0.10~0.90)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261228_肝功能_肾功能_血脂扩展全套（27项）_img_10.jpg"
      ],
      "localImages": [
        "img_10.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202612-07",
      "batch": "2026-12",
      "date": "2026-12-28 16:20:02",
      "category": "血常规",
      "title": "血细胞分析（五分类 24项）",
      "reportNo": "2015***256",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "莫医生",
      "hasAbnormal": true,
      "tag": "✓ 气血抵抗力都很好（无贫血）",
      "images": [
        "img_11.jpg"
      ],
      "conclusion": "【大白话解读】白细胞（抵抗力 5.47）、血红蛋白（气血 140，一点不贫血）、血小板总数（170）全都正常！只有最后一项“血小板大小差异 17.6↑”稍微高一点点，总数正常就没事。",
      "detail": "WBC 5.47 | HGB 140 | RBC 4.59 | PLT 170 | NEUT# 3.33 (61.0%) | LYMPH# 1.79 (32.7%) | EO# 0.05 (0.9%) | BASO# 0.03 (0.5%) | MONO# 0.27 (4.9%) | HCT 42.5 | MCV 92.6 | MCH 30.5 | MCHC 329 | RDW-CV 13.2 | RDW-SD 45.0 | MPV 12.4 | PCT 0.21 | 大血小板比例 44.0 | PDW 17.6↑ (9.9~16.1)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告/20261228_血细胞分析（五分类_24项）_img_11.jpg"
      ],
      "localImages": [
        "img_11.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2026-12_五周年年度大复查_7份报告"
    },
    {
      "id": "R202512-01",
      "batch": "2025-12",
      "date": "2025-12-04 12:59:48",
      "category": "骨代谢/内分泌",
      "title": "骨代谢三项 (N-MID + β-CTX + totalPINP)",
      "reportNo": "1881***541",
      "dept": "内分泌门诊 / 代谢内分泌实验室",
      "doctor": "刘医生",
      "hasAbnormal": true,
      "tag": "骨头新陈代谢基本正常",
      "images": [
        "img_09.jpg",
        "img_14.jpg",
        "img_15.jpg",
        "img_16.jpg",
        "img_17.jpg"
      ],
      "conclusion": "【大白话解读】查骨头新陈代谢的三项指标：两项完全正常（没有出现骨质快速流失），只有“骨钙素 11”比绝经后标准（13）稍微低一点点，平时注意补维D、喝牛奶吃豆制品就行。",
      "detail": "骨钙素: 11 (绝经前11-43; 绝经后13-48) | 总I型胶原氨基端延长肽(totalPINP): 46.34 (绝经后20.25-76.31) | β胶原特殊序列(β-CTX): 270 (绝经后113-1008)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_骨代谢三项_(N-MID_β-CTX_totalPINP)_p1_img_09.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_骨代谢三项_(N-MID_β-CTX_totalPINP)_p2_img_14.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_骨代谢三项_(N-MID_β-CTX_totalPINP)_p3_img_15.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_骨代谢三项_(N-MID_β-CTX_totalPINP)_p4_img_16.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_骨代谢三项_(N-MID_β-CTX_totalPINP)_p5_img_17.jpg"
      ],
      "localImages": [
        "img_09.jpg",
        "img_14.jpg",
        "img_15.jpg",
        "img_16.jpg",
        "img_17.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-02",
      "batch": "2025-12",
      "date": "2025-12-04 12:46:58",
      "category": "骨代谢/内分泌",
      "title": "甲状旁腺激素测定 (PTH)",
      "reportNo": "1881***332",
      "dept": "内分泌门诊 / 代谢内分泌实验室",
      "doctor": "刘医生",
      "hasAbnormal": true,
      "tag": "因当时缺维D引起轻度偏高",
      "images": [
        "img_12.jpg"
      ],
      "conclusion": "【大白话解读】去年底甲状旁腺素 96.70↑（正常≤80），主要是当时身体缺维生素D（只有50），身体为了保住血钙自动多分泌了一点。今年维D补够后，下次可以顺便复查一下它降下来没有。",
      "detail": "甲状旁腺素0分钟: 96.70 ↑ | 参考值: 18.40～80.10",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_甲状旁腺激素测定_(PTH)_img_12.jpg"
      ],
      "localImages": [
        "img_12.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-03",
      "batch": "2025-12",
      "date": "2025-12-04 12:44:34",
      "category": "骨代谢/内分泌",
      "title": "25羟维生素D测定",
      "reportNo": "1881***044",
      "dept": "内分泌门诊 / 代谢内分泌实验室",
      "doctor": "刘医生",
      "hasAbnormal": true,
      "tag": "当时维D偏少（今年已补好）",
      "images": [
        "img_13.jpg"
      ],
      "conclusion": "【大白话解读】去年底查出维生素D只有 50，刚好卡在“缺乏/不足”的边上，所以从那之后开始滴维生素D3滴剂（今年复查已经涨到79达标啦！）。",
      "detail": "25-羟基维生素D: 50 | 参考值：成人(缺乏)<50; 成人(不足)50-75; 成人(充足)75-250",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_25羟维生素D测定_img_13.jpg"
      ],
      "localImages": [
        "img_13.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-04",
      "batch": "2025-12",
      "date": "2025-12-04 12:12:04",
      "category": "血常规",
      "title": "红细胞沉降率测定 (ESR)",
      "reportNo": "1881***325",
      "dept": "内分泌门诊 / 检验医学科",
      "doctor": "杨医生",
      "hasAbnormal": false,
      "tag": "✓ 血沉正常（无发炎）",
      "images": [
        "img_18.jpg",
        "img_20.jpg"
      ],
      "conclusion": "【大白话解读】血沉结果是 8（0～20都正常），说明身体里没有风湿或急性发炎。",
      "detail": "血沉: 8 | 参考值: 0～20",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_红细胞沉降率测定_(ESR)_p1_img_18.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251204_红细胞沉降率测定_(ESR)_p2_img_20.jpg"
      ],
      "localImages": [
        "img_18.jpg",
        "img_20.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-05",
      "batch": "2025-12",
      "date": "2025-12-02 17:59:26",
      "category": "CT/MRI影像",
      "title": "CT上腹部平扫+增强+薄层",
      "reportNo": "CT20***470",
      "dept": "放射科",
      "doctor": "刘医生",
      "hasAbnormal": true,
      "tag": "✓ 脂肪肝减轻，肝胆胰肾都平安",
      "images": [
        "img_22.jpg",
        "img_21.jpg"
      ],
      "conclusion": "【大白话解读】上腹部增强CT好消息：2024年怀疑过的那个肝上小影子这次也没看见，而且脂肪肝比之前还减轻了一点；胆囊、胰腺、脾脏、双肾全都正常。",
      "detail": "对比2024-09-25 CT片示：肝脏大小形态正常，肝实质密度不均匀减低较前减轻，CT值约48HU同前。原S4/8见结节状异常密度灶现未见显示。胆囊、肝内外胆管、胰腺、脾脏、双肾及腹膜后均未见明显异常。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_CT上腹部平扫_增强_薄层_p1_img_22.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_CT上腹部平扫_增强_薄层_p2_img_21.jpg"
      ],
      "localImages": [
        "img_22.jpg",
        "img_21.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-06",
      "batch": "2025-12",
      "date": "2025-12-02 16:53:28",
      "category": "CT/MRI影像",
      "title": "CT肺部平扫+增强+薄层",
      "reportNo": "CT20***470",
      "dept": "放射科",
      "doctor": "廖医生",
      "hasAbnormal": false,
      "tag": "✓ 肺上微小结节很稳定",
      "images": [
        "img_19.jpg"
      ],
      "conclusion": "【大白话解读】肺部增强CT：左边术后正常，腋窝纵隔都没肿大淋巴结；肺上不到5毫米的小结节跟半年前一模一样，不是转移瘤。",
      "detail": "对比2025-05-09 CT：左乳呈术后改变，双侧腋窝未见肿大淋巴结。双肺散在直径小于5mm的结节大致同前。各叶段支气管开口通畅，纵隔无增大淋巴结，双侧胸腔无积液。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_CT肺部平扫_增强_薄层_img_19.jpg"
      ],
      "localImages": [
        "img_19.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-07",
      "batch": "2025-12",
      "date": "2025-12-02 13:28:59",
      "category": "肿瘤标志物",
      "title": "癌胚抗原 (CEA)",
      "reportNo": "1880***092",
      "dept": "乳腺外科门诊 / 核医学科化学发光室",
      "doctor": "潘医生",
      "hasAbnormal": false,
      "tag": "✓ 防癌指标 CEA 正常下降",
      "images": [
        "img_28.jpg",
        "img_29.jpg"
      ],
      "conclusion": "【大白话解读】全身防癌指标 CEA 为 1.63（正常上限5.0），比当年5月份的2.14往下降了，很安全。",
      "detail": "癌胚抗原: 1.630 | 参考值: 0-10ng/mL; 非吸烟人群:0-5ng/mL",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_癌胚抗原_(CEA)_p1_img_28.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_癌胚抗原_(CEA)_p2_img_29.jpg"
      ],
      "localImages": [
        "img_28.jpg",
        "img_29.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-08",
      "batch": "2025-12",
      "date": "2025-12-02 10:49:07",
      "category": "血常规",
      "title": "血细胞分析（五分类 24项）",
      "reportNo": "1880***852",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "张医生",
      "hasAbnormal": false,
      "tag": "✓ 血常规24项全正常",
      "images": [
        "img_30.jpg"
      ],
      "conclusion": "【大白话解读】血常规24项指标没有一个箭头，抵抗力、血色素（140）、血小板（187）全都健康达标。",
      "detail": "WBC 5.53 | HGB 140 | RBC 4.61 | PLT 187 | NEUT# 3.02 (54.6%) | LYMPH# 2.05 (37.1%) | MONO# 0.36 (6.5%) | HCT 43.8 | MCV 95.0 | MPV 11.7 | 大血小板比例 38.3 | PDW 14.6",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_血细胞分析（五分类_24项）_img_30.jpg"
      ],
      "localImages": [
        "img_30.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-09",
      "batch": "2025-12",
      "date": "2025-12-02 10:46:13",
      "category": "生化/肝肾血脂",
      "title": "肝功能 + 肾功能 + 血脂 + 电解质全套（25项）",
      "reportNo": "1880***084",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "胡医生",
      "hasAbnormal": true,
      "tag": "胆固醇升高 / 谷丙转氨酶略高",
      "images": [
        "img_31.jpg"
      ],
      "conclusion": "【大白话解读】总胆固醇升到了 6.11↑、坏胆固醇 4.72↑；谷丙转氨酶 49.4↑（比5月份的62稍微降了点），谷草转氨酶恢复正常（32.1）；血钙、钾钠、肾功能全正常。",
      "detail": "ALP 58.0 | LDH 185.0 | TG 1.17 | TC 6.11↑ | HDL-C 1.34 | LDL-C 4.72↑ | 非HDL-C 4.77↑ | ALT 49.4↑ | AST 32.1 | AST/ALT 0.65 | 总蛋白 77.3 | 白蛋白 48.4 | 总胆红素 13.0 | 直接胆红素 <2.9 | 总胆汁酸 <5.0 | 尿素 7.10 | 肌酐 58.0 | 尿酸 259.0 | 钠 141.3 | 钾 3.96 | 氯 102.8 | 钙 2.38",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_肝功能_肾功能_血脂_电解质全套（25项）_img_31.jpg"
      ],
      "localImages": [
        "img_31.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-10",
      "batch": "2025-12",
      "date": "2025-12-02 10:20:00",
      "category": "超声检查",
      "title": "甲状腺彩超 + 乳腺及双腋窝彩超",
      "reportNo": "US13***601",
      "dept": "超声诊断科",
      "doctor": "张医生",
      "hasAbnormal": false,
      "tag": "✓ 术后干净 / 右乳良性小结节",
      "images": [
        "img_23.jpg",
        "img_24.jpg",
        "img_25.jpg"
      ],
      "conclusion": "【大白话解读】左边手术区、腋窝、脖子、甲状腺全都没问题；右边乳房还是良性小增生（3类）和小水泡（2类）。",
      "detail": "左侧胸壁未见肿块及液暗区；右乳较大低回声位于1点约7×3mm，较大无回声囊肿位于12点约4×2mm，均无血彩；双腋窝、甲状腺及双侧颈部未见结节或肿大淋巴结。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_甲状腺彩超_乳腺及双腋窝彩超_p1_img_23.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_甲状腺彩超_乳腺及双腋窝彩超_p2_img_24.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_甲状腺彩超_乳腺及双腋窝彩超_p3_img_25.jpg"
      ],
      "localImages": [
        "img_23.jpg",
        "img_24.jpg",
        "img_25.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202512-11",
      "batch": "2025-12",
      "date": "2025-12-02 10:18:00",
      "category": "超声检查",
      "title": "肝胆胰脾彩超 + 门脉系统彩超",
      "reportNo": "US13***602",
      "dept": "超声诊断科",
      "doctor": "张医生",
      "hasAbnormal": true,
      "tag": "脂肪肝 + 肝良性血管瘤可能",
      "images": [
        "img_26.jpg",
        "img_27.jpg"
      ],
      "conclusion": "【大白话解读】有脂肪肝；肝上小结节（22×16毫米）里面没有异常血流，B超医生判断考虑良性的“血管瘤”，定期复查即可。",
      "detail": "右肝斜径约122mm，肝内多个低回声结节（边界清形态规则，较大22×16mm，内未见血流），实质光点细密远场衰减；门静脉宽10mm（Vmax 18cm/s）；胆囊、胰腺、脾（厚27mm）正常。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_肝胆胰脾彩超_门脉系统彩超_p1_img_26.jpg",
        "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告/20251202_肝胆胰脾彩超_门脉系统彩超_p2_img_27.jpg"
      ],
      "localImages": [
        "img_26.jpg",
        "img_27.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-12_冬季及骨代谢复查_11份报告"
    },
    {
      "id": "R202505-01",
      "batch": "2025-05",
      "date": "2025-05-13 17:24:46",
      "category": "CT/MRI影像",
      "title": "MR肝脏平扫+增强",
      "reportNo": "MR20***267",
      "dept": "放射科",
      "doctor": "尹医生",
      "hasAbnormal": false,
      "tag": "★ 关键定心丸：核磁排除肝上疑点",
      "images": [
        "img_32.jpg",
        "img_33.jpg",
        "img_34.jpg"
      ],
      "conclusion": "【大白话解读】专门针对肝脏做的增强核磁共振（看肝最准的检查）：明确证实2024年CT怀疑过的那个小影子根本不存在！除了脂肪肝，肝脏没有长任何坏东西！",
      "detail": "乳腺恶性肿瘤复查MR肝脏平扫+增强，结合2024-09-25 CT片示：肝脏大小形态正常，反相位图肝实质信号减低（脂肪肝）。原CT示肝S4/8异常强化结节，现MRI未见显示。胆囊、胰腺、脾脏、肝内外胆管及腹膜后均未见异常。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250513_MR肝脏平扫_增强_p1_img_32.jpg",
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250513_MR肝脏平扫_增强_p2_img_33.jpg",
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250513_MR肝脏平扫_增强_p3_img_34.jpg"
      ],
      "localImages": [
        "img_32.jpg",
        "img_33.jpg",
        "img_34.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-02",
      "batch": "2025-05",
      "date": "2025-05-11 10:57:18",
      "category": "CT/MRI影像",
      "title": "CT肺部平扫加三维成像",
      "reportNo": "CT20***809",
      "dept": "放射科",
      "doctor": "易医生",
      "hasAbnormal": false,
      "tag": "✓ 肺微小结节稳定无变化",
      "images": [
        "img_35.jpg"
      ],
      "conclusion": "【大白话解读】肺上不到5毫米的小结节跟2024年对比没变化，医生明确写“肿瘤证据不足”，不用担心。",
      "detail": "对比2024-09-25 CT：左乳呈术后改变，双侧腋窝未见肿大淋巴结。双肺散在直径小于5mm结节大致同前。纵隔无增大淋巴结，胸腔无积液。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250511_CT肺部平扫加三维成像_img_35.jpg"
      ],
      "localImages": [
        "img_35.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-03",
      "batch": "2025-05",
      "date": "2025-05-09 15:26:00",
      "category": "超声检查",
      "title": "子宫附件经腹彩超",
      "reportNo": "US01***462",
      "dept": "超声诊断科",
      "doctor": "王医生",
      "hasAbnormal": false,
      "tag": "✓ 妇科子宫附件正常",
      "images": [
        "img_36.jpg"
      ],
      "conclusion": "【大白话解读】绝经后正常的子宫表现，干干净净，没看到包块。",
      "detail": "子宫前位 45×36×23mm，实质回声均匀，内膜线状，宫内及肌壁未见肿块；双侧附件区未见肿块。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_子宫附件经腹彩超_img_36.jpg"
      ],
      "localImages": [
        "img_36.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-04",
      "batch": "2025-05",
      "date": "2025-05-09 13:40:07",
      "category": "肿瘤标志物",
      "title": "糖类抗原 CA125 + CA15-3 + CA19-9",
      "reportNo": "1810***693",
      "dept": "乳腺外科门诊 / 核医学科化学发光室",
      "doctor": "刘医生",
      "hasAbnormal": false,
      "tag": "✓ 乳腺与肠胃3项防癌指标全正常",
      "images": [
        "img_43.jpg"
      ],
      "conclusion": "【大白话解读】乳腺防癌指标 CA15-3（8.20）、妇科指标 CA125（10.80）、肠胃指标 CA19-9（4.62）全部正常！",
      "detail": "糖类抗原125: 10.80 (0.00～35.00) | 糖类抗原19-9: 4.62 (0.00～37.00) | 糖类抗原15-3: 8.20 (0.00～31.30)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_糖类抗原_CA125_CA15-3_CA19-9_img_43.jpg"
      ],
      "localImages": [
        "img_43.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-05",
      "batch": "2025-05",
      "date": "2025-05-09 13:31:55",
      "category": "肿瘤标志物",
      "title": "癌胚抗原 (CEA)",
      "reportNo": "1810***723",
      "dept": "乳腺外科门诊 / 核医学科化学发光室",
      "doctor": "刘医生",
      "hasAbnormal": false,
      "tag": "✓ 防癌指标 CEA 正常",
      "images": [
        "img_42.jpg"
      ],
      "conclusion": "【大白话解读】全身防癌指标 CEA 2.14（正常应≤5.0），完全在安全范围里。",
      "detail": "癌胚抗原: 2.140 | 参考值: 非吸烟人群 0-5ng/mL",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_癌胚抗原_(CEA)_img_42.jpg"
      ],
      "localImages": [
        "img_42.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-06",
      "batch": "2025-05",
      "date": "2025-05-09 12:24:00",
      "category": "超声检查",
      "title": "肝胆胰脾门脉彩超",
      "reportNo": "US01***451",
      "dept": "超声诊断科",
      "doctor": "廖医生",
      "hasAbnormal": true,
      "tag": "脂肪肝 + 肝内良性表现小结节",
      "images": [
        "img_41.jpg"
      ],
      "conclusion": "【大白话解读】B超提示脂肪肝和肝内边界清楚的小结节（4天后做的增强核磁共振已确认肝脏无恶性病变）。",
      "detail": "右肝斜径127mm，肝内多个低回声结节（边界清形态规则，较大25×19mm），实质光点细密远场衰减；门静脉10mm（Vmax 18cm/s）；胆囊、胰腺、脾（厚27mm）正常。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_肝胆胰脾门脉彩超_img_41.jpg"
      ],
      "localImages": [
        "img_41.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-07",
      "batch": "2025-05",
      "date": "2025-05-09 12:19:00",
      "category": "超声检查",
      "title": "腋窝彩超 + 甲状腺及颈部淋巴结彩超 + 乳腺彩超",
      "reportNo": "US01***413",
      "dept": "超声诊断科",
      "doctor": "廖医生",
      "hasAbnormal": false,
      "tag": "✓ 腋窝甲状腺正常 / 右乳良性增生",
      "images": [
        "img_37.jpg",
        "img_38.jpg",
        "img_39.jpg",
        "img_40.jpg"
      ],
      "conclusion": "【大白话解读】左边胸壁、腋窝、甲状腺和脖子淋巴结全都正常；右边乳房6毫米良性小增生（3类）。",
      "detail": "左侧胸壁无肿块液暗区；右乳1点约6×2mm低回声区，无血彩；双侧腋窝、甲状腺及双侧颈部均未见结节或肿大淋巴结。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_腋窝彩超_甲状腺及颈部淋巴结彩超_乳腺彩超_p1_img_37.jpg",
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_腋窝彩超_甲状腺及颈部淋巴结彩超_乳腺彩超_p2_img_38.jpg",
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_腋窝彩超_甲状腺及颈部淋巴结彩超_乳腺彩超_p3_img_39.jpg",
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_腋窝彩超_甲状腺及颈部淋巴结彩超_乳腺彩超_p4_img_40.jpg"
      ],
      "localImages": [
        "img_37.jpg",
        "img_38.jpg",
        "img_39.jpg",
        "img_40.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202505-08",
      "batch": "2025-05",
      "date": "2025-05-09 11:54:58",
      "category": "生化/肝肾血脂",
      "title": "肝功能 + 肾功能 + 血脂 + 电解质全套（25项）",
      "reportNo": "1810***866",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "胡医生",
      "hasAbnormal": true,
      "tag": "转氨酶和坏胆固醇首次开始偏高",
      "images": [
        "img_44.jpg"
      ],
      "conclusion": "【大白话解读】吃依西美坦一年多后的代谢变化：转氨酶第一次偏高（谷丙 62.1↑、谷草 39.2↑），坏胆固醇也开始超标（3.75↑）；肾功能、白蛋白、血钙全都正常。",
      "detail": "ALP 61.0 | LDH 200.0 | TG 1.44 | TC 5.06 | HDL-C 1.18 | LDL-C 3.75↑ | 非HDL-C 3.88 | ALT 62.1↑ | AST 39.2↑ | AST/ALT 0.63 | 总蛋白 77.6 | 白蛋白 48.2 | 总胆红素 16.3 | 直接胆红素 3.1 | 总胆汁酸 0.5 | 尿素 5.50 | 肌酐 55.0 | 尿酸 287.0 | 钠 144.1 | 钾 4.07 | 氯 106.4 | 钙 2.46",
      "localArchiveFiles": [
        "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告/20250509_肝功能_肾功能_血脂_电解质全套（25项）_img_44.jpg"
      ],
      "localImages": [
        "img_44.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2025-05_春季复查及肝MR_8份报告"
    },
    {
      "id": "R202409-01",
      "batch": "2024-09",
      "date": "2024-09-27 14:00:33",
      "category": "核医学/ECT",
      "title": "全身骨扫描 (Tc-99m-MDP)",
      "reportNo": "ECT2***655",
      "dept": "乳腺外科门诊 / 核医学科",
      "doctor": "叶医生",
      "hasAbnormal": false,
      "tag": "✓ 全身骨头扫描无转移",
      "images": [
        "img_45.jpg"
      ],
      "conclusion": "【大白话解读】全身骨头拍片大排查：从头到脚没有发现任何肿瘤骨转移迹象，非常安全！",
      "detail": "静脉注射Tc-99m-MDP 25mCi，3小时后行全身骨显像：全身诸骨未见局限性放射性分布异常浓聚或稀疏缺损区。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-09_秋季全身排查_5份报告/20240927_全身骨扫描_(Tc-99m-MDP)_img_45.jpg"
      ],
      "localImages": [
        "img_45.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-09_秋季全身排查_5份报告"
    },
    {
      "id": "R202409-02",
      "batch": "2024-09",
      "date": "2024-09-26 11:37:57",
      "category": "CT/MRI影像",
      "title": "CT肺部平扫增强三维成像",
      "reportNo": "CT01***902",
      "dept": "乳腺外科门诊 / 放射科",
      "doctor": "陈医生",
      "hasAbnormal": false,
      "tag": "✓ 肺部增强CT稳定平安",
      "images": [
        "img_46.jpg"
      ],
      "conclusion": "【大白话解读】左边手术区和腋窝无异常，肺上不到5毫米的微小结节和半年前一样没变。",
      "detail": "对比2024-03-15 CT：左乳呈术后改变，双腋窝及纵隔未见肿大淋巴结，双肺散在 <5mm 结节大致同前，无胸水。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-09_秋季全身排查_5份报告/20240926_CT肺部平扫增强三维成像_img_46.jpg"
      ],
      "localImages": [
        "img_46.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-09_秋季全身排查_5份报告"
    },
    {
      "id": "R202409-03",
      "batch": "2024-09",
      "date": "2024-09-26 10:09:31",
      "category": "CT/MRI影像",
      "title": "CT肝脏平扫加增强三维成像",
      "reportNo": "CT01***902",
      "dept": "乳腺外科门诊 / 放射科",
      "doctor": "尹医生",
      "hasAbnormal": true,
      "tag": "脂肪肝（当时的小疑点后来核磁已排除）",
      "images": [
        "img_47.jpg"
      ],
      "conclusion": "【大白话解读】提示脂肪肝；当时CT怀疑肝上有个6毫米小影子并建议做核磁，后来2025年5月做核磁共振已经彻底排除了，现在回头看就是虚惊一场。",
      "detail": "结合2023-03-28 MR片：肝实质密度不均匀减低（CT值29-40HU）；S4/8见结节状异常密度灶，动脉期无明显强化，静脉期及延迟期可见强化，大者约6mm。胆胰脾双肾腹膜后正常。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-09_秋季全身排查_5份报告/20240926_CT肝脏平扫加增强三维成像_img_47.jpg"
      ],
      "localImages": [
        "img_47.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-09_秋季全身排查_5份报告"
    },
    {
      "id": "R202409-04",
      "batch": "2024-09",
      "date": "2024-09-26 08:23:48",
      "category": "CT/MRI影像",
      "title": "CT头部平扫加增强三维成像",
      "reportNo": "CT01***902",
      "dept": "乳腺外科门诊 / 放射科",
      "doctor": "蔡医生",
      "hasAbnormal": true,
      "tag": "✓ 脑部无转移 / 有轻度脑血管硬化",
      "images": [
        "img_48.jpg"
      ],
      "conclusion": "【大白话解读】脑子里没有肿瘤转移！报告提示有中老年人常见的轻度“颅脑动脉硬化”（所以咱们现在把高胆固醇管住，对保护脑血管很有好处）；额骨小影子第二天做骨扫描也已排除转移。",
      "detail": "结合2023-03-28头部CT：桥脑见斑片状低密度影；增强扫描脑实质未见明显异常强化灶；额骨右侧见11×6mm低密度结节影；右侧椎动脉及颈内动脉颅内段见斑点状高密度影（动脉硬化）。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-09_秋季全身排查_5份报告/20240926_CT头部平扫加增强三维成像_img_48.jpg"
      ],
      "localImages": [
        "img_48.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-09_秋季全身排查_5份报告"
    },
    {
      "id": "R202409-05",
      "batch": "2024-09",
      "date": "2024-09-25 11:29:29",
      "category": "超声检查",
      "title": "乳腺彩超 + 腋窝彩超",
      "reportNo": "US20***682",
      "dept": "超声诊断科",
      "doctor": "熊医生",
      "hasAbnormal": false,
      "tag": "✓ 手术区和腋窝正常 / 右乳良性增生",
      "images": [
        "img_49.jpg",
        "img_50.jpg"
      ],
      "conclusion": "【大白话解读】左边术后胸壁和两边腋窝正常；右边乳房5毫米良性小增生（3类）。",
      "detail": "左侧胸壁无肿块及液暗区；右乳1点见约5×3mm低回声区，无明显血彩；双侧腋窝未见肿块结节。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-09_秋季全身排查_5份报告/20240925_乳腺彩超_腋窝彩超_p1_img_49.jpg",
        "02_原始检查报告归档/2024-09_秋季全身排查_5份报告/20240925_乳腺彩超_腋窝彩超_p2_img_50.jpg"
      ],
      "localImages": [
        "img_49.jpg",
        "img_50.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-09_秋季全身排查_5份报告"
    },
    {
      "id": "R202403-01",
      "batch": "2024-03",
      "date": "2024-03-18 09:25:14",
      "category": "CT/MRI影像",
      "title": "CT肺部平扫加三维成像",
      "reportNo": "CT01***518",
      "dept": "乳腺外科门诊 / 放射科",
      "doctor": "黄医生",
      "hasAbnormal": false,
      "tag": "✓ 肺小结节稳定 + 轻度脂肪肝",
      "images": [
        "img_51.jpg"
      ],
      "conclusion": "【大白话解读】对比2023年7月的肺CT，不到5毫米的小结节没有变化；顺带看到轻度脂肪肝。",
      "detail": "对比2023-07-27 CT肺部高分辨平扫加三维重建：左乳呈术后改变，双腋窝及纵隔无肿大淋巴结，双肺散在 <5mm 结节同前；肝实质密度稍低于同层脾脏，CT值约41HU。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240318_CT肺部平扫加三维成像_img_51.jpg"
      ],
      "localImages": [
        "img_51.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    },
    {
      "id": "R202403-02",
      "batch": "2024-03",
      "date": "2024-03-14 13:24:12",
      "category": "肿瘤标志物",
      "title": "糖类抗原 CA125 + CA15-3 + CA19-9",
      "reportNo": "1662***498",
      "dept": "乳腺外科门诊 / 核医学科化学发光室",
      "doctor": "刘医生",
      "hasAbnormal": false,
      "tag": "✓ 3项防癌指标全部正常",
      "images": [
        "img_58.jpg",
        "img_57.jpg"
      ],
      "conclusion": "【大白话解读】乳腺核心指标 CA15-3（7.90）、CA125（7.90）、CA19-9（5.98）全部稳稳正常。",
      "detail": "糖类抗原125: 7.90 (0.00～35.00) | 糖类抗原19-9: 5.98 (0.00～37.00) | 糖类抗原15-3: 7.90 (0.00～31.30)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_糖类抗原_CA125_CA15-3_CA19-9_p1_img_58.jpg",
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_糖类抗原_CA125_CA15-3_CA19-9_p2_img_57.jpg"
      ],
      "localImages": [
        "img_58.jpg",
        "img_57.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    },
    {
      "id": "R202403-03",
      "batch": "2024-03",
      "date": "2024-03-14 13:13:30",
      "category": "肿瘤标志物",
      "title": "雌二醇(E2) + 促卵泡刺激素(FSH) + 癌胚抗原(CEA)",
      "reportNo": "1662***518",
      "dept": "乳腺外科门诊 / 核医学科化学发光室",
      "doctor": "刘医生",
      "hasAbnormal": true,
      "tag": "✓ 防癌CEA正常 / 确认绝经低雌激素",
      "images": [
        "img_56.jpg"
      ],
      "conclusion": "【大白话解读】防癌指标 CEA 1.35 很正常；同时查出雌激素压得很低（<10↓），确认处于绝经后状态（符合换吃来曲唑/依西美坦的用药要求）。",
      "detail": "促卵泡成熟激素(FSH): 65.94 (绝经期26.72-133.41) | 雌二醇(E2): <10 ↓ (绝经期不在HRT: 10-28) | 癌胚抗原(CEA): 1.350 (0.000～10.900)",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_雌二醇(E2)_促卵泡刺激素(FSH)_癌胚抗原(CEA)_img_56.jpg"
      ],
      "localImages": [
        "img_56.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    },
    {
      "id": "R202403-04",
      "batch": "2024-03",
      "date": "2024-03-14 12:36:00",
      "category": "生化/肝肾血脂",
      "title": "肝酶 + 肾功能常规 + 电解质常规（13项）",
      "reportNo": "1662***388",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "陈医生",
      "hasAbnormal": false,
      "tag": "✓ 当时转氨酶和肝肾功能全正常",
      "images": [
        "img_59.jpg"
      ],
      "conclusion": "【大白话解读】2024年春天的肝功能完全正常（谷丙转氨酶只有 25.5、谷草 18.9），肾功能和电解质也100%正常。",
      "detail": "ALT 25.5 (7.0~40.0) | AST 18.9 (13.0~35.0) | AST/ALT 0.74 | 直接胆红素 1.8 | ALP 54.0 | 尿素 6.57 | 肌酐 54.7 | 尿酸 312.6 | LDH 188.8 | 钠 139.7 | 钾 4.20 | 氯 104.4 | 钙 2.51",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_肝酶_肾功能常规_电解质常规（13项）_img_59.jpg"
      ],
      "localImages": [
        "img_59.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    },
    {
      "id": "R202403-05",
      "batch": "2024-03",
      "date": "2024-03-14 12:09:21",
      "category": "超声检查",
      "title": "乳腺 + 双侧腋窝 + 甲状腺及颈部淋巴结彩超",
      "reportNo": "US20***961",
      "dept": "乳腺外科门诊 / 超声诊断科",
      "doctor": "彭医生",
      "hasAbnormal": false,
      "tag": "✓ 乳腺甲状腺腋窝全部平安",
      "images": [
        "img_52.jpg"
      ],
      "conclusion": "【大白话解读】左边术后胸壁、两边腋窝、脖子、甲状腺全正常；右边乳房5毫米良性小增生（3类）。",
      "detail": "左侧胸壁无肿块液暗区；右乳1点约5×3mm低回声区，无异常血彩；双腋窝、甲状腺及双侧颈部未见结节或肿大淋巴结。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_乳腺_双侧腋窝_甲状腺及颈部淋巴结彩超_img_52.jpg"
      ],
      "localImages": [
        "img_52.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    },
    {
      "id": "R202403-06",
      "batch": "2024-03",
      "date": "2024-03-14 12:06:13",
      "category": "超声检查",
      "title": "肝胆胰脾门脉彩超 + 子宫附件经腹彩超",
      "reportNo": "US20***952",
      "dept": "乳腺外科门诊 / 超声诊断科",
      "doctor": "彭医生",
      "hasAbnormal": true,
      "tag": "脂肪肝 + 肝良性表现小结节",
      "images": [
        "img_53.jpg",
        "img_54.jpg",
        "img_55.jpg"
      ],
      "conclusion": "【大白话解读】有脂肪肝；肝上22×16毫米边界清楚的小结节（之后连查三年都没变，考虑良性血管瘤）；胆胰脾和妇科子宫都正常。",
      "detail": "右肝斜径132mm，肝内多个低回声结节（边界清形态规则，较大22×16mm），实质光点细密远场衰减；门静脉10mm（Vmax 18cm/s）；胆囊60×24mm、胰腺、脾（29mm）正常；子宫43×36×22mm，内膜线状，无肿块。",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_肝胆胰脾门脉彩超_子宫附件经腹彩超_p1_img_53.jpg",
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_肝胆胰脾门脉彩超_子宫附件经腹彩超_p2_img_54.jpg",
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_肝胆胰脾门脉彩超_子宫附件经腹彩超_p3_img_55.jpg"
      ],
      "localImages": [
        "img_53.jpg",
        "img_54.jpg",
        "img_55.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    },
    {
      "id": "R202403-07",
      "batch": "2024-03",
      "date": "2024-03-14 11:46:02",
      "category": "血常规",
      "title": "血常规（五分群 24项）",
      "reportNo": "1662***896",
      "dept": "乳腺外科门诊 / 检验医学科",
      "doctor": "杨医生",
      "hasAbnormal": true,
      "tag": "✓ 气血抵抗力血小板全部正常",
      "images": [
        "img_60.jpg"
      ],
      "conclusion": "【大白话解读】白细胞（6.12）、血红蛋白（137）、血小板（276）全部正常健康。",
      "detail": "WBC 6.12 | HGB 137 | RBC 4.46 | PLT 276 | NEUT# 3.48 (56.9%) | LYMPH# 2.32 (37.9%) | HCT 41.6 | MCV 93.3 | MPV 9.4 | PCT 0.26 | 大血小板比例 19.8 | PDW 9.6↓",
      "localArchiveFiles": [
        "02_原始检查报告归档/2024-03_春季复查_7份报告/20240314_血常规（五分群_24项）_img_60.jpg"
      ],
      "localImages": [
        "img_60.jpg"
      ],
      "archiveFolderHint": "02_原始检查报告归档/2024-03_春季复查_7份报告"
    }
  ],
  "pendingQuestions": [
    {
      "id": "Q1",
      "title": "① 去【乳腺外科】问主任：他莫昔芬 + 1年来曲唑 + 近3年依西美坦，还要吃多久停药？",
      "why": "2021年8月手术至今已满 5 年 4 个月（最早吃他莫昔芬，接着吃1年来曲唑，现在吃依西美坦快3年了），今年防癌指标和骨扫描全都特别好！下次复诊把这个吃药顺序告诉主任，问清楚：“我是总时间满5年就能停药，还是要把来曲唑+依西美坦凑满5年（再吃1年左右）再停？”顺便问今年要不要拍个肺部CT和测个骨密度。"
    },
    {
      "id": "Q2",
      "title": "② 去【消化内科】查一下胃：吹口气查幽门螺杆菌 + 做个无痛胃镜",
      "why": "平时胃不舒服、吃完饭老打嗝嗳气、有时反酸烧心——防癌指标和血色素（140）已经证明不是坏毛病，主要就是胃消化慢、胃气带着胃酸往上反（另外注意：依西美坦记得在饭后半小时内吃，别空腹吃减少胃刺激）。因为还没吃过任何胃药，去消化科查清幽门螺杆菌、做个无痛胃镜，配点护胃助消化的药很快就能舒服！"
    },
    {
      "id": "Q3",
      "title": "③ 去【心内科或内分泌科】管好血脂：人并不胖但坏胆固醇超了4.9，问问配点降脂药",
      "why": "妈妈身高1米58、体重117斤属于标准身材，血压 117/85 也很正常！之所以“坏胆固醇”涨到 5.08↑、转氨酶 66.5↑，主要是吃依西美坦压低雌激素引起的代谢变化，单靠少吃很难完全降下来。建议让医生评估配一点温和不伤肝的降脂药保护血管（转氨酶66.5不影响吃降脂药），抽血时顺便测下空腹血糖。"
    },
    {
      "id": "Q4",
      "title": "④ 在家就能做的保养：不用挨饿减肥！每天快走消肝脂 + 饭后站半小时 + 多喝温水",
      "why": "妈妈体重并不超标，千万别节食挨饿！平时只要少吃油炸甜食、晚饭吃七八分饱后站着或慢走半小时（既防反酸打嗝，又能帮肝脏把脂肪消耗掉，体重顺其自然稳在 112～114 斤就很理想）；每天继续滴维D3、喝杯牛奶补钙；白天多喝温水冲走肾里3毫米泥沙小结晶。"
    }
  ],
  "meta": {
    "schemaVersion": 2,
    "dataVersion": "2026.12.30-plain-v4",
    "lastUpdated": "2026-12-30 19:56:00",
    "hospital": "中南大学湘雅二医院",
    "buildHash": "9df6307377",
    "syncedAt": "2026-12-30 12:45:07",
    "privacyMode": "PUBLIC_DESENSITIZED"
  }
};
