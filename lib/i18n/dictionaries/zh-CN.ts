import type { Dictionary } from "../types";

const dictionary: Dictionary = {
  skipToContent: "跳至内容",
  adSlotLabel: "广告",
  evidenceBadges: {
    activelyMaintained: "积极维护",
    wellDocumented: "文档完善",
    permissiveLicense: "宽松许可证",
    foundationBacked: "基金会支持",
  },
  nav: {
    skills: "技能构建器",
    categories: "分类",
    contribute: "贡献",
    github: "GitHub",
    support: "赞助",
  },
  languageSwitcher: {
    label: "选择语言",
  },
  footer: {
    tagline: "项目数据由社区在 GitHub 上维护。",
    about: "关于",
    contribute: "贡献",
    compare: "对比",
    analyze: "分析仓库",
    github: "GitHub",
    support: "赞助 FindOpenSource",
    privacy: "隐私政策",
    terms: "服务条款",
    contact: "联系我们",
  },
  home: {
    metaTitle: "AI 智能体技能构建器 · 开源项目搜索",
    introTitleLine1: "让 AI 智能体更强，",
    introTitleLine2: "让开源选型更准。",
    introSubtitle: "FindOpenSource 把开源 Agent Skills 变成粘贴即可安装的提示词，并帮助你发现、对比和分析开源项目。",
    stats: {
      skills: "智能体技能",
      projects: "开源项目",
      categories: "分类",
      languages: "支持语言",
    },
    quickMenu: {
      heading: "主要功能",
      items: {
        skills: { title: "技能构建器", body: "一段提示词安装技能" },
        search: { title: "开源搜索", body: "按功能查找开源项目" },
        categories: { title: "分类", body: "浏览 22 个分类" },
        analyze: { title: "仓库分析", body: "查看仓库在用的开源项目" },
        compare: { title: "项目对比", body: "两个项目并排比较" },
        contribute: { title: "参与贡献", body: "推荐一个项目" },
      },
    },
    featureSkills: {
      eyebrow: "智能体技能构建器",
      title: "选好技能，粘贴一段提示词，剩下的交给智能体。",
      body: "从优质开源技能包中挑选所需技能，选择你使用的智能体，即可得到只安装所选技能的提示词或终端命令。",
      steps: [
        "挑选技能，或从推荐组合开始",
        "选择智能体：Claude Code、Codex、Cursor、Gemini CLI 等",
        "把提示词粘贴给智能体，它会自行完成安装",
      ],
      cta: "组建我的技能集",
      presetsLabel: "推荐组合",
      exampleLabel: "示例：{preset} → {agent}",
    },
    featureSearchEyebrow: "开源搜索",
    featureAnalyze: {
      eyebrow: "仓库分析",
      title: "看看你的仓库已经在用什么",
      body: "输入公开的 GitHub 仓库，即可找出它依赖的目录项目，以及适合其技术栈的项目。",
      cta: "分析仓库",
    },
    featureCompare: {
      eyebrow: "对比",
      title: "把两个项目放在一起比较",
      body: "在决定之前，对比许可证、维护情况、成熟度和质量评分。",
      cta: "对比项目",
    },
    heroTitleLine1: "找到适合你项目的",
    heroTitleLine2: "开源方案。",
    heroSubtitle: "按功能、技术和分类发现开源项目。",
    searchPlaceholder: "按功能、技术或分类搜索",
    popularSearchesLabel: "热门搜索",
    popularSearches: ["身份验证", "聊天", "数据库", "图片上传", "CMS", "AI"],
    browseCategories: "浏览分类",
    popularOpenSource: "热门开源项目",
  },
  search: {
    inputLabel: "搜索开源项目",
    submitLabel: "搜索",
    resultsCountOne: '找到 {count} 个与"{query}"相关的项目',
    resultsCountOther: '找到 {count} 个与"{query}"相关的项目',
    noResultsTitle: '未找到与"{query}"相关的项目。',
    noResultsSuggestion: "可以试试这些搜索词：",
    pageTitle: "搜索",
    pageDescription: "按功能、技术或分类搜索开源项目。",
    startHeading: "搜索开源项目",
    relatedSearchesLabel: "试试这些",
    relatedCategoryLabel: "相关分类",
  },
  categories: {
    ai: {
      name: "AI 与机器学习",
      description: "开源机器学习框架、大语言模型与 AI 基础设施。",
    },
    authentication: {
      name: "身份验证与安全",
      description: "开源身份验证、身份管理与安全工具。",
    },
    backend: {
      name: "后端",
      description: "用于构建应用的后端平台与 BaaS 工具。",
    },
    database: {
      name: "数据库",
      description: "关系型、文档型、向量和内存数据库。",
    },
    api: {
      name: "API",
      description: "用于构建、暴露和管理 API 的工具。",
    },
    cms: {
      name: "CMS",
      description: "无头 CMS 与传统内容管理系统。",
    },
    chat: {
      name: "聊天与消息",
      description: "团队聊天、消息与实时通信平台。",
    },
    "developer-tools": {
      name: "开发者工具",
      description: "帮助开发者构建、测试和发布软件的工具。",
    },
    ui: {
      name: "UI 与组件",
      description: "用于构建界面的组件库与设计系统。",
    },
    analytics: {
      name: "分析",
      description: "网站与产品分析平台。",
    },
    storage: {
      name: "存储",
      description: "对象存储、文件同步与自托管存储系统。",
    },
    automation: {
      name: "自动化",
      description: "工作流自动化与无代码/低代码集成工具。",
    },
    devops: {
      name: "DevOps",
      description: "基础设施、编排与部署工具。",
    },
    search: {
      name: "搜索",
      description: "全文检索与搜索引擎基础设施。",
    },
    monitoring: {
      name: "监控",
      description: "可观测性、指标、日志与错误追踪工具。",
    },
    ecommerce: {
      name: "电子商务",
      description: "开源电商与店面平台。",
    },
    payments: {
      name: "支付",
      description: "开源支付处理与账单基础设施。",
    },
    media: {
      name: "媒体",
      description: "媒体服务器、流媒体与文档/媒体处理工具。",
    },
    testing: {
      name: "测试",
      description: "测试框架与浏览器自动化工具。",
    },
    mobile: {
      name: "移动端",
      description: "用于构建跨平台移动应用的框架。",
    },
    productivity: {
      name: "效率与协作",
      description: "可自托管的笔记、文档、项目管理、CRM、记账等日常团队应用。",
    },
    "ai-agents": {
      name: "AI 智能体与智能体工具",
      description: "用于构建 AI 智能体、让智能体使用工具并完成实际工作的框架与基础设施。",
    },
  },
  categoriesPage: {
    title: "分类",
    description: "按功能或技术浏览开源项目。",
  },
  categoryDetail: {
    backLink: "全部分类",
    emptyMessage: "该分类下暂无项目。",
    addOneLink: "添加一个",
    filterAll: "全部",
    filterAiAgents: "AI 智能体",
    filterAgentTools: "智能体工具",
  },
  projectsPage: {
    title: "全部项目",
    descriptionOne: "由社区精选和维护的 {count} 个开源项目。",
    descriptionOther: "由社区精选和维护的 {count} 个开源项目。",
  },
  compare: {
    indexTitle: "对比项目",
    indexDescription: "选择两个开源项目，并排对比它们的许可证、分类、语言和目录评级。",
    firstProjectLabel: "第一个项目",
    secondProjectLabel: "第二个项目",
    projectPlaceholder: "按名称搜索…",
    selectPrompt: "选择两个要对比的项目。",
    evidenceLabel: "证据",
    startCompareLabel: "与其他项目对比",
    allCategoriesOption: "所有分类",
    categoryFilterLabel: "按分类筛选",
    changeSelectionLabel: "更改",
    noMatchesLabel: "没有匹配的项目。",
  },
  skills: {
    pageTitle: "智能体技能构建器",
    pageDescription: "选择开源 Agent Skills 和你的编程智能体，复制一段只安装所选技能的提示词（或终端命令）。",
    presetsHeading: "推荐组合",
    presets: {
      coding: {
        title: "规范化编码",
        description: "头脑风暴、制定计划、测试先行、系统化调试、完成前验证。",
        benefits: [
          "写代码前先对齐需求规格，减少返工",
          "先写测试、找根本原因，而不是靠猜测打补丁",
          "必须先展示验证结果才说“完成”，减少虚假的“已经好了”",
        ],
      },
      frontend: {
        title: "前端与 React",
        description: "有辨识度的 UI 设计、React 最佳实践和浏览器测试。",
        benefits: [
          "有明确视觉方向的 UI，而不是模板化的界面",
          "应用 Vercel 的 React/Next.js 性能规则和可扩展的组件模式",
          "按 Web Interface Guidelines 检查无障碍和 UX，并用 Playwright 测试真实应用",
        ],
      },
      lean: {
        title: "精简代码",
        description: "防止智能体过度设计：最简单可行的改动，小步推进。",
        benefits: [
          "用最小的改动完整解决问题，不做多余抽象",
          "以可验证的小步交付，而不是一次巨大的改动",
          "在不改变行为的前提下评审并简化代码",
        ],
      },
      ml: {
        title: "Hugging Face 机器学习",
        description: "Hub 操作、数据集、模型训练与显存估算。",
        benefits: [
          "用 hf CLI 管理 Hub 上的模型、数据集和 Space",
          "通过 Dataset Viewer API 浏览、搜索和筛选数据集",
          "用 TRL 做后训练（SFT、DPO、GRPO），并估算模型所需的 GPU 显存",
        ],
      },
      shortform: {
        title: "短视频与社交传播",
        description: "趋势调研、短视频脚本、广告钩子和没有 AI 腔的配文。",
        benefits: [
          "动手前先找出 Reddit、X、YouTube 和 TikTok 上当下的热门话题",
          "按平台生成短视频脚本、轮播图、推文串和发布日历",
          "TikTok 和 Meta 广告的钩子与角度，并推荐合适的视频方式：AI 数字人、生成式或 Remotion",
          "去掉配文和脚本里的 AI 腔，读起来像你自己写的",
        ],
      },
      growth: {
        title: "营销与 SEO 增长",
        description: "文案、SEO 与 AI 搜索、转化率和产品发布。",
        benefits: [
          "只包含有依据说法的页面文案和标题",
          "诊断 SEO 问题（索引、Core Web Vitals），以及如何被 ChatGPT 和 AI 概览引用",
          "找出页面不转化的原因和最先要改的地方",
          "Product Hunt、内测和候补名单的发布计划与清单",
        ],
      },
    },
    listLabel: "可用技能",
    searchLabel: "搜索技能",
    searchPlaceholder: "搜索技能（例如 debugging、react、pdf）",
    descriptionNote: "技能说明译自各技能的 SKILL.md。",
    noResults: "没有与搜索匹配的技能。",
    skillCount: "{count} 个技能",
    selectPack: "全选",
    clearPack: "全部取消",
    viewPack: "关于此技能包",
    viewSource: "在 GitHub 上查看 {name}",
    selectedCount: "已选 {count} 个",
    clearAll: "清空",
    shareLink: "复制链接",
    removeSkill: "移除 {name}",
    agentLabel: "智能体",
    otherAgents: "其他智能体",
    scopeLabel: "安装范围",
    scopeProject: "当前项目",
    scopeGlobal: "所有项目",
    promptTab: "智能体提示词",
    commandTab: "终端命令",
    promptHint: "粘贴到你的智能体中，它会自行安装这些技能。",
    commandHint: "在项目目录中运行（需要 Node.js 22.20+）。",
    emptySelection: "在左侧选择技能，或从推荐组合开始。",
    copy: "复制",
    copied: "已复制！",
    jumpToOutput: "获取 {count} 个技能的提示词",
    presetDetails: "查看详情",
    benefitsLabel: "有什么好处",
    includedLabel: "包含的技能",
    packGuide: {
      title: "{name} 指南：适合谁，从哪里开始",
      bestForHeading: "适合人群",
      startWithHeading: "从这些开始",
      openInBuilder: "在技能构建器中打开",
      beforeInstallHeading: "安装前须知",
      allSkillsHeading: "全部 {count} 个技能",
      projectLink: "项目概览、许可证和链接",
      guidesHeading: "技能包指南",
    },
    setups: {
      heading: "知名开发者的配置",
      intro: "这些人每天使用的 Claude Code 配置已经开源。每套配置都用官方命令整体安装。",
      installLabel: "安装到 Claude Code",
      installHint: "以 / 开头的行在 Claude Code 内运行，其余在终端运行。环境要求和其他智能体的安装方式请查看 README。",
      items: {
        ecc: {
          credential: "Anthropic x Forum Ventures 黑客松冠军（2025 年 9 月）",
          summary: "ECC (Everything Claude Code)：集智能体、技能、钩子、规则和记忆于一体的智能体框架。",
          strengths: [
            "一次安装 70 多个智能体和 300 多个技能，覆盖规划、评审、安全等",
            "把 计划 → 测试 → 实现 → 评审 → 验证 的流程融入每个任务",
            "AgentShield 扫描提示词、钩子、MCP 配置和密钥",
          ],
        },
        gstack: {
          credential: "Y Combinator 总裁兼 CEO",
          summary: "gstack：像一支虚拟工程团队一样工作的斜杠命令集。",
          strengths: [
            "用斜杠命令扮演 CEO、设计师、工程经理、QA、安全和发布角色",
            "/review 找出能通过 CI 却在生产环境出错的 bug",
            "/qa 打开真实浏览器复现并修复 bug",
          ],
        },
        mattpocock: {
          credential: "TypeScript 教育者，Total TypeScript 作者（前 Vercel）",
          summary: "Skills for Real Engineers：直接取自他本人 .agents 文件夹的小型可组合技能。",
          strengths: [
            "/grill-me 让智能体在动手前先提问，准确理解你的需求",
            "/grill-with-docs 建立项目术语表，减少啰嗦输出和 token 消耗",
            "/tdd 和 /diagnosing-bugs 强制红-绿-重构和分阶段调试",
          ],
        },
        superpowers: {
          credential: "Superpowers 作者，Prime Radiant",
          summary: "Superpowers：由可组合技能构成的完整开发方法论。",
          strengths: [
            "先问清你真正要做什么，再把规格拆成易读的小段展示",
            "围绕真正的红/绿 TDD、YAGNI 和 DRY 制定计划",
            "子智能体驱动开发可按计划自主工作数小时",
          ],
        },
        addy: {
          credential: "《Learning JavaScript Design Patterns》作者，曾在 Google 负责 Chrome 开发者体验",
          summary: "Agent Skills：覆盖从规格到发布全流程的生产级工程技能。",
          strengths: [
            "/spec、/plan、/build、/test、/review、/ship 等 10 个斜杠命令串起整个开发流程",
            "/build 先写计划，批准一次后按测试优先完成所有任务，每个任务单独提交",
            "/webperf 和 /a11y 进行 Web 性能和无障碍审查",
          ],
        },
        "compound-engineering": {
          credential: "Every 的 Compound Engineer，Compound Engineering 共同维护者",
          summary: "Compound Engineering：围绕 头脑风暴 → 计划 → 执行 → 沉淀 循环构建的 38 个技能插件。",
          strengths: [
            "/ce-brainstorm 和 /ce-plan 把需求逐步完善成可直接实现的计划",
            "/ce-work 执行计划，完成简化、审查和提交后再创建 PR",
            "/ce-compound 把经验写入 docs/solutions/，下一次 /ce-plan 会读取它们",
          ],
        },
        lifeos: {
          credential: "安全研究员，Fabric 作者",
          summary: "LifeOS：基于 Claude Code 的个人 AI 框架，把你的目标、上下文和记忆交给智能体。",
          strengths: [
            "持续记住过去的会话、决定和经验",
            "97 个公开技能，涵盖研究、安全、写作、绘画和视频",
            "安装程序合并而不是覆盖现有设置，也不会动你的 USER/ 文件夹",
          ],
        },
        tstack: {
          credential: "Ping.gg CEO，T3 Stack 作者",
          summary: "tstack：Theo 每天使用的智能体技能，整理后人人可用。",
          strengths: [
            "full-send 把改动一路推进到合并：验证、审查、提 PR、跟进、合并",
            "council 让三家不同厂商的模型审查，直到意见一致为止",
            "takeover 接手别人的 PR、分支或智能体会话并完成，同时保留原作者署名",
          ],
        },
      },
    },
  },
  analyze: {
    pageTitle: "分析 GitHub 仓库",
    pageDescription:
      "输入一个公开的 GitHub 仓库，查看它已经在使用本目录中的哪些开源项目，以及哪些项目适合它的技术栈。",
    inputLabel: "GitHub 仓库",
    inputPlaceholder: "github.com/owner/repo",
    submitLabel: "分析",
    loading: "分析中…",
    errorInvalid: "请输入 GitHub 仓库地址或 owner/repo 格式。",
    errorNotFound: "找不到该仓库。仅支持分析公开仓库。",
    errorRateLimited: "你所在网络的 GitHub 请求次数已达上限，请几分钟后再试。",
    errorGeneric: "无法分析该仓库，请重试。",
    stackHeading: "检测到的技术栈",
    languageLabel: "主要语言",
    frameworksLabel: "框架",
    dependenciesLabel: "{files} 中有 {count} 个依赖",
    noManifests:
      "未在仓库根目录找到受支持的依赖文件（package.json、requirements.txt、pyproject.toml、go.mod、Cargo.toml）。",
    usedHeading: "已在使用的本目录项目",
    usedEmpty: "未在该仓库的依赖中找到本目录收录的项目。",
    matchedVia: "通过 {package}",
    recommendHeading: "可能适合该项目的开源项目",
    recommendReason: "可作为 {ecosystem} 包安装 · 该仓库中未检测到{category}类项目",
    recommendEmpty: "暂无推荐——该仓库已覆盖我们检查的所有分类。",
    limitationNote:
      "仅读取仓库根目录的依赖文件，因此单体仓库（monorepo）可能只显示部分结果。推荐仅涵盖身份验证、测试、监控、分析和搜索分类。",
  },
  projectDetail: {
    overviewHeading: "概述",
    whyHeading: "为什么收录此项目",
    descriptionLabel: "简介",
    catalogRatingLabel: "目录评分",
    githubButton: "GitHub",
    websiteButton: "官网",
    documentationButton: "文档",
    categoriesLabel: "分类",
    keywordsLabel: "关键词",
    languagesLabel: "编程语言",
    licenseLabel: "许可证",
    relatedProjects: "相关项目",
    spottedError: "发现信息有误？",
    suggestEditLink: "在 GitHub 上提出修改建议",
    suggestEditSuffix: "。",
  },
  productionReadiness: {
    foundational: "基础项目",
    mature: "成熟",
    emerging: "新兴",
    experimental: "实验性",
  },
  governance: {
    foundation: "基金会治理",
    "vendor-backed": "厂商支持",
    community: "社区主导",
    unknown: "治理情况未评估",
  },
  about: {
    title: "关于 FindOpenSource",
    intro: "大多数开源目录都假设你已经知道要找的项目名称。FindOpenSource 从一个不同的问题出发：",
    questionQuote: "我可以用什么开源项目来实现这个功能？",
    paragraph2:
      "按照你想构建的功能搜索——身份验证、聊天功能、CMS、向量数据库——即可获得一份精选的开源项目列表，并附有足够的信息帮助你快速评估和比较。",
    howItWorksHeading: "工作原理",
    howItWorksBody:
      "FindOpenSource 是一个完全静态的开源目录。没有登录、没有数据库，也没有独立的后端服务——每个项目都是一个通过 GitHub Pull Request 审核并合并的简单 JSON 文件。这让项目保持简单、透明，也易于贡献。",
    contributingHeading: "参与贡献",
    contributingBody: "任何人都可以通过提交 Pull Request 来添加项目。",
    contributingLinkText: "查看贡献指南",
    contributingLinkSuffix: "开始吧。",
    supportHeading: "赞助 FindOpenSource",
    supportBody: "FindOpenSource 免费使用，并将持续保持免费。如果它帮你找到了合适的项目，你可以通过 ",
    supportCta: "GitHub Sponsors",
    supportBodySuffix: " 支持它的运营。",
  },
  contribute: {
    title: "贡献一个项目",
    intro:
      "FindOpenSource 由社区维护。任何人都可以通过 GitHub Pull Request 添加新的开源项目——除了编辑一个 JSON 文件之外，不需要其他编程经验。",
    steps: [
      {
        title: "Fork 仓库",
        description: "在 GitHub 上 Fork FindOpenSource 并克隆到本地。",
      },
      {
        title: "添加项目文件",
        description: "在 data/projects/ 目录下创建一个以项目 slug 命名的新 JSON 文件。",
      },
      {
        title: "填写信息",
        description: "填写项目名称、描述、GitHub 仓库地址、分类、关键词和许可证。",
      },
      {
        title: "验证",
        description: "在本地运行 npm run validate，确保文件通过所有检查。",
      },
      {
        title: "提交 Pull Request",
        description: "提交 Pull Request 后，GitHub Actions 会自动进行验证。",
      },
    ],
    readContributing: "阅读 CONTRIBUTING.md",
    suggestViaIssue: "通过 Issue 推荐项目",
    preferNotToEdit: "不想编辑代码？",
    issueLinkText: "创建一个 Issue",
    preferNotToEditSuffix: "，会有人帮你添加。",
  },
  notFound: {
    title: "页面未找到",
    description: "你要查找的页面不存在，或可能已被移动。",
    backHome: "返回首页",
  },
  support: {
    title: "赞助 FindOpenSource",
    metaDescription: "通过 GitHub Sponsors 赞助 FindOpenSource，帮助支持项目数据维护、搜索改进和多语言内容制作。",
    intro:
      "FindOpenSource 帮助开发者按照要解决的问题、而不仅仅是按名称来查找开源项目。它是一个免费的、由社区维护的目录，没有登录，也没有广告打扰。",
    whyHeading: "赞助能带来什么帮助",
    whyIntro: "你的赞助将用于支持 FindOpenSource 的日常运营，包括：",
    whyItems: [
      "保持项目数据的准确与更新",
      "向目录中添加新的开源项目",
      "改进跨语言的搜索 taxonomy",
      "扩充和完善多语言内容",
      "网站的日常维护",
      "性能与 SEO 优化",
    ],
    howHeading: "如何赞助",
    howBody:
      "FindOpenSource 本身不处理支付。赞助通过 GitHub 官方的赞助平台 GitHub Sponsors 完成——点击下方按钮即可前往 GitHub Sponsors 页面。",
    ctaLabel: "在 GitHub Sponsors 上赞助",
    ctaAriaLabel: "在 GitHub Sponsors 上赞助 FindOpenSource（在新标签页中打开）",
  },
  privacy: {
    title: "隐私政策",
    metaDescription: "了解 FindOpenSource 如何处理信息、Cookie、第三方服务和外部链接。",
    lastUpdated: "最后更新：2026 年 11 月 13 日",
    sections: [
      {
        heading: "简介",
        paragraphs: [
          "FindOpenSource（以下简称「FindOpenSource」或「我们」）是一个免费的、由社区维护的目录，帮助你按照要解决的问题来发现开源项目。本隐私政策说明了你在使用本网站时会涉及哪些信息，以及这些信息将如何被处理。",
          "FindOpenSource 本身就是一个开源项目，包括本政策在内的完整代码库都公开发布在 GitHub 上。",
        ],
      },
      {
        heading: "我们收集的信息",
        paragraphs: [
          "使用 FindOpenSource 不需要账户、登录或注册。我们也没有运行数据库或后端服务——整个网站由静态文件构建而成。",
          "我们不会在网站的任何地方要求你提交姓名、电子邮件地址或支付信息等个人信息。",
        ],
      },
      {
        heading: "我们如何使用信息",
        paragraphs: [
          "由于 FindOpenSource 不通过网站本身收集个人信息，因此不存在我们会使用、出售或共享的用户提交数据。",
        ],
      },
      {
        heading: "搜索查询与使用信息",
        paragraphs: [
          "在 FindOpenSource 中搜索时，搜索词会出现在页面网址中（例如 /search?q=database），并在你的浏览器中与网站的项目目录进行匹配。FindOpenSource 不会将你的搜索词存储在自己的任何数据库中。但由于搜索词是页面地址的一部分，Google Analytics 可能会将其与你访问的其他页面一起记录（见下文）。",
          "与几乎所有网站一样，底层托管基础设施可能会出于安全和运维目的自动记录基本的技术请求信息（例如 IP 地址、浏览器类型和请求时间戳）。这是标准的 Web 服务器行为，并非 FindOpenSource 的应用代码单独收集或处理的内容。",
        ],
      },
      {
        heading: "Cookie、广告与分析",
        paragraphs: [
          "FindOpenSource 本身不设置 Cookie，但使用了两项会在你的浏览器中设置 Cookie 及类似标识符的 Google 服务：用于了解访问人数和常用页面的 Google Analytics，以及用于展示广告的 Google AdSense。",
          "包括 Google 在内的第三方供应商会使用 Cookie，根据你以往访问本网站或其他网站的情况投放广告。Google 使用广告 Cookie，使其及其合作伙伴能够根据你访问本网站和/或互联网上其他网站的情况向你投放广告。Google 如何使用来自使用其服务的网站的信息，请参阅 https://policies.google.com/technologies/partner-sites。",
          "你可以在 Google 广告设置（https://adssettings.google.com）中停用个性化广告，或在 https://www.aboutads.info/choices 停用部分第三方供应商将 Cookie 用于个性化广告。你可以通过 https://tools.google.com/dlpage/gaoptout 的浏览器插件阻止 Google Analytics 收集你的数据，也可以在浏览器设置中屏蔽或删除 Cookie。",
        ],
      },
      {
        heading: "第三方服务",
        paragraphs: [
          "本网站链接到第三方服务，包括用于项目源代码、Issue 和 Pull Request 的 GitHub，以及（在配置的情况下）用于赞助链接的 GitHub Sponsors。这些服务有各自的隐私政策，你与它们的交互受这些政策约束，而非本政策。",
          "本网站托管在第三方托管平台提供的基础设施上，该平台在向你传送网站内容的过程中可能会处理标准的技术请求数据。",
        ],
      },
      {
        heading: "外部链接",
        paragraphs: [
          "项目页面链接到 GitHub 仓库、官方项目网站和文档等外部资源。这些资源由各自的开源项目或组织运营，而非由 FindOpenSource 运营。我们不对外部网站的内容或隐私实践负责，并建议你直接查阅这些网站自己的政策。",
        ],
      },
      {
        heading: "开源项目信息",
        paragraphs: [
          "FindOpenSource 上展示的项目名称、描述、仓库链接等信息，来源于各开源项目公开可获取的信息，并由社区通过 GitHub Pull Request 进行整理维护。这些信息是关于项目本身的，而不是关于作为访问者的你的。",
        ],
      },
      {
        heading: "数据保留",
        paragraphs: [
          "由于 FindOpenSource 不通过网站收集个人信息，因此没有自己的用户数据保留期限需要说明。通过 Google Analytics 和 AdSense Cookie 收集的数据按 Google 的政策保留，托管基础设施生成的技术日志按该服务商的做法保留，均不受 FindOpenSource 控制。",
        ],
      },
      {
        heading: "数据安全",
        paragraphs: [
          "FindOpenSource 是一个没有数据库、没有用户账户、也没有任何收集个人数据表单的静态网站，这样的设计本身就限制了访问者信息暴露的可能性。",
        ],
      },
      {
        heading: "你的隐私权利",
        paragraphs: [
          "根据你所在的地区，你可能根据适用的数据保护法律享有一定权利，例如了解你的哪些信息被收集，或要求删除这些信息。由于 FindOpenSource 不会主动通过网站本身收集个人信息，通常并不存在可供此类请求处理的个人数据。如果你有隐私方面的问题或疑虑，可以通过联系我们页面与我们取得联系。",
        ],
      },
      {
        heading: "国际用户",
        paragraphs: [
          "FindOpenSource 提供英语、简体中文、日语、韩语、西班牙语和德语版本，来自许多国家的用户都会访问本站。本政策旨在概述我们的一般做法，并不能替代针对你所在司法辖区的法律意见，FindOpenSource 也不声称已通过任何特定数据保护框架的认证。",
        ],
      },
      {
        heading: "儿童隐私",
        paragraphs: [
          "FindOpenSource 并非面向儿童，我们不会有意收集儿童的个人信息。如果你认为有儿童通过本网站提交了个人信息，请与我们联系，我们会妥善处理。",
        ],
      },
      {
        heading: "本隐私政策的变更",
        paragraphs: [
          "随着网站的发展，我们可能会更新本政策。本页顶部的「最后更新」日期反映了最近一次修订的时间。",
        ],
      },
      {
        heading: "联系我们",
        paragraphs: [
          "有关本隐私政策的问题，可以通过我们的联系我们页面发送给我们，该页面说明了如何通过 GitHub 与我们取得联系。",
        ],
      },
    ],
  },
  terms: {
    title: "服务条款",
    metaDescription: "使用 FindOpenSource 开源目录时适用的条款。",
    lastUpdated: "最后更新：2026 年 9 月 15 日",
    sections: [
      {
        heading: "条款的接受",
        paragraphs: ["使用 FindOpenSource 即表示你同意本服务条款。如果你不同意，请不要使用本网站。"],
      },
      {
        heading: "关于 FindOpenSource",
        paragraphs: [
          "FindOpenSource 是一个免费的、由社区维护的目录及搜索工具，帮助你按照功能或要解决的问题来发现开源项目。这是一个没有用户账户、没有登录、也没有后端数据库的静态网站。",
        ],
      },
      {
        heading: "目录与项目信息",
        paragraphs: [
          "FindOpenSource 上的项目条目——包括名称、描述、分类、关键词和链接——由社区整理维护，并通过 GitHub Pull Request 进行审核。尽管我们力求准确，但这些信息仍可能不完整、过时或存在错误。在依赖这些信息之前，请务必通过项目自身的仓库和官方文档进行核实。",
        ],
      },
      {
        heading: "外部网站与第三方内容",
        paragraphs: [
          "FindOpenSource 链接到外部网站，包括由各自维护者或组织独立运营的 GitHub 仓库、官方项目网站和文档。我们不控制、不认可，也不对任何外部网站的内容、可用性或做法负责。",
        ],
      },
      {
        heading: "开源许可证",
        paragraphs: [
          "FindOpenSource 不拥有目录中列出的开源项目，也不对其进行许可或授予任何权利。每个项目均由其各自的作者或组织按照该条目中所示的许可证进行拥有和许可。在使用任何列出的项目之前，请查阅其实际许可证和官方仓库，以确认适用的条款。",
        ],
      },
      {
        heading: "准确性与可用性",
        paragraphs: [
          "FindOpenSource 按「现状」和「现有」基础提供。我们不保证本网站或其中包含的任何项目信息将是完整、准确、不中断或无错误的。",
        ],
      },
      {
        heading: "用户贡献",
        paragraphs: [
          "任何人都可以按照贡献页面所述，在 GitHub 上提交 Pull Request 或 Issue，为项目目录提出新增或修正建议。贡献在合并之前会由维护者进行审核，我们不保证任何特定贡献一定会被采纳，也不保证会在特定时间内被采纳。",
        ],
      },
      {
        heading: "知识产权",
        paragraphs: [
          "FindOpenSource 的代码库和网站基于 MIT 许可证开源，可在 GitHub 上查阅。目录中提及的项目名称、标志、商标和软件归各自所有者所有，仅用于标识目的；某个项目被列入目录，并不意味着其所有者对本站的认可或与本站存在关联。",
        ],
      },
      {
        heading: "禁止行为",
        paragraphs: [
          "你同意不滥用 FindOpenSource，例如不得试图干扰网站运行、以降低其他用户服务质量的方式抓取网站内容，或将网站用于传播非法或有害内容。",
        ],
      },
      {
        heading: "免责声明",
        paragraphs: [
          "对于本网站及其链接的开源项目，FindOpenSource 不作任何明示或暗示的保证，包括适销性、特定用途适用性或不侵权的保证。",
        ],
      },
      {
        heading: "责任限制",
        paragraphs: [
          "在法律允许的最大范围内，FindOpenSource 及其贡献者对因你使用本网站、依赖本网站信息，以及本网站所链接的任何第三方项目或网站相关问题而产生的任何损害概不负责。",
        ],
      },
      {
        heading: "条款的变更",
        paragraphs: [
          "随着网站的发展，我们可能会更新本服务条款。本页顶部的「最后更新」日期反映了最近一次修订的时间。变更生效后你继续使用本网站，即表示你接受更新后的条款。",
        ],
      },
      {
        heading: "联系我们",
        paragraphs: ["有关本服务条款的问题，可以通过我们的联系我们页面发送给我们。"],
      },
    ],
  },
  contact: {
    title: "联系我们",
    metaDescription: "如何就项目信息更正、许可问题或一般反馈联系 FindOpenSource。",
    intro:
      "FindOpenSource 是一个由社区维护的项目，没有专门的支持团队，但我们非常希望听到你的声音。联系我们最好的方式是通过 GitHub。",
    reasonsHeading: "以下情况欢迎与我们联系",
    reasons: [
      "某个项目的信息已过时、不正确或缺失",
      "发现链接失效",
      "对某个已列出项目的许可证或所有权存在疑虑",
      "希望更新或删除某个项目条目",
      "对如何为目录做出贡献有疑问",
      "隐私相关问题",
      "对网站的一般反馈意见",
    ],
    howHeading: "如何联系我们",
    howBody: "联系 FindOpenSource 最快捷的方式是在 GitHub 上提交一个 Issue，这会直接送达维护本项目的人员。",
    ctaLabel: "在 GitHub 上提交 Issue",
  },
};

export default dictionary;
