const FIGURES = {
  "wang2027rdgagent": {
    "src": "./assets/figures/rdg.png",
    "number": 1,
    "page": 4,
    "caption": [
      "RDG-Agent architecture and PRPE loop",
      "RDG-Agent 总体架构与 PRPE 闭环"
    ],
    "width": 1750,
    "height": 1123,
    "model": false
  },
  "wang2026bdachat": {
    "src": "./assets/figures/bda.png",
    "number": 1,
    "page": 4,
    "caption": [
      "Three-stage building damage assessment with BDAChat",
      "BDAChat 建筑损伤评估的三阶段流程"
    ],
    "width": 2129,
    "height": 1744,
    "model": false
  },
  "wang2023demand": {
    "src": "./assets/figures/seismic.jpeg",
    "number": 1,
    "page": 3,
    "caption": [
      "Seismic demand modeling and fragility analysis",
      "地震需求建模与易损性分析框架"
    ],
    "width": 1835,
    "height": 760,
    "model": false
  },
  "wang2024integrity": {
    "src": "./assets/figures/integrity.png",
    "number": 1,
    "page": 3,
    "caption": [
      "Structural integrity assessment of containment vessels",
      "安全壳结构完整性评估流程"
    ],
    "width": 1940,
    "height": 1447,
    "model": false
  },
  "wang2026adhgr": {
    "src": "./assets/figures/adhgr.png",
    "number": 1,
    "page": 2,
    "caption": [
      "ADHGR research workflow",
      "ADHGR 研究流程"
    ],
    "width": 2000,
    "height": 1181,
    "model": false
  },
  "zhai2026cascading": {
    "src": "./assets/figures/cascading.png",
    "number": 2,
    "page": 4,
    "caption": [
      "Knowledge graph framework for cascading failure analysis",
      "级联失效分析的知识图谱框架"
    ],
    "width": 1750,
    "height": 1480,
    "model": false
  },
  "cui2026decision": {
    "src": "./assets/figures/res-agent.jpeg",
    "number": 1,
    "page": 2,
    "caption": [
      "Technical framework of LLM-based agents",
      "大语言模型智能体的技术框架"
    ],
    "width": 1417,
    "height": 1142,
    "model": false
  },
  "su2026crack": {
    "src": "./assets/figures/crack.jpeg",
    "number": 1,
    "page": 3,
    "caption": [
      "Crack fragility analysis using partial least squares regression",
      "基于偏最小二乘回归的裂缝易损性分析"
    ],
    "width": 1418,
    "height": 1024,
    "model": false
  },
  "cui2026agents": {
    "src": "./assets/figures/review.png",
    "number": 1,
    "page": 2,
    "caption": [
      "Large language models and AI agents for disaster resilience",
      "大语言模型与智能体在基础设施防灾中的应用综述"
    ],
    "width": 1800,
    "height": 1489,
    "model": false
  },
  "zhao2025frequency": {
    "src": "./assets/figures/frequency.jpeg",
    "number": 2,
    "page": 4,
    "caption": [
      "Numerical simulation of the nuclear power plant system",
      "核电厂系统数值模拟示意图"
    ],
    "width": 1596,
    "height": 682,
    "model": true
  },
  "zheng2025identification": {
    "src": "./assets/figures/identification.jpeg",
    "number": 1,
    "page": 3,
    "caption": [
      "Numerical model and response of the nuclear power plant",
      "核电厂数值模型与地震响应示意图"
    ],
    "width": 1876,
    "height": 987,
    "model": true
  },
  "hitreview": {
    "src": "./assets/figures/hit-review.png",
    "number": 1,
    "page": 3,
    "caption": [
      "Research framework for critical infrastructure resilience assessment",
      "关键基础设施韧性评估综述的研究框架"
    ],
    "width": 1070,
    "height": 233,
    "model": false
  },
  "cui2026rescity": {
    "src": "./assets/figures/rescity.jpeg",
    "number": 2,
    "caption": [
      "ResCity-LLM data generation, training and evaluation",
      "ResCity-LLM 数据生成、模型训练与评估流程"
    ],
    "width": 2500,
    "height": 1759,
    "original": "https://ars.els-cdn.com/content/image/1-s2.0-S2590123026045780-gr2_lrg.jpg",
    "model": false
  },
  "zheng2024pressure": {
    "src": "./assets/figures/pressure.jpeg",
    "number": 9,
    "caption": [
      "Probabilistic safety assessment workflow",
      "安全壳内压概率安全评估流程"
    ],
    "width": 3167,
    "height": 901,
    "original": "https://ars.els-cdn.com/content/image/1-s2.0-S0951832023005720-gr9_lrg.jpg",
    "model": false
  },
  "zheng2023reinforcement": {
    "src": "./assets/figures/reinforcement.jpeg",
    "number": 3,
    "caption": [
      "Finite element model of the containment and its components",
      "安全壳及各组成部分的有限元模型"
    ],
    "width": 2370,
    "height": 2803,
    "original": "https://ars.els-cdn.com/content/image/1-s2.0-S0308016123001217-gr3_lrg.jpg",
    "model": true
  },
  "zheng2023containment": {
    "src": "./assets/figures/containment.jpeg",
    "number": 2,
    "caption": [
      "Containment model and its components",
      "安全壳模型及其组成部分"
    ],
    "width": 2370,
    "height": 1778,
    "original": "https://ars.els-cdn.com/content/image/1-s2.0-S1738573323001079-gr2_lrg.jpg",
    "model": true
  },
  "tian2024bayesian": {
    "src": "./assets/figures/bayesian.png",
    "number": 2,
    "caption": [
      "Finite element mesh of the containment structure",
      "安全壳结构网格划分"
    ],
    "width": 2232,
    "height": 1008,
    "page": 4,
    "model": true
  },
  "su2023prestress": {
    "src": "./assets/figures/prestress.png",
    "number": 1,
    "caption": [
      "Geometric model of the containment structure",
      "安全壳几何模型简图"
    ],
    "width": 1884,
    "height": 1212,
    "page": 3,
    "model": true
  },
  "zheng2025prediction": {
    "src": "./assets/figures/prediction.svg",
    "number": 1,
    "caption": [
      "Machine learning workflow for post-earthquake performance prediction",
      "基于机器学习模型预测核电厂震后性能的流程"
    ],
    "width": 614,
    "height": 229,
    "vector": true,
    "model": false
  }
};
