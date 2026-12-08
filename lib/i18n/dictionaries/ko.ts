import type { Dictionary } from "../types";

const dictionary: Dictionary = {
  skipToContent: "본문으로 건너뛰기",
  adSlotLabel: "광고",
  evidenceBadges: {
    activelyMaintained: "활발히 유지보수됨",
    wellDocumented: "문서화가 잘 되어 있음",
    permissiveLicense: "관대한 라이선스",
    foundationBacked: "재단 지원",
  },
  nav: {
    skills: "스킬 빌더",
    categories: "카테고리",
    contribute: "기여하기",
    github: "GitHub",
    support: "후원",
  },
  languageSwitcher: {
    label: "언어 선택",
  },
  footer: {
    tagline: "프로젝트 데이터는 GitHub에서 커뮤니티가 관리합니다.",
    about: "소개",
    contribute: "기여하기",
    compare: "비교",
    analyze: "저장소 분석",
    github: "GitHub",
    support: "FindOpenSource 후원하기",
    privacy: "개인정보처리방침",
    terms: "이용약관",
    contact: "문의",
  },
  home: {
    metaTitle: "AI 에이전트 스킬 빌더 · 오픈소스 검색",
    introTitleLine1: "AI 에이전트는 더 강하게,",
    introTitleLine2: "오픈소스는 더 정확하게.",
    introSubtitle: "FindOpenSource는 오픈소스 Agent Skills를 붙여넣기만 하면 되는 설치 프롬프트로 만들어 주고, 오픈소스 프로젝트를 찾고 비교하고 분석하도록 돕습니다.",
    stats: {
      skills: "에이전트 스킬",
      projects: "오픈소스 프로젝트",
      categories: "카테고리",
      languages: "지원 언어",
    },
    quickMenu: {
      heading: "주요 기능",
      items: {
        skills: { title: "스킬 빌더", body: "프롬프트 하나로 스킬 설치" },
        search: { title: "오픈소스 검색", body: "기능으로 오픈소스 찾기" },
        categories: { title: "카테고리", body: "22개 분야 둘러보기" },
        analyze: { title: "저장소 분석", body: "내 저장소가 쓰는 오픈소스" },
        compare: { title: "프로젝트 비교", body: "두 프로젝트 나란히 보기" },
        contribute: { title: "기여하기", body: "프로젝트 추천하기" },
      },
    },
    featureSkills: {
      eyebrow: "에이전트 스킬 빌더",
      title: "스킬을 고르고, 프롬프트 하나만 붙여넣으세요.",
      body: "검증된 오픈소스 스킬 모음에서 필요한 스킬만 골라 사용하는 에이전트를 선택하면, 고른 스킬만 정확히 설치하는 프롬프트나 터미널 명령을 만들어 드립니다.",
      steps: [
        "스킬을 직접 고르거나 추천 조합으로 시작",
        "에이전트 선택: Claude Code, Codex, Cursor, Gemini CLI 등",
        "프롬프트를 에이전트에 붙여넣으면 에이전트가 직접 설치",
      ],
      cta: "스킬 조합 만들기",
      presetsLabel: "추천 조합",
      exampleLabel: "예시: {preset} → {agent}",
    },
    featureSearchEyebrow: "오픈소스 검색",
    featureAnalyze: {
      eyebrow: "저장소 분석",
      title: "내 저장소가 쓰는 오픈소스 확인",
      body: "공개 GitHub 저장소를 입력하면 이미 사용 중인 카탈로그 프로젝트와 스택에 어울리는 프로젝트를 알려드립니다.",
      cta: "저장소 분석하기",
    },
    featureCompare: {
      eyebrow: "비교",
      title: "두 프로젝트를 나란히 비교",
      body: "도입하기 전에 라이선스, 유지보수, 성숙도, 품질 점수를 한눈에 비교하세요.",
      cta: "프로젝트 비교하기",
    },
    heroTitleLine1: "프로젝트에 꼭 맞는",
    heroTitleLine2: "오픈소스를 찾아보세요.",
    heroSubtitle: "기능, 기술, 카테고리로 오픈소스 프로젝트를 검색하세요.",
    searchPlaceholder: "기능, 기술 또는 카테고리로 검색",
    popularSearchesLabel: "인기 검색어",
    popularSearches: ["인증", "채팅", "데이터베이스", "이미지 업로드", "CMS", "AI"],
    browseCategories: "카테고리 둘러보기",
    popularOpenSource: "인기 오픈소스",
  },
  search: {
    inputLabel: "오픈소스 프로젝트 검색",
    submitLabel: "검색",
    resultsCountOne: '"{query}" 검색 결과 {count}건',
    resultsCountOther: '"{query}" 검색 결과 {count}건',
    noResultsTitle: '"{query}"에 대한 검색 결과가 없습니다.',
    noResultsSuggestion: "대신 이런 검색어는 어떠세요?",
    pageTitle: "검색",
    pageDescription: "기능, 기술 또는 카테고리로 오픈소스 프로젝트를 검색하세요.",
    startHeading: "오픈소스 프로젝트 검색하기",
    relatedSearchesLabel: "이런 검색어도 찾아보세요",
    relatedCategoryLabel: "관련 카테고리",
  },
  categories: {
    ai: {
      name: "AI 및 머신러닝",
      description: "오픈소스 머신러닝 프레임워크, 대규모 언어 모델, AI 인프라입니다.",
    },
    authentication: {
      name: "인증 및 보안",
      description: "오픈소스 인증, 아이덴티티, 보안 도구입니다.",
    },
    backend: {
      name: "백엔드",
      description: "애플리케이션 구축을 위한 백엔드 플랫폼과 BaaS 도구입니다.",
    },
    database: {
      name: "데이터베이스",
      description: "관계형, 문서형, 벡터, 인메모리 데이터베이스입니다.",
    },
    api: {
      name: "API",
      description: "API를 구축, 노출, 관리하는 도구입니다.",
    },
    cms: {
      name: "CMS",
      description: "헤드리스 및 전통적인 콘텐츠 관리 시스템입니다.",
    },
    chat: {
      name: "채팅 및 메시징",
      description: "팀 채팅, 메시징, 실시간 커뮤니케이션 플랫폼입니다.",
    },
    "developer-tools": {
      name: "개발자 도구",
      description: "개발자가 소프트웨어를 빌드, 테스트, 배포하도록 돕는 도구입니다.",
    },
    ui: {
      name: "UI 및 컴포넌트",
      description: "인터페이스 구축을 위한 컴포넌트 라이브러리와 디자인 시스템입니다.",
    },
    analytics: {
      name: "분석",
      description: "웹 및 제품 분석 플랫폼입니다.",
    },
    storage: {
      name: "스토리지",
      description: "오브젝트 스토리지, 파일 동기화, 셀프 호스팅 스토리지 시스템입니다.",
    },
    automation: {
      name: "자동화",
      description: "워크플로 자동화 및 노코드·로우코드 통합 도구입니다.",
    },
    devops: {
      name: "DevOps",
      description: "인프라, 오케스트레이션, 배포 도구입니다.",
    },
    search: {
      name: "검색",
      description: "전문 검색 및 검색 엔진 인프라입니다.",
    },
    monitoring: {
      name: "모니터링",
      description: "옵저버빌리티, 메트릭, 로깅, 에러 트래킹 도구입니다.",
    },
    ecommerce: {
      name: "이커머스",
      description: "오픈소스 커머스 및 스토어프론트 플랫폼입니다.",
    },
    payments: {
      name: "결제",
      description: "오픈소스 결제 처리 및 빌링 인프라입니다.",
    },
    media: {
      name: "미디어",
      description: "미디어 서버, 스트리밍, 문서·미디어 처리 도구입니다.",
    },
    testing: {
      name: "테스팅",
      description: "테스팅 프레임워크와 브라우저 자동화 도구입니다.",
    },
    mobile: {
      name: "모바일",
      description: "크로스플랫폼 모바일 앱을 만들기 위한 프레임워크입니다.",
    },
    productivity: {
      name: "생산성 & 협업",
      description: "직접 호스팅할 수 있는 노트, 문서, 프로젝트 관리, CRM, 가계부 등 일상 업무용 앱입니다.",
    },
    "ai-agents": {
      name: "AI 에이전트 및 에이전트 도구",
      description: "AI 에이전트를 만들고, 도구를 사용하게 하고, 실제 작업을 수행하도록 돕는 프레임워크와 인프라입니다.",
    },
  },
  categoriesPage: {
    title: "카테고리",
    description: "기능이나 기술별로 분류된 오픈소스 프로젝트를 둘러보세요.",
  },
  categoryDetail: {
    backLink: "전체 카테고리",
    emptyMessage: "아직 이 카테고리에 프로젝트가 없습니다.",
    addOneLink: "프로젝트 추가하기",
    filterAll: "전체",
    filterAiAgents: "AI 에이전트",
    filterAgentTools: "에이전트 도구",
  },
  projectsPage: {
    title: "전체 프로젝트",
    descriptionOne: "커뮤니티가 큐레이션하고 관리하는 오픈소스 프로젝트 {count}개입니다.",
    descriptionOther: "커뮤니티가 큐레이션하고 관리하는 오픈소스 프로젝트 {count}개입니다.",
  },
  compare: {
    indexTitle: "프로젝트 비교",
    indexDescription: "오픈소스 프로젝트 두 개를 골라 라이선스, 카테고리, 언어, 카탈로그 지표를 나란히 비교해보세요.",
    firstProjectLabel: "첫 번째 프로젝트",
    secondProjectLabel: "두 번째 프로젝트",
    projectPlaceholder: "이름으로 검색…",
    selectPrompt: "비교할 프로젝트 두 개를 선택하세요.",
    evidenceLabel: "근거",
    startCompareLabel: "다른 프로젝트와 비교하기",
    allCategoriesOption: "전체 카테고리",
    categoryFilterLabel: "카테고리로 필터링",
    changeSelectionLabel: "변경",
    noMatchesLabel: "일치하는 프로젝트가 없습니다.",
  },
  skills: {
    pageTitle: "에이전트 스킬 빌더",
    pageDescription: "오픈소스 Agent Skills를 고르고 사용하는 코딩 에이전트를 선택하면, 선택한 스킬만 설치하는 프롬프트(또는 터미널 명령)를 복사할 수 있습니다.",
    presetsHeading: "추천 조합",
    presets: {
      coding: {
        title: "체계적인 코딩",
        description: "브레인스토밍, 계획, 테스트 우선, 체계적 디버깅, 완료 전 검증.",
        benefits: [
          "코드 전에 스펙부터 합의해서 다시 만드는 일이 줄어요",
          "추측으로 땜질하지 않고 테스트 우선·근본 원인 디버깅으로 고쳐요",
          "검증 결과를 보여준 뒤에만 '완료'라고 말해서 거짓 '잘 돼요'가 줄어요",
        ],
      },
      frontend: {
        title: "프런트엔드 & React",
        description: "개성 있는 UI 디자인, React 모범 사례, 브라우저 테스트.",
        benefits: [
          "템플릿 같은 화면이 아니라 의도가 분명한 디자인의 UI",
          "Vercel의 React/Next.js 성능 규칙과 확장 가능한 컴포넌트 패턴을 적용",
          "Web Interface Guidelines로 접근성·UX를 점검하고 Playwright로 실제 앱을 테스트",
        ],
      },
      lean: {
        title: "군더더기 없는 코드",
        description: "에이전트의 과잉 설계를 막고, 가장 단순한 변경을 작게 나눠 진행.",
        benefits: [
          "과한 추상화 없이 문제를 해결하는 가장 작은 변경",
          "거대한 변경 대신 검증 가능한 얇은 단위로 나눠서 구현",
          "동작은 그대로 두고 코드를 리뷰하고 단순하게 정리",
        ],
      },
      ml: {
        title: "Hugging Face 머신러닝",
        description: "Hub 작업, 데이터셋, 모델 학습과 GPU 메모리 추정.",
        benefits: [
          "hf CLI로 Hub의 모델·데이터셋·Space를 관리",
          "Dataset Viewer API로 데이터셋을 탐색·검색·필터링",
          "TRL로 후속 학습(SFT, DPO, GRPO)하고 모델에 필요한 GPU 메모리 추정하기",
        ],
      },
      shortform: {
        title: "숏폼·SNS 바이럴",
        description: "트렌드 조사, 숏폼 대본, 광고 훅, AI 티 안 나는 캡션.",
        benefits: [
          "만들기 전에 Reddit·X·YouTube·TikTok에서 지금 화제인 이야기를 찾아줘요",
          "플랫폼별 숏폼 영상 대본, 캐러셀, 스레드, 게시 캘린더",
          "TikTok·Meta 광고 훅과 앵글, AI 아바타·생성형·Remotion 중 맞는 영상 제작 방식 추천",
          "캡션과 대본에서 AI 티를 지워 내가 쓴 것처럼",
        ],
      },
      growth: {
        title: "마케팅·SEO 그로스",
        description: "카피라이팅, SEO·AI 검색, 전환율, 런칭.",
        benefits: [
          "근거를 댈 수 있는 주장만 담은 페이지 카피와 헤드라인",
          "색인·Core Web Vitals 같은 SEO 문제 진단과 ChatGPT·AI 개요에 인용되는 방법",
          "페이지 전환이 안 되는 이유와 먼저 바꿀 것",
          "Product Hunt·베타·대기자 명단 런칭 계획과 체크리스트",
        ],
      },
    },
    listLabel: "사용 가능한 스킬",
    searchLabel: "스킬 검색",
    searchPlaceholder: "스킬 검색 (예: debugging, react, pdf)",
    descriptionNote: "스킬 설명은 각 스킬의 SKILL.md를 번역한 것입니다.",
    noResults: "검색과 일치하는 스킬이 없습니다.",
    skillCount: "스킬 {count}개",
    selectPack: "모두 선택",
    clearPack: "모두 해제",
    viewPack: "스킬 모음 정보",
    viewSource: "GitHub에서 {name} 보기",
    selectedCount: "{count}개 선택됨",
    clearAll: "초기화",
    shareLink: "링크 복사",
    removeSkill: "{name} 빼기",
    agentLabel: "에이전트",
    otherAgents: "기타 에이전트",
    scopeLabel: "설치 범위",
    scopeProject: "현재 프로젝트",
    scopeGlobal: "모든 프로젝트",
    promptTab: "에이전트 프롬프트",
    commandTab: "터미널 명령",
    promptHint: "에이전트에 그대로 붙여넣으면 에이전트가 직접 스킬을 설치합니다.",
    commandHint: "프로젝트 폴더에서 실행하세요 (Node.js 22.20 이상).",
    emptySelection: "왼쪽에서 스킬을 고르거나 추천 조합으로 시작하세요.",
    copy: "복사",
    copied: "복사됨!",
    jumpToOutput: "스킬 {count}개 프롬프트 받기",
    presetDetails: "자세히 보기",
    benefitsLabel: "이런 점이 좋아요",
    includedLabel: "포함된 스킬",
    packGuide: {
      title: "{name} 가이드: 누구에게 맞고 무엇부터 쓸까",
      bestForHeading: "이런 분께 맞습니다",
      startWithHeading: "이것부터 시작하세요",
      openInBuilder: "스킬 빌더에서 열기",
      beforeInstallHeading: "설치 전에 알아 둘 점",
      allSkillsHeading: "전체 스킬 {count}개",
      projectLink: "프로젝트 개요, 라이선스, 링크",
      guidesHeading: "스킬 모음 가이드",
    },
    setups: {
      heading: "유명 개발자들의 세팅",
      intro: "이 사람들이 매일 쓰는 Claude Code 세팅이 오픈소스로 공개돼 있어요. 세팅마다 공식 명령어로 통째로 설치합니다.",
      installLabel: "Claude Code에 설치",
      installHint: "/로 시작하는 줄은 Claude Code 안에서, 나머지는 터미널에서 실행하세요. 요구 사항과 다른 에이전트용 설치는 README를 확인하세요.",
      items: {
        ecc: {
          credential: "Anthropic x Forum Ventures 해커톤 우승자 (2025년 9월)",
          summary: "ECC (Everything Claude Code): 에이전트·스킬·훅·규칙·메모리를 모두 갖춘 에이전트 하네스.",
          strengths: [
            "계획·리뷰·보안 등 70개 이상의 에이전트와 300개 이상의 스킬을 한 번에 설치",
            "계획 → 테스트 → 구현 → 리뷰 → 검증 흐름이 모든 작업에 기본 적용",
            "AgentShield가 프롬프트·훅·MCP 설정·시크릿을 보안 스캔",
          ],
        },
        gstack: {
          credential: "Y Combinator 대표 (President & CEO)",
          summary: "gstack: 가상의 엔지니어링 팀처럼 일하는 슬래시 명령어 모음.",
          strengths: [
            "CEO·디자이너·엔지니어링 매니저·QA·보안·릴리스 역할을 슬래시 명령어로",
            "/review가 CI는 통과하지만 프로덕션에서 깨지는 버그를 찾아줌",
            "/qa가 실제 브라우저를 열어 버그를 재현하고 고침",
          ],
        },
        mattpocock: {
          credential: "TypeScript 교육자, Total TypeScript 제작자 (전 Vercel)",
          summary: "Skills for Real Engineers: 본인의 .agents 폴더에서 바로 꺼낸 작고 조합 가능한 스킬.",
          strengths: [
            "/grill-me로 만들기 전에 에이전트가 먼저 질문해 원하는 걸 정확히 파악",
            "/grill-with-docs로 프로젝트 용어집을 만들어 장황한 답변과 토큰 낭비를 줄임",
            "/tdd와 /diagnosing-bugs로 레드-그린-리팩터와 단계별 디버깅을 강제",
          ],
        },
        superpowers: {
          credential: "Superpowers 제작자, Prime Radiant",
          summary: "Superpowers: 조합 가능한 스킬로 만든 완전한 개발 방법론.",
          strengths: [
            "무엇을 만들려는지 먼저 묻고 스펙을 읽기 쉬운 짧은 단위로 보여줌",
            "진짜 레드/그린 TDD, YAGNI, DRY 중심으로 구현 계획을 세움",
            "서브에이전트 주도 개발로 몇 시간씩 계획대로 자율 작업",
          ],
        },
        addy: {
          credential: "『Learning JavaScript Design Patterns』 저자, 전 Google Chrome 개발자 경험 리드",
          summary: "Agent Skills: 스펙부터 배포까지 개발 전 과정을 다루는 실무용 엔지니어링 스킬.",
          strengths: [
            "/spec, /plan, /build, /test, /review, /ship 등 10개 슬래시 명령어로 개발 전 과정을 진행",
            "/build가 계획을 세우고, 한 번 승인하면 모든 작업을 테스트 우선으로 만들고 작업마다 커밋",
            "/webperf와 /a11y로 웹 성능과 접근성을 점검",
          ],
        },
        "compound-engineering": {
          credential: "Every의 Compound Engineer, Compound Engineering 공동 관리자",
          summary: "Compound Engineering: 브레인스토밍 → 계획 → 작업 → 축적 루프로 짜인 38개 스킬 플러그인.",
          strengths: [
            "/ce-brainstorm과 /ce-plan으로 요구 사항을 바로 구현할 수 있는 계획으로 발전",
            "/ce-work가 계획을 실행한 뒤 단순화·리뷰·커밋까지 마치고 PR을 생성",
            "/ce-compound가 배운 점을 docs/solutions/에 남기고, 다음 /ce-plan이 이를 다시 참고",
          ],
        },
        lifeos: {
          credential: "보안 연구자, Fabric 제작자",
          summary: "LifeOS: 목표·맥락·기억을 에이전트에게 주는 Claude Code 기반 개인 AI 하네스.",
          strengths: [
            "지난 세션의 내용, 결정, 배운 점을 계속 기억",
            "리서치·보안부터 글쓰기·그림·영상까지 97개 공개 스킬",
            "설치 시 기존 설정을 덮어쓰지 않고 합치며, USER/ 폴더는 건드리지 않음",
          ],
        },
        tstack: {
          credential: "Ping.gg CEO, T3 Stack 제작자",
          summary: "tstack: Theo가 매일 쓰는 에이전트 스킬을 누구나 쓰기 좋게 정리한 모음.",
          strengths: [
            "full-send가 변경 사항을 검증·리뷰·PR 작성·관리·머지까지 끝까지 처리",
            "council이 서로 다른 회사의 모델 세 개에게 리뷰를 받고 의견이 일치할 때까지 반복",
            "takeover가 다른 사람의 PR·브랜치·에이전트 작업을 이어받아 마무리하고 기여자 표시는 유지",
          ],
        },
      },
    },
  },
  analyze: {
    pageTitle: "GitHub 저장소 분석",
    pageDescription:
      "공개 GitHub 저장소 주소를 입력하면, 이 카탈로그의 오픈소스 중 이미 사용 중인 것과 해당 스택에 어울리는 것을 알려드립니다.",
    inputLabel: "GitHub 저장소",
    inputPlaceholder: "github.com/owner/repo",
    submitLabel: "분석",
    loading: "분석 중…",
    errorInvalid: "GitHub 저장소 주소 또는 owner/repo 형식으로 입력하세요.",
    errorNotFound: "저장소를 찾을 수 없습니다. 공개 저장소만 분석할 수 있습니다.",
    errorRateLimited: "현재 네트워크의 GitHub 요청 한도에 도달했습니다. 몇 분 후 다시 시도하세요.",
    errorGeneric: "저장소를 분석하지 못했습니다. 다시 시도하세요.",
    stackHeading: "감지된 스택",
    languageLabel: "주 언어",
    frameworksLabel: "프레임워크",
    dependenciesLabel: "{files}에서 의존성 {count}개",
    noManifests:
      "저장소 루트에서 지원하는 의존성 파일(package.json, requirements.txt, pyproject.toml, go.mod, Cargo.toml)을 찾지 못했습니다.",
    usedHeading: "이미 사용 중인 카탈로그 오픈소스",
    usedEmpty: "이 저장소의 의존성에서 카탈로그에 있는 프로젝트를 찾지 못했습니다.",
    matchedVia: "{package} 사용",
    recommendHeading: "이 프로젝트에 어울릴 만한 오픈소스",
    recommendReason: "{ecosystem} 패키지로 설치 가능 · 이 저장소에서 {category} 프로젝트가 감지되지 않음",
    recommendEmpty: "추천할 항목이 없습니다. 확인 대상 카테고리를 이미 모두 사용하고 있습니다.",
    limitationNote:
      "저장소 루트의 의존성 파일만 읽으므로 모노레포는 일부만 표시될 수 있습니다. 추천은 인증, 테스트, 모니터링, 분석, 검색 카테고리만 다룹니다.",
  },
  projectDetail: {
    overviewHeading: "개요",
    whyHeading: "이 카탈로그에 오른 이유",
    descriptionLabel: "설명",
    catalogRatingLabel: "카탈로그 평점",
    githubButton: "GitHub",
    websiteButton: "웹사이트",
    documentationButton: "문서",
    categoriesLabel: "카테고리",
    keywordsLabel: "키워드",
    languagesLabel: "언어",
    licenseLabel: "라이선스",
    relatedProjects: "관련 프로젝트",
    spottedError: "잘못된 정보를 발견하셨나요? ",
    suggestEditLink: "GitHub에서 수정 제안하기",
    suggestEditSuffix: "",
  },
  productionReadiness: {
    foundational: "기반 프로젝트",
    mature: "성숙 단계",
    emerging: "신흥 단계",
    experimental: "실험적",
  },
  governance: {
    foundation: "재단 거버넌스",
    "vendor-backed": "벤더 지원",
    community: "커뮤니티 주도",
    unknown: "거버넌스 미평가",
  },
  about: {
    title: "FindOpenSource 소개",
    intro:
      "대부분의 오픈소스 디렉터리는 찾고자 하는 프로젝트의 이름을 이미 알고 있다고 가정합니다. FindOpenSource는 다른 질문에서 출발합니다:",
    questionQuote: "이 기능을 만드는 데 어떤 오픈소스를 쓸 수 있을까?",
    paragraph2:
      "이름이 아니라 만들고 싶은 것 — 인증, 채팅 기능, CMS, 벡터 데이터베이스 — 을 기준으로 검색하고, 이를 빠르게 비교하고 평가할 수 있는 정보와 함께 관련 오픈소스 프로젝트 목록을 확인하세요.",
    howItWorksHeading: "작동 방식",
    howItWorksBody:
      "FindOpenSource는 완전한 정적 오픈소스 디렉터리입니다. 로그인도, 데이터베이스도, 별도의 백엔드 서비스도 없습니다 — 모든 프로젝트는 GitHub Pull Request로 검토되고 병합되는 단순한 JSON 파일입니다. 덕분에 프로젝트는 단순하고 투명하며 기여하기 쉽습니다.",
    contributingHeading: "기여하기",
    contributingBody: "누구나 Pull Request를 통해 프로젝트를 추가할 수 있습니다. ",
    contributingLinkText: "기여 가이드 보기",
    contributingLinkSuffix: "에서 시작해보세요.",
    supportHeading: "FindOpenSource 후원",
    supportBody: "FindOpenSource는 앞으로도 계속 무료로 제공됩니다. 원하는 프로젝트를 찾는 데 도움이 되셨다면 ",
    supportCta: "GitHub Sponsors",
    supportBodySuffix: "에서 운영을 지원하실 수 있습니다.",
  },
  contribute: {
    title: "프로젝트 기여하기",
    intro:
      "FindOpenSource는 커뮤니티가 관리합니다. 누구나 GitHub Pull Request를 통해 새로운 오픈소스 프로젝트를 추가할 수 있으며, JSON 파일 편집 이상의 코딩 경험은 필요하지 않습니다.",
    steps: [
      {
        title: "저장소 포크하기",
        description: "GitHub에서 FindOpenSource를 포크하고 로컬에 클론하세요.",
      },
      {
        title: "프로젝트 파일 추가하기",
        description: "data/projects/ 아래에 프로젝트 slug 이름으로 된 JSON 파일을 새로 만드세요.",
      },
      {
        title: "정보 입력하기",
        description: "프로젝트 이름, 설명, GitHub 저장소, 카테고리, 키워드, 라이선스를 입력하세요.",
      },
      {
        title: "검증하기",
        description: "로컬에서 npm run validate를 실행해 파일이 모든 검사를 통과하는지 확인하세요.",
      },
      {
        title: "Pull Request 열기",
        description: "Pull Request를 제출하세요. GitHub Actions가 자동으로 검증합니다.",
      },
    ],
    readContributing: "CONTRIBUTING.md 읽기",
    suggestViaIssue: "Issue로 프로젝트 제안하기",
    preferNotToEdit: "코드 편집이 부담스러우신가요? 대신 ",
    issueLinkText: "Issue",
    preferNotToEditSuffix: "를 열어주시면 누군가 대신 추가해드릴게요.",
  },
  notFound: {
    title: "페이지를 찾을 수 없습니다",
    description: "찾으시는 페이지가 존재하지 않거나 이동되었을 수 있습니다.",
    backHome: "홈으로 돌아가기",
  },
  support: {
    title: "FindOpenSource 후원하기",
    metaDescription:
      "GitHub Sponsors를 통해 FindOpenSource를 후원하고, 프로젝트 큐레이션과 검색 개선, 다국어 콘텐츠 제작을 지속할 수 있도록 도와주세요.",
    intro:
      "FindOpenSource는 개발자가 프로젝트 이름이 아니라 해결하려는 문제를 기준으로 오픈소스 프로젝트를 찾을 수 있도록 돕습니다. 로그인도, 광고도 없는 무료 커뮤니티 큐레이션 디렉터리입니다.",
    whyHeading: "후원이 도움이 되는 이유",
    whyIntro: "후원금은 FindOpenSource를 운영하는 다음과 같은 활동에 사용됩니다:",
    whyItems: [
      "프로젝트 데이터를 정확하고 최신 상태로 유지",
      "새로운 오픈소스 프로젝트를 카탈로그에 추가",
      "여러 언어에 걸친 검색 taxonomy 개선",
      "다국어 콘텐츠 확장 및 다듬기",
      "사이트 일반 유지보수",
      "성능 및 SEO 개선",
    ],
    howHeading: "후원 방법",
    howBody:
      "FindOpenSource는 자체적으로 결제를 처리하지 않습니다. 후원은 GitHub의 공식 후원 플랫폼인 GitHub Sponsors를 통해 이루어지며, 아래 버튼을 누르면 GitHub Sponsors 페이지로 이동합니다.",
    ctaLabel: "GitHub Sponsors에서 후원하기",
    ctaAriaLabel: "GitHub Sponsors에서 FindOpenSource 후원하기 (새 탭에서 열림)",
  },
  privacy: {
    title: "개인정보처리방침",
    metaDescription: "FindOpenSource가 정보, 쿠키, 제3자 서비스, 외부 링크를 어떻게 다루는지 안내합니다.",
    lastUpdated: "최종 업데이트: 2026년 11월 13일",
    sections: [
      {
        heading: "소개",
        paragraphs: [
          "FindOpenSource(이하 'FindOpenSource', '저희')는 문제 해결 방식을 기준으로 오픈소스 프로젝트를 찾을 수 있도록 돕는 무료 커뮤니티 관리 디렉터리입니다. 이 개인정보처리방침은 이 웹사이트를 이용할 때 어떤 정보가 관련되는지, 그리고 그 정보가 어떻게 다뤄지는지 설명합니다.",
          "FindOpenSource는 그 자체로 오픈소스 프로젝트입니다. 이 방침을 포함한 전체 코드베이스는 GitHub에 공개되어 있습니다.",
        ],
      },
      {
        heading: "수집하는 정보",
        paragraphs: [
          "FindOpenSource는 사이트를 이용하는 데 계정, 로그인, 회원가입을 요구하지 않습니다. 별도의 데이터베이스나 백엔드 서비스도 운영하지 않으며, 사이트 전체가 정적 파일로 구성되어 있습니다.",
          "이름, 이메일 주소, 결제 정보와 같은 개인정보를 사이트 어디에서도 요청하지 않습니다.",
        ],
      },
      {
        heading: "정보 이용 방식",
        paragraphs: [
          "FindOpenSource는 사이트 자체를 통해 개인정보를 수집하지 않으므로, 저희가 이용하거나 판매하거나 공유할 사용자 제출 데이터가 존재하지 않습니다.",
        ],
      },
      {
        heading: "검색어 및 이용 정보",
        paragraphs: [
          "FindOpenSource에서 검색하면 검색어가 페이지 주소에 포함되고(예: /search?q=database), 브라우저에서 사이트의 프로젝트 목록과 대조됩니다. FindOpenSource는 검색어를 자체 데이터베이스에 저장하지 않습니다. 다만 검색어가 페이지 주소의 일부이기 때문에, 방문한 다른 페이지와 함께 Google 애널리틱스에 기록될 수 있습니다(아래 참고).",
          "거의 모든 웹사이트와 마찬가지로, 호스팅 인프라는 보안 및 운영 목적으로 IP 주소, 브라우저 종류, 요청 시각과 같은 기본적인 기술 정보를 자동으로 기록할 수 있습니다. 이는 일반적인 웹 서버의 동작 방식이며, FindOpenSource의 애플리케이션 코드가 별도로 수집하거나 처리하는 정보가 아닙니다.",
        ],
      },
      {
        heading: "쿠키, 광고 및 분석",
        paragraphs: [
          "FindOpenSource는 자체 쿠키를 설정하지 않습니다. 다만 브라우저에 쿠키 및 유사한 식별자를 저장하는 두 가지 Google 서비스를 사용합니다. 방문자 수와 많이 이용되는 페이지를 파악하기 위한 Google 애널리틱스, 그리고 광고를 게재하기 위한 Google 애드센스입니다.",
          "Google을 포함한 제3자 공급업체는 쿠키를 사용하여 사용자가 이 사이트나 다른 웹사이트를 이전에 방문한 기록을 바탕으로 광고를 게재합니다. Google은 광고 쿠키를 사용하여, 사용자가 이 사이트 및 인터넷의 다른 사이트를 방문한 기록을 바탕으로 Google과 파트너가 광고를 게재할 수 있도록 합니다. Google이 자사 서비스를 사용하는 사이트의 정보를 어떻게 사용하는지는 https://policies.google.com/technologies/partner-sites 에서 확인할 수 있습니다.",
          "Google 광고 설정(https://adssettings.google.com)에서 맞춤 광고를 해제하거나, https://www.aboutads.info/choices 에서 일부 제3자 공급업체의 맞춤 광고용 쿠키 사용을 해제할 수 있습니다. Google 애널리틱스의 데이터 수집은 https://tools.google.com/dlpage/gaoptout 의 브라우저 부가기능으로 차단할 수 있으며, 브라우저 설정에서 쿠키를 차단하거나 삭제할 수도 있습니다.",
        ],
      },
      {
        heading: "제3자 서비스",
        paragraphs: [
          "이 사이트는 프로젝트 소스 코드, 이슈, Pull Request를 위한 GitHub, 그리고 (설정된 경우) 후원 링크를 위한 GitHub Sponsors 등 제3자 서비스로 연결됩니다. 이들 서비스는 자체 개인정보처리방침을 가지고 있으며, 해당 서비스와의 상호작용은 이 방침이 아닌 각 서비스의 정책을 따릅니다.",
          "이 사이트는 제3자 호스팅 플랫폼의 인프라에서 호스팅되며, 해당 플랫폼은 사이트를 전달하는 과정에서 일반적인 기술적 요청 데이터를 처리할 수 있습니다.",
        ],
      },
      {
        heading: "외부 링크",
        paragraphs: [
          "프로젝트 페이지는 GitHub 저장소, 공식 프로젝트 웹사이트, 문서와 같은 외부 리소스로 연결됩니다. 이들은 FindOpenSource가 아니라 각 오픈소스 프로젝트나 조직이 운영합니다. 저희는 외부 사이트의 콘텐츠나 개인정보 처리 방식에 대해 책임지지 않으며, 해당 사이트의 정책을 직접 확인하시길 권장합니다.",
        ],
      },
      {
        heading: "오픈소스 프로젝트 정보",
        paragraphs: [
          "FindOpenSource에 표시되는 프로젝트 이름, 설명, 저장소 링크 등의 정보는 각 오픈소스 프로젝트에 대해 공개적으로 확인 가능한 정보를 바탕으로 하며, GitHub Pull Request를 통해 커뮤니티가 큐레이션합니다. 이 정보는 방문자인 사용자가 아니라 프로젝트 자체에 관한 것입니다.",
        ],
      },
      {
        heading: "데이터 보관",
        paragraphs: [
          "FindOpenSource는 사이트를 통해 개인정보를 직접 수집하지 않으므로 별도로 설명할 자체 사용자 데이터 보관 기간이 없습니다. Google 애널리틱스와 애드센스 쿠키를 통해 수집된 데이터는 Google의 정책에 따라, 호스팅 인프라에서 생성된 기술 로그는 해당 제공업체의 정책에 따라 보관되며, 둘 다 FindOpenSource가 관리하지 않습니다.",
        ],
      },
      {
        heading: "데이터 보안",
        paragraphs: [
          "FindOpenSource는 데이터베이스, 사용자 계정, 개인정보를 수집하는 양식이 전혀 없는 정적 사이트로, 이러한 구조 자체가 방문자 정보 노출 가능성을 제한합니다.",
        ],
      },
      {
        heading: "개인정보 관련 권리",
        paragraphs: [
          "거주 지역에 따라 관련 데이터 보호 법률에 의해 자신에 대해 수집된 정보를 알 권리나 삭제를 요청할 권리 등이 있을 수 있습니다. FindOpenSource는 사이트 자체를 통해 개인정보를 의도적으로 수집하지 않으므로, 일반적으로 이러한 요청에 해당하는 개인정보가 보관되어 있지 않습니다. 개인정보와 관련한 질문이나 우려 사항이 있으면 문의 페이지를 통해 연락해 주세요.",
        ],
      },
      {
        heading: "해외 이용자",
        paragraphs: [
          "FindOpenSource는 영어, 중국어 간체, 일본어, 한국어, 스페인어, 독일어로 제공되며 여러 국가의 이용자가 접속합니다. 이 방침은 저희의 일반적인 관행을 설명하기 위한 것이며, 특정 관할권에 대한 법률 자문을 대신하지 않습니다. FindOpenSource는 특정 데이터 보호 프레임워크에 대한 인증을 받았다고 주장하지 않습니다.",
        ],
      },
      {
        heading: "아동의 개인정보 보호",
        paragraphs: [
          "FindOpenSource는 아동을 대상으로 하지 않으며, 아동으로부터 의도적으로 개인정보를 수집하지 않습니다. 아동이 이 사이트를 통해 개인정보를 제공했다고 판단되는 경우, 저희에게 알려주시면 조치하겠습니다.",
        ],
      },
      {
        heading: "이 개인정보처리방침의 변경",
        paragraphs: [
          "사이트가 발전함에 따라 이 방침을 업데이트할 수 있습니다. 이 페이지 상단의 '최종 업데이트' 날짜는 가장 최근 개정 시점을 나타냅니다.",
        ],
      },
      {
        heading: "문의",
        paragraphs: [
          "이 개인정보처리방침에 대한 질문은 문의 페이지를 통해 보내주세요. GitHub를 통해 연락하는 방법을 안내하고 있습니다.",
        ],
      },
    ],
  },
  terms: {
    title: "이용약관",
    metaDescription: "FindOpenSource 오픈소스 디렉터리 이용 시 적용되는 약관입니다.",
    lastUpdated: "최종 업데이트: 2026년 9월 15일",
    sections: [
      {
        heading: "약관 동의",
        paragraphs: ["FindOpenSource를 이용함으로써 본 이용약관에 동의하는 것으로 간주됩니다. 동의하지 않으시면 사이트를 이용하지 말아 주세요."],
      },
      {
        heading: "FindOpenSource 소개",
        paragraphs: [
          "FindOpenSource는 기능이나 해결하려는 문제를 기준으로 오픈소스 프로젝트를 찾을 수 있게 해주는 무료 커뮤니티 관리 디렉터리이자 검색 도구입니다. 사용자 계정, 로그인, 백엔드 데이터베이스가 없는 정적 웹사이트입니다.",
        ],
      },
      {
        heading: "디렉터리 및 프로젝트 정보",
        paragraphs: [
          "이름, 설명, 카테고리, 키워드, 링크를 포함한 FindOpenSource의 프로젝트 항목은 커뮤니티가 큐레이션하고 GitHub Pull Request를 통해 검토됩니다. 정확성을 위해 노력하지만, 이 정보는 불완전하거나 오래되었거나 오류를 포함할 수 있습니다. 이용하시기 전에 항상 해당 프로젝트의 저장소와 공식 문서를 통해 정보를 확인해 주세요.",
        ],
      },
      {
        heading: "외부 웹사이트 및 제3자 콘텐츠",
        paragraphs: [
          "FindOpenSource는 GitHub 저장소, 공식 프로젝트 사이트, 문서 등 각 유지관리자나 조직이 독립적으로 운영하는 외부 웹사이트로 연결됩니다. 저희는 외부 사이트의 콘텐츠, 가용성, 정책을 통제하거나 보증하거나 책임지지 않습니다.",
        ],
      },
      {
        heading: "오픈소스 라이선스",
        paragraphs: [
          "FindOpenSource는 디렉터리에 등재된 오픈소스 프로젝트를 소유하거나, 라이선스를 부여하거나, 어떠한 권리도 부여하지 않습니다. 각 프로젝트는 해당 프로젝트 항목에 표시된 라이선스에 따라 각 저작자나 조직이 소유하고 라이선스를 부여합니다. 등재된 프로젝트를 이용하기 전에 실제 라이선스와 공식 저장소를 확인해 적용되는 조건을 확인해 주세요.",
        ],
      },
      {
        heading: "정확성 및 이용 가능성",
        paragraphs: [
          "FindOpenSource는 '있는 그대로' 및 '이용 가능한 상태로' 제공됩니다. 저희는 사이트나 사이트에 포함된 프로젝트 정보가 완전하거나, 정확하거나, 중단 없이, 오류 없이 제공될 것을 보증하지 않습니다.",
        ],
      },
      {
        heading: "사용자 기여",
        paragraphs: [
          "누구나 기여하기 페이지에 설명된 대로 GitHub에서 Pull Request나 이슈를 열어 프로젝트 카탈로그에 추가나 수정을 제안할 수 있습니다. 기여는 병합되기 전에 관리자가 검토하며, 특정 기여가 반드시 승인되거나 특정 기간 내에 승인된다는 보장은 하지 않습니다.",
        ],
      },
      {
        heading: "지식재산권",
        paragraphs: [
          "FindOpenSource의 코드베이스와 웹사이트는 MIT 라이선스에 따라 오픈소스로 공개되어 있으며 GitHub에서 확인할 수 있습니다. 디렉터리에서 언급되는 프로젝트 이름, 로고, 상표, 소프트웨어는 각 소유자에게 귀속되며 식별 목적으로만 사용됩니다. 프로젝트가 등재되어 있다고 해서 해당 소유자의 보증이나 제휴를 의미하지는 않습니다.",
        ],
      },
      {
        heading: "금지된 이용",
        paragraphs: [
          "사이트를 방해하려는 시도, 다른 이용자의 서비스 품질을 저하시키는 방식의 스크래핑, 불법적이거나 유해한 콘텐츠를 배포하는 용도로 사용하는 등 FindOpenSource를 오용하지 않을 것에 동의합니다.",
        ],
      },
      {
        heading: "면책 조항",
        paragraphs: [
          "FindOpenSource는 사이트나 사이트가 링크하는 오픈소스 프로젝트에 대해 상품성, 특정 목적에의 적합성, 비침해에 대한 보증을 포함하여 명시적이든 묵시적이든 어떠한 보증도 하지 않습니다.",
        ],
      },
      {
        heading: "책임의 제한",
        paragraphs: [
          "법률이 허용하는 최대 범위 내에서, FindOpenSource와 기여자는 사이트 이용이나 사이트에서 발견한 정보에 대한 신뢰, 그리고 사이트가 링크하는 제3자 프로젝트나 웹사이트와 관련된 문제로 인해 발생하는 어떠한 손해에 대해서도 책임지지 않습니다.",
        ],
      },
      {
        heading: "약관의 변경",
        paragraphs: [
          "사이트가 발전함에 따라 이 이용약관을 업데이트할 수 있습니다. 이 페이지 상단의 '최종 업데이트' 날짜는 가장 최근 개정 시점을 나타냅니다. 변경 사항이 적용된 이후 사이트를 계속 이용하시면 변경된 약관에 동의하는 것으로 간주됩니다.",
        ],
      },
      {
        heading: "문의",
        paragraphs: ["이 이용약관에 대한 질문은 문의 페이지를 통해 보내주세요."],
      },
    ],
  },
  contact: {
    title: "문의",
    metaDescription: "프로젝트 정보 수정, 라이선스 관련 우려, 일반적인 의견 등을 FindOpenSource에 전달하는 방법입니다.",
    intro:
      "FindOpenSource는 전담 지원팀이 없는 커뮤니티 관리 프로젝트지만, 여러분의 의견을 듣고 싶습니다. 가장 좋은 연락 방법은 GitHub를 통하는 것입니다.",
    reasonsHeading: "이런 이유로 연락해 주세요",
    reasons: [
      "프로젝트 정보가 오래되었거나, 잘못되었거나, 누락된 경우",
      "링크가 깨진 경우",
      "등재된 프로젝트의 라이선스나 소유권 관련 우려 사항",
      "프로젝트 항목의 업데이트나 삭제 요청",
      "디렉터리 기여에 관한 질문",
      "개인정보 관련 질문",
      "사이트에 대한 일반적인 의견",
    ],
    howHeading: "연락 방법",
    howBody: "FindOpenSource에 가장 빠르게 연락하는 방법은 GitHub에서 이슈를 여는 것입니다. 프로젝트를 관리하는 담당자에게 바로 전달됩니다.",
    ctaLabel: "GitHub에서 이슈 열기",
  },
};

export default dictionary;
