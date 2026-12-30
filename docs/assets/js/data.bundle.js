// 自动生成文件 — 请勿直接手改！请编辑 04_结构化数据源/medical_source.json 后运行 node scripts/sync_site.mjs
window.__HEALTH_COCKPIT_DATA__ = {
  "patient": {
    "name": "周女士",
    "gender": "女",
    "age": 53,
    "surgeryDate": "2021-08",
    "postOpDuration": "5年4个月（截至 2026-12-30）",
    "primaryDiagnosis": "左侧乳腺恶性肿瘤切除术后（2021年8月，激素受体阳性内分泌序贯治疗中）",
    "hospital": "中南大学湘雅二医院",
    "therapyBadge": "内分泌序贯治疗（现服：来曲唑）· 维D3滴剂",
    "currentMedicationSummary": "前期服另一种内分泌药 → 后换用来曲唑（AI）；日常仅服维生素D3滴剂（未服护肝药/胃药/止痛药）",
    "anthropometrics": {
      "heightCm": 155,
      "weightJin": 117,
      "weightKg": 58.5,
      "bmi": 24.35,
      "bmiCategory": "轻度超重（中国成人标准 ≥24.0，属内脏脂肪蓄积型）",
      "bloodPressure": "117/85 mmHg（2026-12-29 实测：收缩压117理想 / 舒张压85正常高值，无高血压）",
      "targetWeightJin": "109～111斤（温和减重 6～8 斤，BMI 回落至 ~22.8）",
      "summary": "155cm / 58.5kg (BMI 24.35) · 血压 117/85 mmHg"
    },
    "supplementedProfile": {
      "pathology": "HR+ 激素受体阳性（由序贯内分泌治疗锁定，原始病理单可门诊调阅）",
      "endocrine": "前期服另一种药 → 现服来曲唑（术后5年4个月）",
      "otherMeds": "仅服维生素D3滴剂（未服护肝药/胃药/钙片/止痛药）",
      "giNotes": "平时有嗳气胃不适，餐后明显加重，偶伴反酸烧心；身高155cm/体重117斤(BMI 24.35)；血压 117/85 mmHg(正常)"
    },
    "knownHistory": [
      "2021年8月行左侧乳腺癌手术（历次彩超/CT示左乳切除术后改变），术后行内分泌序贯治疗（前期服另一种内分泌药，后换用来曲唑）",
      "身高 155cm、体重 117斤（58.5kg，BMI 24.35 kg/m² 轻度超重），血压 117/85 mmHg（2026-12-29 实测正常，无高血压）；既往脂肪肝，换用来曲唑后近三次转氨酶及胆固醇持续升高（未服护肝药）",
      "2025-12 查出 25-羟维D 不足(50)伴继发 PTH 升高(96.70↑)后，规律补充维生素D3滴剂，2026-12 维D已达标至 79（未服钙片/双膦酸盐）"
    ],
    "currentSymptoms": [
      {
        "system": "消化道症状（平时即有 · 餐后明显加重）",
        "detail": "平时即有胃部不适、反复嗳气，餐后明显加重，有时伴有反酸和烧心灼烧感（目前未服胃药，亦未服碳酸钙/止痛药等伤胃药物）",
        "severity": "attention",
        "clinicalCorrelation": "已排除药源性刺激（仅服维D3滴剂，无碳酸钙产气或止痛药/双膦酸盐黏膜损伤）及恶性/胆源性警报（CEA 0.77、CA19-9 4.26、HGB 140g/L、胆胰正常）。『平时即有、餐后加重』典型指向功能性消化不良（餐后不适综合征：胃排空减慢滞留产气）重叠胃食管反流病（GERD，餐后胃扩张诱发酸反流，且 BMI 24.35 内脏脂肪升高腹压）。因尚未用过胃药，建议消化科完善 C13/C14 幽门螺杆菌检测 + 无痛胃镜，规范抑酸+促动力治疗改善空间极大。"
      },
      {
        "system": "来曲唑内分泌背景下的脂肪肝与高胆固醇血症",
        "detail": "本次总胆固醇（6.88↑）、LDL-C（5.08↑）、游离脂肪酸（1.10↑）显著偏高；未服护肝药状态下近三次 ALT（62.1→49.4→66.5↑）及 AST（39.2→32.1→43.2↑）增高",
        "severity": "warning",
        "clinicalCorrelation": "时间轴与药理高度吻合：前期服前序内分泌药（通常为他莫昔芬类，具降胆固醇作用）至 2024-03 时肝酶完全正常（ALT 25.5）；确认绝经（E2<10↓）换用芳香化酶抑制剂『来曲唑』后，深度雌激素阻断下调肝脏 LDL 受体并加速游离脂肪酸（1.10↑）涌入肝脏，叠加 BMI 24.35（117斤）内脏脂肪蓄积，驱动纯高胆固醇血症与代谢性脂肪性肝炎（AST/ALT=0.65，胆红素/白蛋白50.1极佳）。建议：①乳腺外科确认满5年4个月后来曲唑疗程计划；②温和减重6~8斤（降至109~111斤）；③心内/内分泌/肝病科启动他汀/依折麦布调脂与护肝评估。"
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
      "postOp": "手术基线",
      "title": "左侧乳腺癌根治/切除手术",
      "type": "surgery",
      "hasUploadedReports": false,
      "summary": "完成左侧乳腺癌手术治疗，术后启动内分泌序贯治疗（前期服另一种内分泌药，后换用来曲唑）。",
      "pendingInfo": "已确认：内分泌序贯换用来曲唑（属激素受体阳性 HR+ 乳腺癌）；下次复诊可请主治医生从院内病案系统调阅2021原始病理分期备查"
    },
    {
      "id": "2023-ref",
      "date": "2023-03 / 2023-07",
      "postOp": "术后 1.5~2 年",
      "title": "2023年度院内影像基线（由后续报告对比栏追溯）",
      "type": "reference",
      "hasUploadedReports": false,
      "summary": "2024年报告对比栏记录：2023-03-28 曾行肝脏MR及头部CT；2023-07-27 曾行肺部高分辨CT，均作为后续稳定对照基线（已确认手头无该年纸质/截图存留）。",
      "pendingInfo": ""
    },
    {
      "id": "2024-03",
      "date": "2024-03-14 ~ 03-18",
      "postOp": "术后 2年7个月",
      "title": "2024春季全面复查（7份报告）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 7,
      "tumorStatus": "安全稳定",
      "keyFindings": [
        "肿瘤标志物全正常：CA15-3 7.90、CEA 1.350、CA125 7.90、CA19-9 5.98",
        "肝酶完全正常（ALT 25.5, AST 18.9）；性激素示绝经状态且 E2 <10↓",
        "胸CT：双肺 <5mm 微小结节对比 2023-07 大致同前；轻度脂肪肝（CT值41HU）",
        "彩超：左乳术后无异常；右乳1点 5×3mm 低回声（BI-RADS 3类）；肝内多发低回声结节（大者 22×16mm）"
      ]
    },
    {
      "id": "2024-09",
      "date": "2024-09-25 ~ 09-27",
      "postOp": "术后 3年1个月",
      "title": "2024秋季全身影像深度排查（5份报告）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 5,
      "tumorStatus": "排除骨转移，肝S4/8待MR复核",
      "keyFindings": [
        "全身骨扫描（ECT）：全身诸骨未见骨转移征象（排除了头CT额骨右侧 11×6mm 低密度灶的骨转移嫌疑）",
        "肝脏增强CT：脂肪肝（CT值 29-40HU），肝 S4/8 见约 6mm 静脉/延迟期强化结节，建议 MR 增强",
        "头部增强CT：脑实质无异常强化；桥脑斑片低密度影（伪影/梗塞？）；颅脑动脉硬化",
        "肺部增强CT & 乳腺彩超：双肺 <5mm 结节同前；左乳胸壁及双腋窝无异常，右乳 BI-RADS 3类（5×3mm）"
      ]
    },
    {
      "id": "2025-05",
      "date": "2025-05-09 ~ 05-13",
      "postOp": "术后 3年9个月",
      "title": "2025春季复查 + 肝脏增强MR闭环（8份报告）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 8,
      "tumorStatus": "肝脏MR排除S4/8异常结节，转氨酶首次升高",
      "keyFindings": [
        "【关键定心丸】肝脏平扫+增强MR：原 2024-09 CT 所见肝 S4/8 异常强化结节现 MRI 未见显示，仅示脂肪肝！",
        "肿瘤标志物全正常：CA15-3 8.20、CEA 2.140、CA125 10.80、CA19-9 4.62",
        "【代谢拐点】ALT 首次升至 62.1↑，AST 升至 39.2↑；LDL-C 3.75↑，总胆固醇 5.06（临界上限）",
        "肺CT、乳腺/甲状腺彩超、子宫附件彩超均稳定无恶性征象（肝彩超低回声结节大者 25×19mm）"
      ]
    },
    {
      "id": "2025-12",
      "date": "2025-12-02 ~ 12-04",
      "postOp": "术后 4年4个月",
      "title": "2025冬季复查 + 内分泌骨代谢专项评估（11份报告）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 11,
      "tumorStatus": "肿瘤稳定，血脂加速上升，发现维D不足致PTH升高",
      "keyFindings": [
        "上腹部增强CT：脂肪肝较前减轻（CT值 48HU），原肝 S4/8 强化灶未见显示；肺部增强CT双肺微小结节稳定",
        "CEA 回落至 1.630；肝彩超低回声结节 22×16mm（无血流，考虑血管瘤？）；右乳 BI-RADS 3类（7×3mm）及囊肿 2类",
        "【血脂升级】总胆固醇升至 6.11↑，LDL-C 升至 4.72↑，非HDL-C 4.77↑；ALT 49.4↑（较5月略降），AST 32.1（恢复正常）",
        "【骨代谢门诊】25-羟维生素D 仅 50（临界缺乏），继发甲状旁腺素 PTH 96.70↑，骨钙素 11（低于绝经后下限13），血沉 8 正常"
      ]
    },
    {
      "id": "2026-12",
      "date": "2026-12-28 ~ 12-29",
      "postOp": "术后 5年4个月（跨过5年大关）",
      "title": "2026年末最新年度大复查（7份报告）",
      "type": "followup",
      "hasUploadedReports": true,
      "reportCount": 7,
      "tumorStatus": "跨越术后5年里程碑：C12全套10项全优 + 全身骨扫描无转移",
      "keyFindings": [
        "【肿瘤安全】C12 肿瘤标志物 10 项全正常且创新低（CA15-3 6.04，CEA 0.77，CA19-9 4.26，AFP 3.16）；18F-NaF 全身骨扫描仅 L4/L5 退变，无骨转移",
        "【显著改善】25-羟维生素D 从 50 大幅提升至 79（达充足水平，+58%）",
        "【核心待干预】总胆固醇升至 6.88↑、LDL-C 5.08↑、非HDL-C 5.48↑、载脂蛋白B 1.46↑、游离脂肪酸 1.10↑；ALT 66.5↑、AST 43.2↑ 均达三年最高",
        "【彩超新细节】脂肪肝，肝内低回声结节 24×22mm（血管瘤？）；右乳 BI-RADS 3类（6×3mm 考虑增生）；新检出甲状腺右叶囊性结节 3×2mm（TI-RADS 2类）、双肾泥沙样结石（3mm）、子宫小肌瘤（10×8mm）；血常规 PDW 17.6↑"
      ]
    }
  ],
  "metrics": {
    "CA153": {
      "id": "CA153",
      "category": "tumor",
      "name": "糖类抗原 15-3 (CA15-3)",
      "shortName": "CA15-3",
      "unit": "U/mL",
      "unitNote": "标准临床单位（小程序未单列）",
      "refMin": 0,
      "refMax": 35,
      "clinicalRole": "乳腺癌术后复发与远处转移监测最核心特异性指标",
      "priority": "critical",
      "status": "normal",
      "trendSummary": "连续3年稳居极低安全区间（仅为参考上限的 17%~26%），2026-12 进一步降至 6.04。",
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
      "name": "癌胚抗原 (CEA)",
      "shortName": "CEA",
      "unit": "ng/mL",
      "unitNote": "报告参考值内嵌单位 ng/mL",
      "refMin": 0,
      "refMax": 5,
      "clinicalRole": "乳腺癌肝/骨/肺转移及消化道肿瘤广谱核心监测指标",
      "priority": "critical",
      "status": "normal",
      "trendSummary": "4次监测全程远低于非吸烟上限 5.0，自 2025-05 的 2.14 连续两次下降至 0.77 历史最低位。",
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
      "name": "糖类抗原 125 (CA125)",
      "shortName": "CA125",
      "unit": "U/mL",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 35,
      "clinicalRole": "胸腹膜腔、妇科附件及全身肿瘤负荷协同监测指标",
      "priority": "high",
      "status": "normal",
      "trendSummary": "全程平稳处于 <11 的低值安全区，2026-12 回落至 6.93。",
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
      "name": "糖类抗原 19-9 (CA19-9)",
      "shortName": "CA19-9",
      "unit": "U/mL",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 35,
      "clinicalRole": "胰胆管、胃肠道及肝胆系统肿瘤排查关键指标（关联近期胃部不适）",
      "priority": "high",
      "status": "normal",
      "trendSummary": "连续3年稳步微降（5.98 → 4.62 → 4.26），为近期消化道症状排除恶性肿瘤提供有力生化支撑。",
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
      "name": "谷丙转氨酶 (ALT)",
      "shortName": "ALT",
      "unit": "U/L",
      "unitNote": "标准临床单位",
      "refMin": 7,
      "refMax": 40,
      "clinicalRole": "肝细胞膜损伤最敏感指标（直接反映脂肪性肝炎或药物性肝损活跃度）",
      "priority": "critical",
      "status": "high",
      "trendSummary": "2024-03 完全正常（25.5），2025年起连续3次超标（62.1↑ → 49.4↑ → 66.5↑），累计增幅 +160.8%。",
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
      "name": "谷草转氨酶 (AST)",
      "shortName": "AST",
      "unit": "U/L",
      "unitNote": "标准临床单位",
      "refMin": 13,
      "refMax": 35,
      "clinicalRole": "肝细胞线粒体及实质损伤指标（与 ALT 同步波动，AST/ALT < 1）",
      "priority": "critical",
      "status": "high",
      "trendSummary": "与 ALT 同频波动：18.9 → 39.2↑ → 32.1（短暂恢复）→ 43.2↑，较 2024 基线上升 +128.6%。",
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
      "name": "碱性磷酸酶 (ALP)",
      "shortName": "ALP",
      "unit": "U/L",
      "unitNote": "标准临床单位",
      "refMin": 50,
      "refMax": 135,
      "clinicalRole": "胆道排泄通畅度及骨转移/高骨转换双重监测指标",
      "priority": "medium",
      "status": "normal",
      "trendSummary": "4次均在 54~73 正常低位运行，既排除了胆汁淤积，也佐证无成骨性骨破坏。",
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
      "name": "总胆红素 (TBIL)",
      "shortName": "总胆红素",
      "unit": "μmol/L",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 21,
      "clinicalRole": "肝脏胆红素代谢与黄疸排查指标",
      "priority": "low",
      "status": "normal",
      "trendSummary": "全程稳定在 13.0~16.3 正常范围，胆红素排泄功能良好。",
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
      "name": "血清白蛋白 (ALB)",
      "shortName": "白蛋白",
      "unit": "g/L",
      "unitNote": "标准临床单位",
      "refMin": 40,
      "refMax": 55,
      "clinicalRole": "肝脏合成储备功能及全身营养状况核心指标",
      "priority": "low",
      "status": "normal",
      "trendSummary": "持续保持在 48.2~50.1 的充沛高水平，提示肝脏合成储备与营养极佳。",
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
      "name": "总胆固醇 (TC)",
      "shortName": "总胆固醇",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 2.9,
      "refMax": 5.2,
      "clinicalRole": "胆固醇总体负荷指标（与绝经/内分泌抑制及脂肪肝密切相关）",
      "priority": "critical",
      "status": "high",
      "trendSummary": "近19个月呈显著单边攀升：5.06 → 6.11↑ → 6.88↑（增幅 +36.0%），明显超出 5.20 上限。",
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
      "name": "低密度脂蛋白胆固醇 (LDL-C)",
      "shortName": "LDL-C",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 3.4,
      "clinicalRole": "致动脉粥样硬化最关键靶点（≥4.9 mmol/L 为高危调脂干预指征）",
      "priority": "critical",
      "status": "high",
      "trendSummary": "连续3次超标且加速上行：3.75↑ → 4.72↑ → 5.08↑（+35.5%），已越过 4.9 mmol/L 临床药物干预阈值！",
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
      "name": "非高密度脂蛋白胆固醇 (非HDL-C)",
      "shortName": "非HDL-C",
      "unit": "mmol/L",
      "unitNote": "总胆固醇 - HDL-C",
      "refMin": 0,
      "refMax": 4.2,
      "clinicalRole": "全部致动脉粥样硬化脂蛋白胆固醇总和",
      "priority": "high",
      "status": "high",
      "trendSummary": "从 3.88 升至 4.77↑ 再至 5.48↑（+41.2%），与 ApoB 1.46↑ 共同印证高胆固醇负荷。",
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
      "name": "甘油三酯 (TG)",
      "shortName": "甘油三酯",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 0,
      "refMax": 1.71,
      "clinicalRole": "甘油三酯与肝脏脂肪合成负荷指标",
      "priority": "medium",
      "status": "normal",
      "trendSummary": "维持在 1.17~1.51 正常偏上限区间（说明高脂血症类型为纯高胆固醇血症为主，同时 2026-12 游离脂肪酸 FFA 1.10↑）。",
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
      "name": "高密度脂蛋白胆固醇 (HDL-C)",
      "shortName": "HDL-C",
      "unit": "mmol/L",
      "unitNote": "标准临床单位",
      "refMin": 1.04,
      "refMax": 2.5,
      "clinicalRole": "保护性脂蛋白胆固醇",
      "priority": "low",
      "status": "normal",
      "trendSummary": "1.18 → 1.34 → 1.40，维持在 >1.04 良好水平。",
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
      "name": "25-羟基维生素D",
      "shortName": "25-羟维D",
      "unit": "nmol/L",
      "unitNote": "湘雅二院分层：缺乏<50；不足50-75；充足75-250",
      "refMin": 75,
      "refMax": 250,
      "clinicalRole": "乳腺癌术后骨健康、钙吸收及抑制继发性甲旁亢核心营养素",
      "priority": "high",
      "status": "improved",
      "trendSummary": "【重大向好改变】由 2025-12 的临界缺乏（50，当时伴 PTH 96.70↑）大幅提升 +58.0% 至 79，达标进入充足区！",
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
      "name": "血小板计数 (PLT)",
      "shortName": "血小板计数",
      "unit": "×10⁹/L",
      "unitNote": "标准临床单位",
      "refMin": 125,
      "refMax": 350,
      "clinicalRole": "凝血与脾肝门脉系统间接观察指标（属正常范围内变动较大项）",
      "priority": "high",
      "status": "watch",
      "trendSummary": "虽仍在正常区间（125~350），但三年呈单向下降（276 → 187 → 170，累计变动 -38.4%），伴随血小板体积代偿增大，值得年度追踪。",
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
      "name": "血小板体积分布宽度 (PDW)",
      "shortName": "PDW",
      "unit": "fL / %",
      "unitNote": "参考值 9.9～16.1",
      "refMin": 9.9,
      "refMax": 16.1,
      "clinicalRole": "血小板大小离散度指标（与大血小板比例 P-LCR 同步上升）",
      "priority": "medium",
      "status": "high",
      "trendSummary": "跨度显著（+83.3%）：从 2024-03 的 9.6↓ 升至 14.6，再至 2026-12 的 17.6↑（伴 P-LCR 19.8%→44.0%），单独轻度偏高在 PLT 170 正常时无急性风险。",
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
      "name": "白细胞计数 (WBC)",
      "shortName": "白细胞",
      "unit": "×10⁹/L",
      "unitNote": "标准临床单位",
      "refMin": 3.5,
      "refMax": 9.5,
      "clinicalRole": "全身免疫与感染炎症基线",
      "priority": "low",
      "status": "normal",
      "trendSummary": "连续3年稳定在 5.47~6.12 理想区间，免疫骨髓造血功能稳健。",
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
      "name": "血红蛋白 (HGB)",
      "shortName": "血红蛋白",
      "unit": "g/L",
      "unitNote": "标准临床单位",
      "refMin": 115,
      "refMax": 150,
      "clinicalRole": "贫血及消化道隐性失血排查指标",
      "priority": "medium",
      "status": "normal",
      "trendSummary": "137 → 140 → 140，极其充沛稳定，排除近期胃部不适伴随慢性失血性贫血。",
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
      "name": "血清肌酐 (Cr)",
      "shortName": "肌酐",
      "unit": "μmol/L",
      "unitNote": "标准临床单位",
      "refMin": 44,
      "refMax": 133,
      "clinicalRole": "肾小球滤过功能基线",
      "priority": "low",
      "status": "normal",
      "trendSummary": "54.7 → 55.0 → 58.0 → 65.0，全程处于女性正常低值区，肾功能良好。",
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
      "name": "载脂蛋白-B (ApoB)",
      "value": "1.46 ↑",
      "ref": "0.60～1.17",
      "status": "high",
      "category": "血脂扩展",
      "note": "致动脉粥样硬化颗粒数增多，与 LDL-C 5.08↑ 一致",
      "img": "img_10.jpg"
    },
    {
      "date": "2026-12-28",
      "name": "游离脂肪酸 (FFA)",
      "value": "1.10 ↑",
      "ref": "0.10～0.90",
      "status": "high",
      "category": "脂代谢/脂肪肝",
      "note": "提示脂肪分解入肝增多、胰岛素抵抗可能，推动脂肪肝转氨酶升高",
      "img": "img_10.jpg"
    },
    {
      "date": "2025-12-04",
      "name": "甲状旁腺素 (PTH 0分钟)",
      "value": "96.70 ↑",
      "ref": "18.40～80.10",
      "status": "watch",
      "category": "骨代谢",
      "note": "2025-12 维D不足(50)时的继发性升高；现维D已升至79，下次可复核PTH是否回落",
      "img": "img_12.jpg"
    },
    {
      "date": "2025-12-04",
      "name": "骨钙素 (N-MID)",
      "value": "11",
      "ref": "绝经后: 13～48",
      "status": "watch",
      "category": "骨代谢",
      "note": "略低于绝经后参考下限（PINP 46.34、β-CTX 270 均正常）",
      "img": "img_15.jpg"
    },
    {
      "date": "2024-03-14",
      "name": "雌二醇 (E2) / FSH",
      "value": "E2 <10 ↓ / FSH 65.94",
      "ref": "绝经期E2: 10～28",
      "status": "info",
      "category": "内分泌状态",
      "note": "深度雌激素抑制状态，符合绝经后及乳腺癌内分泌治疗特征",
      "img": "img_56.jpg"
    },
    {
      "date": "2026-12-29",
      "name": "AFP / CA242 / NSE / 铁蛋白",
      "value": "3.16 / 2.36 / 4.86 / 125.01",
      "ref": "≤20 / ≤20 / ≤13 / ≤219",
      "status": "normal",
      "category": "C12肿瘤全套",
      "note": "肝脏、消化道、神经内分泌等扩展肿瘤指标全部正常",
      "img": "img_07.jpg"
    }
  ],
  "organSurveillance": [
    {
      "organ": "左侧术区胸壁 & 双侧腋窝/颈部淋巴结",
      "icon": "shield",
      "riskLevel": "safe",
      "badge": "连续5次零异常",
      "metastasisConclusion": "无局部复发及区域淋巴结转移征象",
      "evolution": [
        {
          "date": "2024-03",
          "modality": "彩超 + 胸CT",
          "finding": "左乳术后改变，胸壁无肿块液暗区；双侧腋窝、颈部、纵隔未见肿大淋巴结"
        },
        {
          "date": "2024-09",
          "modality": "彩超 + 胸增强CT",
          "finding": "左乳术后改变，双侧腋窝未见肿大淋巴结同前"
        },
        {
          "date": "2025-05",
          "modality": "彩超 + 胸CT",
          "finding": "左侧胸壁、双侧腋窝及颈部未见肿块或肿大淋巴结"
        },
        {
          "date": "2025-12",
          "modality": "彩超 + 胸增强CT",
          "finding": "左乳术后改变，双腋窝、颈部及纵隔均无肿大淋巴结"
        },
        {
          "date": "2026-12",
          "modality": "乳腺/甲状腺彩超",
          "finding": "左乳切除术后，左侧胸壁无肿块及液暗区；双腋窝及颈部无肿大淋巴结"
        }
      ]
    },
    {
      "organ": "右侧乳腺（对侧健康监测）",
      "icon": "breast",
      "riskLevel": "benign",
      "badge": "BI-RADS 3类稳定",
      "metastasisConclusion": "良性增生结节/小囊肿，近3年尺寸维持 5~7mm 无升级",
      "evolution": [
        {
          "date": "2024-03",
          "modality": "彩超",
          "finding": "右乳1点低回声区约 5×3mm，无异常血彩 → BI-RADS 3类"
        },
        {
          "date": "2024-09",
          "modality": "彩超",
          "finding": "右乳1点低回声区约 5×3mm，无明显血彩 → BI-RADS 3类"
        },
        {
          "date": "2025-05",
          "modality": "彩超",
          "finding": "右乳1点低回声区约 6×2mm，无明显血彩 → BI-RADS 3类"
        },
        {
          "date": "2025-12",
          "modality": "彩超",
          "finding": "右乳多发低回声（较大1点 7×3mm，BI-RADS 3类）+ 多发囊肿（12点 4×2mm，BI-RADS 2类）"
        },
        {
          "date": "2026-12",
          "modality": "彩超",
          "finding": "右乳多发低回声结节（较大11点 6×3mm，边界清规则无血彩）→ BI-RADS 3类（考虑增生可能性大）"
        }
      ]
    },
    {
      "organ": "肝脏 & 胆胰脾门脉系统",
      "icon": "liver",
      "riskLevel": "attention",
      "badge": "MR排除恶性，脂肪肝+血管瘤可能",
      "metastasisConclusion": "2025-05 增强MR已排除肝S4/8可疑强化灶；需重点管理脂肪肝与转氨酶升高",
      "evolution": [
        {
          "date": "2024-03",
          "modality": "彩超 + 胸CT下界",
          "finding": "轻度脂肪肝（CT值41HU）；彩超示右肝斜径132mm，肝内多发低回声结节（大者 22×16mm）；胆胰脾正常"
        },
        {
          "date": "2024-09",
          "modality": "肝脏增强CT",
          "finding": "脂肪肝（CT值29-40HU）；肝S4/8见约6mm静脉/延迟期强化灶（建议MR增强）"
        },
        {
          "date": "2025-05",
          "modality": "肝脏增强MR + 彩超",
          "finding": "【MR金标准闭环】原CT示肝S4/8异常强化结节现MRI未见显示，仅示脂肪肝！彩超低回声结节大者 25×19mm"
        },
        {
          "date": "2025-12",
          "modality": "上腹增强CT + 彩超",
          "finding": "增强CT示脂肪肝较前减轻（48HU），原S4/8强化灶未见显示；彩超低回声结节 22×16mm（无血流，血管瘤？）"
        },
        {
          "date": "2026-12",
          "modality": "肝胆胰脾门脉彩超",
          "finding": "脂肪肝（右肝斜径128mm）；肝内多发低回声结节（大者 24×22mm，边界清规则，肝血管瘤？）；胆囊、胰腺、脾、门脉(流速20cm/s)均正常"
        }
      ]
    },
    {
      "organ": "双肺及纵隔",
      "icon": "lung",
      "riskLevel": "safe",
      "badge": "<5mm微小结节稳定2.5年+",
      "metastasisConclusion": "双肺散在<5mm微小结节自2023-07至2025-12连续5次CT无变化，转移瘤证据不足",
      "evolution": [
        {
          "date": "2023-07 (引用)",
          "modality": "高分辨胸CT",
          "finding": "基线对照点"
        },
        {
          "date": "2024-03",
          "modality": "肺平扫+三维CT",
          "finding": "双肺散在 <5mm 结节大致同前（对比2023-07），无胸水及纵隔肿大淋巴结"
        },
        {
          "date": "2024-09",
          "modality": "肺平扫+增强CT",
          "finding": "双肺散在 <5mm 结节大致同前"
        },
        {
          "date": "2025-05",
          "modality": "肺平扫+三维CT",
          "finding": "双肺散在 <5mm 结节大致同前，肿瘤证据不足"
        },
        {
          "date": "2025-12",
          "modality": "肺平扫+增强+薄层CT",
          "finding": "双肺散在 <5mm 结节大致同前，转移瘤证据不足（注：2026-12暂未见胸CT单据）"
        }
      ]
    },
    {
      "organ": "全身骨骼系统",
      "icon": "bone",
      "riskLevel": "safe",
      "badge": "两次全身骨扫描均无骨转移",
      "metastasisConclusion": "2024-09 与 2026-12 两次核医学骨扫描均排除骨转移；L4/L5 为腰椎退变",
      "evolution": [
        {
          "date": "2024-09-26",
          "modality": "头部CT骨窗",
          "finding": "额骨右侧见 11×6mm 低密度结节影，建议结合骨扫描"
        },
        {
          "date": "2024-09-27",
          "modality": "全身骨扫描 (Tc-99m)",
          "finding": "全身诸骨未见局限性放射性异常浓聚或稀疏缺损区，未见肿瘤骨转移征象"
        },
        {
          "date": "2026-12-29",
          "modality": "全身骨扫描 (18F-NaF)",
          "finding": "高灵敏度氟化钠骨显像：腰椎 L4、L5 代谢活跃（考虑退变），其余诸骨未见异常，无骨转移"
        }
      ]
    },
    {
      "organ": "颅脑 / 甲状腺 / 双肾 / 子宫附件",
      "icon": "other",
      "riskLevel": "benign",
      "badge": "良性/退行性小体征",
      "metastasisConclusion": "脑增强CT无脑转移强化灶；2026-12新检出肾泥沙样结石、子宫小肌瘤及甲状腺小囊肿",
      "evolution": [
        {
          "date": "2024-09 (颅脑)",
          "modality": "头部平扫+增强CT",
          "finding": "脑实质未见异常强化灶（无脑转移）；桥脑斑片状低密度影（伪影？梗塞？建议MR）；颅脑动脉硬化"
        },
        {
          "date": "2026-12 (甲状腺)",
          "modality": "甲状腺彩超",
          "finding": "2024~2025均无结节；2026-12右侧叶见 3×2mm 囊性结节（TI-RADS 2类，纯良性）"
        },
        {
          "date": "2026-12 (双肾)",
          "modality": "双肾输尿管彩超",
          "finding": "2024~2025 CT未见异常密度；2026-12双肾集合系统多个强光点（左3×2mm、右3×3mm，泥沙样结石，无积水）"
        },
        {
          "date": "2024~2026 (妇科)",
          "modality": "子宫附件经腹彩超",
          "finding": "绝经后子宫声像，2026-12内膜厚约2mm（安全），后壁见 10×8mm 低回声结节（考虑子宫小肌瘤）"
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
      "tag": "排除骨转移",
      "images": [
        "img_06.jpg"
      ],
      "conclusion": "腰椎L4、L5代谢活跃，考虑退变，建议定期复查。",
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
      "tag": "10项全正常",
      "images": [
        "img_07.jpg"
      ],
      "conclusion": "CA15-3 6.04、CEA 0.77、CA125 6.93、CA19-9 4.26、AFP 3.16 等10项全部处于正常低位。",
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
      "tag": "显著改善达标",
      "images": [
        "img_08.jpg"
      ],
      "conclusion": "25-羟基维生素D：79（已进入成人充足区间 75-250，较2025年12月的 50 提升 +58%）。",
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
      "tag": "脂肪肝/血管瘤?/肾结石/小肌瘤",
      "images": [
        "img_01.jpg",
        "img_02.jpg",
        "img_03.jpg",
        "img_04.jpg"
      ],
      "conclusion": "1.脂肪肝；2.肝内多发低回声结节，肝血管瘤？(较大 24×22mm)；3.双肾泥沙样结石(3mm)；4.绝经后子宫声像；5.子宫肌层低回声结节，考虑子宫小肌瘤(10×8mm)。",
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
      "tag": "右乳BI-RADS 3类 / 甲TI-RADS 2类",
      "images": [
        "img_05.jpg"
      ],
      "conclusion": "1.左乳切除术后（胸壁及双侧腋窝、颈部未见异常）；2.右乳多发低回声结节，BI-RADS 3类（较大11点 6×3mm，考虑增生可能性大）；3.甲状腺右侧叶囊性结节（3×2mm，TI-RADS 2类）。",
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
      "tag": "7项升高：TC/LDL/ApoB/FFA/ALT/AST",
      "images": [
        "img_10.jpg"
      ],
      "conclusion": "异常升高项：总胆固醇 6.88↑、LDL-C 5.08↑、非HDL-C 5.48↑、载脂蛋白-B 1.46↑、游离脂肪酸 1.10↑、谷丙转氨酶(ALT) 66.5↑、谷草转氨酶(AST) 43.2↑；其余胆红素、GGT(33)、ALP(73)、白蛋白(50.1)、肾功三项均正常。",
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
      "tag": "白细胞/血红蛋白正常，PDW 17.6↑",
      "images": [
        "img_11.jpg"
      ],
      "conclusion": "WBC 5.47、HGB 140、PLT 170 等主要血象全部正常；仅血小板体积分布宽度 PDW 17.6↑（参考 9.9~16.1）轻度偏高。",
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
      "tag": "骨钙素11(略低于绝经后下限)",
      "images": [
        "img_09.jpg",
        "img_14.jpg",
        "img_15.jpg",
        "img_16.jpg",
        "img_17.jpg"
      ],
      "conclusion": "骨钙素 11（绝经后参考 13-48，略偏低）；totalPINP 46.34（正常）；β-CTX 270（正常，未见高破骨骨吸收活跃）。",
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
      "tag": "PTH 96.70↑",
      "images": [
        "img_12.jpg"
      ],
      "conclusion": "甲状旁腺素0分钟：96.70 ↑（参考 18.40～80.10），结合同期 25-羟维D 50（不足）及血钙 2.38（正常），符合维D不足继发性轻度升高。",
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
      "tag": "50 (临界缺乏/不足)",
      "images": [
        "img_13.jpg"
      ],
      "conclusion": "25-羟基维生素D：50（恰处成人缺乏 <50 与不足 50-75 临界线）。",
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
      "tag": "血沉 8 正常",
      "images": [
        "img_18.jpg",
        "img_20.jpg"
      ],
      "conclusion": "血沉 (ESR)：8（参考 0～20），排除全身活动性炎症。",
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
      "tag": "原S4/8灶未见显示，脂肪肝减轻",
      "images": [
        "img_22.jpg",
        "img_21.jpg"
      ],
      "conclusion": "1.原肝S4/8结节样异常强化灶现未见显示/显示欠清；2.脂肪肝较前减轻（CT值约48HU）。胆胰脾双肾腹膜后未见异常。",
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
      "tag": "双肺微小结节稳定",
      "images": [
        "img_19.jpg"
      ],
      "conclusion": "1.左乳癌术后改变；2.双肺散在 <5mm 结节大致同前，转移瘤证据不足；3.肝脏脂肪浸润。",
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
      "tag": "CEA 1.630 正常",
      "images": [
        "img_28.jpg",
        "img_29.jpg"
      ],
      "conclusion": "癌胚抗原 CEA：1.630 ng/mL（非吸烟人群参考 0-5 ng/mL），正常。",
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
      "tag": "24项全部正常",
      "images": [
        "img_30.jpg"
      ],
      "conclusion": "血常规 24 项全部正常（WBC 5.53，HGB 140，PLT 187，PDW 14.6）。",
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
      "tag": "4项升高：TC 6.11↑ / LDL 4.72↑ / ALT 49.4↑",
      "images": [
        "img_31.jpg"
      ],
      "conclusion": "总胆固醇 6.11↑、LDL-C 4.72↑、非HDL-C 4.77↑、ALT 49.4↑；AST 32.1（回落正常），肾功及电解质（血钙2.38）全部正常。",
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
      "tag": "右乳BI-RADS 3类 / 甲状腺无结节",
      "images": [
        "img_23.jpg",
        "img_24.jpg",
        "img_25.jpg"
      ],
      "conclusion": "左乳切除术后未见异常；右乳多发低回声结节（较大1点 7×3mm，BI-RADS 3类）及多发囊肿（12点 4×2mm，BI-RADS 2类）；甲状腺及双腋窝、颈部无异常。",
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
      "tag": "肝低回声(血管瘤?) + 脂肪肝",
      "images": [
        "img_26.jpg",
        "img_27.jpg"
      ],
      "conclusion": "1.肝内多发低回声结节（较大 22×16mm，无血流信号，血管瘤？建议复查）；2.脂肪肝。",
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
      "tag": "【关键】MRI排除肝S4/8异常强化灶",
      "images": [
        "img_32.jpg",
        "img_33.jpg",
        "img_34.jpg"
      ],
      "conclusion": "1.原CT示肝S4/8结节样异常强化灶现MRI未见显示，请结合临床；2.脂肪肝。",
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
      "tag": "双肺<5mm结节稳定",
      "images": [
        "img_35.jpg"
      ],
      "conclusion": "1.左乳癌术后改变；2.双肺散在 <5mm 结节大致同前，肿瘤证据不足；3.肝脏脂肪浸润。",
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
      "tag": "绝经后正常子宫声像",
      "images": [
        "img_36.jpg"
      ],
      "conclusion": "绝经后子宫声像（未见肿块及异常血流）。",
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
      "tag": "三项全正常",
      "images": [
        "img_43.jpg"
      ],
      "conclusion": "CA15-3: 8.20、CA125: 10.80、CA19-9: 4.62，全部正常。",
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
      "tag": "CEA 2.140 正常",
      "images": [
        "img_42.jpg"
      ],
      "conclusion": "癌胚抗原 CEA：2.140 ng/mL（非吸烟参考 0-5 ng/mL），正常。",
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
      "tag": "脂肪肝 + 肝多发低回声",
      "images": [
        "img_41.jpg"
      ],
      "conclusion": "肝内多发低回声结节（较大 25×19mm，性质待定）；脂肪肝。",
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
      "tag": "右乳BI-RADS 3类 / 腋窝甲状腺正常",
      "images": [
        "img_37.jpg",
        "img_38.jpg",
        "img_39.jpg",
        "img_40.jpg"
      ],
      "conclusion": "左乳切除术后未见异常；右乳1点低回声区（6×2mm，BI-RADS 3类）；双腋窝、甲状腺及颈部淋巴结无异常。",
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
      "tag": "3项升高：ALT 62.1↑ / AST 39.2↑ / LDL 3.75↑",
      "images": [
        "img_44.jpg"
      ],
      "conclusion": "ALT 62.1↑、AST 39.2↑、LDL-C 3.75↑；总胆固醇 5.06（接近上限5.20）；胆红素、白蛋白(48.2)、肾功及电解质全正常。",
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
      "tag": "全身未见骨转移征象",
      "images": [
        "img_45.jpg"
      ],
      "conclusion": "全身骨显像未见明显肿瘤骨转移征象，建议定期复查。",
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
      "tag": "双肺<5mm结节稳定",
      "images": [
        "img_46.jpg"
      ],
      "conclusion": "左乳癌术后改变，双侧腋窝未见肿大淋巴结同前；双肺散在 <5mm 结节大致同前。",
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
      "tag": "脂肪肝 + 肝S4/8强化灶(后经MR排除)",
      "images": [
        "img_47.jpg"
      ],
      "conclusion": "1.肝S4/8结节样异常强化灶（大者约6mm），性质待定，建议MR增强（注：2025-05增强MR已证实未见显示）；2.脂肪肝（CT值29-40HU）。",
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
      "tag": "无脑转移强化 / 颅脑动脉硬化",
      "images": [
        "img_48.jpg"
      ],
      "conclusion": "增强扫描脑实质未见异常强化灶；1.桥脑低密度灶（伪影？梗塞？建议MR+DWI）；2.颅脑动脉硬化；3.额骨右侧低密度灶11×6mm（次日ECT骨扫描已排除骨转移）。",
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
      "tag": "右乳BI-RADS 3类 / 双腋窝正常",
      "images": [
        "img_49.jpg",
        "img_50.jpg"
      ],
      "conclusion": "左乳切除术后（胸壁及双腋窝无异常）；右乳1点低回声区（5×3mm，无血彩），BI-RADS 3类。",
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
      "tag": "双肺结节稳定 + 轻度脂肪肝",
      "images": [
        "img_51.jpg"
      ],
      "conclusion": "左乳癌术后改变，双侧腋窝未见肿大淋巴结；双肺散在 <5mm 结节大致同前（对比2023-07-27）；轻度脂肪肝（CT值41HU）。",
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
      "tag": "三项全正常",
      "images": [
        "img_58.jpg",
        "img_57.jpg"
      ],
      "conclusion": "CA15-3: 7.90、CA125: 7.90、CA19-9: 5.98，全部正常。",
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
      "tag": "CEA 1.35正常 / E2 <10↓ 深度抑制",
      "images": [
        "img_56.jpg"
      ],
      "conclusion": "CEA 1.350 正常；FSH 65.94（绝经水平），雌二醇 E2 <10 ↓（深度低雌激素水平）。",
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
      "tag": "ALT 25.5 / AST 18.9 全正常基线",
      "images": [
        "img_59.jpg"
      ],
      "conclusion": "肝酶（ALT 25.5、AST 18.9、ALP 54.0）、直接胆红素(1.8)、LDH(188.8)、肾功及电解质 13 项全部正常（注：本次未开具血脂四项）。",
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
      "tag": "右乳BI-RADS 3类 / 甲状腺正常",
      "images": [
        "img_52.jpg"
      ],
      "conclusion": "左乳切除术后未见异常；右乳1点低回声区（5×3mm，BI-RADS 3类）；双腋窝、甲状腺及双侧颈部均无异常。",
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
      "tag": "脂肪肝 + 肝低回声(22×16mm)",
      "images": [
        "img_53.jpg",
        "img_54.jpg",
        "img_55.jpg"
      ],
      "conclusion": "脂肪肝；肝内多发低回声结节（较大 22×16mm，性质待定）；子宫附件未见明显肿块。",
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
      "tag": "主血象正常，仅PDW 9.6↓",
      "images": [
        "img_60.jpg"
      ],
      "conclusion": "WBC 6.12、HGB 137、PLT 276 均正常；仅 PDW 9.6↓（参考 9.9~16.1）微偏低，无临床病理意义。",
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
      "title": "✅ 已确认内分泌序贯用药（前期另一种 → 现服来曲唑）｜待门诊核对停药/延长节点",
      "why": "由『先吃另一种药、后换来曲唑』结合 2024-03 查 E2<10↓/FSH 65.94，完美锁定为激素受体阳性（HR+）乳腺癌经典的『他莫昔芬类 → 绝经后序贯芳香化酶抑制剂（来曲唑）』方案，也彻底解释了 2025–2026 年胆固醇飙升（TC 6.88↑ / LDL-C 5.08↑）与脂肪肝转氨酶三连升的药理根源！下次复诊请乳腺外科医生调阅 2021.08 原始病理分期，明确满 5 年 4 个月后是按期停药还是延长来曲唑疗程。"
    },
    {
      "id": "Q2",
      "title": "✅ 已确认日常仅服维生素D3滴剂（无伤胃药/未服胃药）｜待补查 C13呼气试验 + 无痛胃镜",
      "why": "维D3滴剂使 25-羟维D 由 50 漂亮达标至 79，且排除了碳酸钙产气、双膦酸盐及止痛药伤胃因素。『平时即有、餐后加重』的嗳气与反酸烧心高度指向餐后胃动力不足（FD）重叠胃食管反流（GERD）。因尚未服过胃药，建议消化内科完善 C13/C14 幽门螺杆菌检测与无痛胃镜后规范抑酸促动力干预。"
    },
    {
      "id": "Q3",
      "title": "✅ 已确认体征：155cm / 117斤（BMI 24.35）· 血压 117/85 mmHg（正常）｜建议温和减重 6～8 斤并补测空腹血糖",
      "why": "昨日实测血压 117/85 mmHg（高压 117 理想、低压 85 处正常高值区间，无高血压，为颅脑血管提供了良好安全垫）；但因 LDL-C 5.08↑ 已独立触发 ≥4.9 mmol/L 高危调脂指征，配合温和减重 6～8 斤（至 109～111 斤）既能逆转脂肪肝降 ALT（当前未服护肝药真实基线 66.5↑），也能让低压进一步回落至 <80 mmHg。下次抽血建议顺带查一次空腹血糖/糖化血红蛋白。"
    },
    {
      "id": "Q4",
      "title": "📋 年度常规影像与骨代谢随访备忘（胸部平扫CT & 骨密度DXA）",
      "why": "已确认手头无额外未传单据。鉴于来曲唑会加速骨量流失（2025-12 曾有骨钙素偏低 11、PTH 96.70↑）且上次肺部CT为 2025-12-02（双肺 <5mm 微小结节稳定），建议下次复诊由乳腺外科评估是否例行复查年度胸部平扫CT、双能X线骨密度（DXA）及 PTH。"
    }
  ],
  "meta": {
    "schemaVersion": 2,
    "dataVersion": "2026.12.30-v2",
    "lastUpdated": "2026-12-30 12:48:00",
    "hospital": "中南大学湘雅二医院",
    "buildHash": "5dc58e48b1",
    "syncedAt": "2026-12-30 05:19:08",
    "privacyMode": "PUBLIC_DESENSITIZED"
  }
};
