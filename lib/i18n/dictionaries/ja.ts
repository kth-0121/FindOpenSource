import type { Dictionary } from "../types";

const dictionary: Dictionary = {
  skipToContent: "コンテンツへスキップ",
  adSlotLabel: "広告",
  evidenceBadges: {
    activelyMaintained: "活発にメンテナンスされている",
    wellDocumented: "ドキュメントが充実",
    permissiveLicense: "寛容なライセンス",
    foundationBacked: "財団の支援あり",
  },
  nav: {
    skills: "スキルビルダー",
    categories: "カテゴリ",
    contribute: "コントリビュート",
    github: "GitHub",
    support: "サポート",
  },
  languageSwitcher: {
    label: "言語を選択",
  },
  footer: {
    tagline: "プロジェクトデータは GitHub 上でコミュニティによって管理されています。",
    about: "概要",
    contribute: "コントリビュート",
    compare: "比較",
    analyze: "リポジトリ分析",
    github: "GitHub",
    support: "FindOpenSource をサポート",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    contact: "お問い合わせ",
  },
  home: {
    metaTitle: "AIエージェントのスキルビルダー・オープンソース検索",
    introTitleLine1: "AIエージェントをもっと強く。",
    introTitleLine2: "オープンソースをもっと的確に。",
    introSubtitle: "FindOpenSourceは、オープンソースのAgent Skillsを貼り付けるだけのインストール用プロンプトに変え、オープンソースプロジェクトの検索・比較・分析を手助けします。",
    stats: {
      skills: "エージェントスキル",
      projects: "オープンソースプロジェクト",
      categories: "カテゴリ",
      languages: "対応言語",
    },
    quickMenu: {
      heading: "主な機能",
      items: {
        skills: { title: "スキルビルダー", body: "プロンプト1つでスキルを導入" },
        search: { title: "オープンソース検索", body: "機能からオープンソースを探す" },
        categories: { title: "カテゴリ", body: "22の分野を見る" },
        analyze: { title: "リポジトリ分析", body: "リポジトリが使うOSSを確認" },
        compare: { title: "プロジェクト比較", body: "2つを並べて比較" },
        contribute: { title: "貢献する", body: "プロジェクトを提案" },
      },
    },
    featureSkills: {
      eyebrow: "エージェントスキルビルダー",
      title: "スキルを選んで、プロンプトを1つ貼るだけ。",
      body: "定評あるオープンソースのスキル集から必要なスキルだけを選び、使っているエージェントを指定すると、選んだスキルだけをインストールするプロンプトやターミナルコマンドを作成します。",
      steps: [
        "スキルを選ぶか、おすすめセットから始める",
        "エージェントを選ぶ: Claude Code、Codex、Cursor、Gemini CLIなど",
        "プロンプトをエージェントに貼ると、エージェント自身がインストール",
      ],
      cta: "スキルセットを作る",
      presetsLabel: "おすすめセット",
      exampleLabel: "例: {preset} → {agent}",
    },
    featureSearchEyebrow: "オープンソース検索",
    featureAnalyze: {
      eyebrow: "リポジトリ分析",
      title: "リポジトリが使っているオープンソースを確認",
      body: "公開GitHubリポジトリを入力すると、すでに使っているカタログのプロジェクトと、スタックに合うプロジェクトを表示します。",
      cta: "リポジトリを分析",
    },
    featureCompare: {
      eyebrow: "比較",
      title: "2つのプロジェクトを並べて比較",
      body: "導入前に、ライセンス、メンテナンス状況、成熟度、品質スコアを比べられます。",
      cta: "プロジェクトを比較",
    },
    heroTitleLine1: "プロジェクトに最適な",
    heroTitleLine2: "オープンソースを見つけよう。",
    heroSubtitle: "機能・技術・カテゴリからオープンソースプロジェクトを探せます。",
    searchPlaceholder: "機能、技術、カテゴリで検索",
    popularSearchesLabel: "よく検索されるキーワード",
    popularSearches: ["認証", "チャット", "データベース", "画像アップロード", "CMS", "AI"],
    browseCategories: "カテゴリを見る",
    popularOpenSource: "人気のオープンソース",
  },
  search: {
    inputLabel: "オープンソースプロジェクトを検索",
    submitLabel: "検索",
    resultsCountOne: "「{query}」の検索結果 {count} 件",
    resultsCountOther: "「{query}」の検索結果 {count} 件",
    noResultsTitle: "「{query}」に一致するプロジェクトが見つかりませんでした。",
    noResultsSuggestion: "代わりに次のキーワードを試してみてください:",
    pageTitle: "検索",
    pageDescription: "機能、技術、カテゴリでオープンソースプロジェクトを検索します。",
    startHeading: "オープンソースプロジェクトを探す",
    relatedSearchesLabel: "こちらもおすすめ",
    relatedCategoryLabel: "関連カテゴリ",
  },
  categories: {
    ai: {
      name: "AI・機械学習",
      description: "オープンソースの機械学習フレームワーク、大規模言語モデル、AI インフラです。",
    },
    authentication: {
      name: "認証・セキュリティ",
      description: "オープンソースの認証、アイデンティティ、セキュリティツールです。",
    },
    backend: {
      name: "バックエンド",
      description: "アプリケーション構築のためのバックエンドプラットフォームと BaaS ツールです。",
    },
    database: {
      name: "データベース",
      description: "リレーショナル、ドキュメント指向、ベクトル、インメモリデータベースです。",
    },
    api: {
      name: "API",
      description: "API の構築・公開・管理のためのツールです。",
    },
    cms: {
      name: "CMS",
      description: "ヘッドレス CMS と従来型のコンテンツ管理システムです。",
    },
    chat: {
      name: "チャット・メッセージング",
      description: "チームチャット、メッセージング、リアルタイムコミュニケーションのプラットフォームです。",
    },
    "developer-tools": {
      name: "開発者向けツール",
      description: "ビルド、テスト、リリースを支援する開発者向けツールです。",
    },
    ui: {
      name: "UI・コンポーネント",
      description: "インターフェース構築のためのコンポーネントライブラリとデザインシステムです。",
    },
    analytics: {
      name: "アナリティクス",
      description: "Web・プロダクト分析プラットフォームです。",
    },
    storage: {
      name: "ストレージ",
      description: "オブジェクトストレージ、ファイル同期、セルフホスト型ストレージシステムです。",
    },
    automation: {
      name: "オートメーション",
      description: "ワークフロー自動化とノーコード・ローコード連携ツールです。",
    },
    devops: {
      name: "DevOps",
      description: "インフラ、オーケストレーション、デプロイのためのツールです。",
    },
    search: {
      name: "検索",
      description: "全文検索・検索エンジンのインフラです。",
    },
    monitoring: {
      name: "モニタリング",
      description: "オブザーバビリティ、メトリクス、ログ、エラートラッキングのツールです。",
    },
    ecommerce: {
      name: "EC",
      description: "オープンソースのコマース・ストアフロントプラットフォームです。",
    },
    payments: {
      name: "決済",
      description: "オープンソースの決済処理・請求インフラです。",
    },
    media: {
      name: "メディア",
      description: "メディアサーバー、配信、ドキュメント・メディア処理ツールです。",
    },
    testing: {
      name: "テスト",
      description: "テストフレームワークとブラウザ自動化ツールです。",
    },
    mobile: {
      name: "モバイル",
      description: "クロスプラットフォームなモバイルアプリを構築するためのフレームワークです。",
    },
    productivity: {
      name: "生産性・コラボレーション",
      description: "セルフホストできるノート、ドキュメント、プロジェクト管理、CRM、家計管理など日々の仕事に使うアプリ。",
    },
    "ai-agents": {
      name: "AIエージェント & エージェントツール",
      description: "AIエージェントを構築し、ツールを使わせ、実際の作業をこなせるようにするフレームワークとインフラです。",
    },
  },
  categoriesPage: {
    title: "カテゴリ",
    description: "機能や技術ごとに分類されたオープンソースプロジェクトを見てみましょう。",
  },
  categoryDetail: {
    backLink: "すべてのカテゴリ",
    emptyMessage: "このカテゴリにはまだプロジェクトがありません。",
    addOneLink: "プロジェクトを追加する",
    filterAll: "すべて",
    filterAiAgents: "AIエージェント",
    filterAgentTools: "エージェントツール",
  },
  projectsPage: {
    title: "すべてのプロジェクト",
    descriptionOne: "コミュニティによってキュレーション・管理されているオープンソースプロジェクト {count} 件です。",
    descriptionOther: "コミュニティによってキュレーション・管理されているオープンソースプロジェクト {count} 件です。",
  },
  compare: {
    indexTitle: "プロジェクトを比較",
    indexDescription: "オープンソースプロジェクトを2つ選んで、ライセンス・カテゴリ・言語・カタログ指標を並べて比較できます。",
    firstProjectLabel: "1つ目のプロジェクト",
    secondProjectLabel: "2つ目のプロジェクト",
    projectPlaceholder: "名前で検索…",
    selectPrompt: "比較する2つのプロジェクトを選んでください。",
    evidenceLabel: "根拠",
    startCompareLabel: "他のプロジェクトと比較する",
    allCategoriesOption: "すべてのカテゴリ",
    categoryFilterLabel: "カテゴリで絞り込む",
    changeSelectionLabel: "変更",
    noMatchesLabel: "該当するプロジェクトがありません。",
  },
  skills: {
    pageTitle: "エージェントスキルビルダー",
    pageDescription: "オープンソースのAgent Skillsとコーディングエージェントを選ぶと、選んだスキルだけをインストールするプロンプト（またはターミナルコマンド）をコピーできます。",
    presetsHeading: "おすすめセット",
    presets: {
      coding: {
        title: "規律あるコーディング",
        description: "ブレスト、計画、テスト先行、体系的なデバッグ、完了前の検証。",
        benefits: [
          "コードの前に仕様をすり合わせるので手戻りが減る",
          "推測でのパッチではなく、テストファーストと根本原因デバッグで直す",
          "検証結果を示してから「完了」と言うので、誤った「動きます」が減る",
        ],
      },
      frontend: {
        title: "フロントエンド & React",
        description: "個性あるUIデザイン、Reactのベストプラクティス、ブラウザテスト。",
        benefits: [
          "テンプレート風ではなく、意図のあるビジュアルの UI",
          "Vercel の React/Next.js パフォーマンスルールと拡張しやすいコンポーネント設計を適用",
          "Web Interface Guidelines でアクセシビリティと UX を点検し、Playwright で実アプリをテスト",
        ],
      },
      lean: {
        title: "無駄のないコード",
        description: "エージェントの過剰設計を防ぎ、最小の変更を小さく積み重ねる。",
        benefits: [
          "余計な抽象化なしでタスクを解決する最小の変更",
          "巨大な差分ではなく、検証できる薄い単位で実装",
          "振る舞いを変えずにコードをレビュー・簡素化",
        ],
      },
      ml: {
        title: "Hugging Faceで機械学習",
        description: "Hubの操作、データセット、モデルの学習とGPUメモリの見積もり。",
        benefits: [
          "hf CLI で Hub のモデル・データセット・Space を管理",
          "Dataset Viewer API でデータセットを探索・検索・フィルタ",
          "TRL でポストトレーニング（SFT・DPO・GRPO）し、モデルに必要な GPU メモリを見積もる",
        ],
      },
      shortform: {
        title: "ショート動画・SNS",
        description: "トレンド調査、ショート動画の台本、広告フック、AI っぽくないキャプション。",
        benefits: [
          "作る前に Reddit・X・YouTube・TikTok で今話題のことを調べる",
          "プラットフォーム別のショート動画台本、カルーセル、スレッド、投稿カレンダー",
          "TikTok・Meta 広告のフックと切り口、AI アバター・生成・Remotion のどれが合うかも提案",
          "キャプションや台本から AI っぽさを消して自分らしく",
        ],
      },
      growth: {
        title: "マーケティング・SEO グロース",
        description: "コピーライティング、SEO・AI 検索、コンバージョン、ローンチ。",
        benefits: [
          "根拠を示せる主張だけのページコピーと見出し",
          "インデックスや Core Web Vitals などの SEO 問題を診断し、ChatGPT や AI 概要に引用される方法も",
          "ページがコンバージョンしない理由と最初に変えるべき点",
          "Product Hunt・ベータ・ウェイトリストのローンチ計画とチェックリスト",
        ],
      },
    },
    listLabel: "利用できるスキル",
    searchLabel: "スキルを検索",
    searchPlaceholder: "スキルを検索（例: debugging, react, pdf）",
    descriptionNote: "スキルの説明は各スキルのSKILL.mdを翻訳したものです。",
    noResults: "検索に一致するスキルはありません。",
    skillCount: "スキル {count} 件",
    selectPack: "すべて選択",
    clearPack: "すべて解除",
    viewPack: "このスキル集について",
    viewSource: "GitHubで{name}を見る",
    selectedCount: "{count} 件選択中",
    clearAll: "クリア",
    shareLink: "リンクをコピー",
    removeSkill: "{name}を外す",
    agentLabel: "エージェント",
    otherAgents: "その他のエージェント",
    scopeLabel: "インストール先",
    scopeProject: "このプロジェクト",
    scopeGlobal: "すべてのプロジェクト",
    promptTab: "エージェント用プロンプト",
    commandTab: "ターミナルコマンド",
    promptHint: "エージェントに貼り付けると、エージェント自身がスキルをインストールします。",
    commandHint: "プロジェクトのフォルダで実行してください（Node.js 22.20以上）。",
    emptySelection: "左からスキルを選ぶか、おすすめセットから始めてください。",
    copy: "コピー",
    copied: "コピーしました！",
    jumpToOutput: "スキル {count} 件のプロンプトを見る",
    presetDetails: "詳しく見る",
    benefitsLabel: "ここが良い",
    includedLabel: "含まれるスキル",
    packGuide: {
      title: "{name} ガイド：向いている人と最初に入れるスキル",
      bestForHeading: "こんな人に向いています",
      startWithHeading: "まずはこれから",
      openInBuilder: "スキルビルダーで開く",
      beforeInstallHeading: "インストール前に知っておくこと",
      allSkillsHeading: "全スキル {count} 件",
      projectLink: "プロジェクト概要・ライセンス・リンク",
      guidesHeading: "スキル集ガイド",
    },
    setups: {
      heading: "有名開発者のセットアップ",
      intro: "この人たちが毎日使っている Claude Code のセットアップがオープンソースで公開されています。どれも公式コマンドで丸ごとインストールします。",
      installLabel: "Claude Code にインストール",
      installHint: "/ で始まる行は Claude Code 内で、それ以外はターミナルで実行します。必要環境や他のエージェント向けの手順は README を確認してください。",
      items: {
        ecc: {
          credential: "Anthropic x Forum Ventures ハッカソン優勝者（2025年9月）",
          summary: "ECC (Everything Claude Code)：エージェント・スキル・フック・ルール・メモリを備えたエージェントハーネス。",
          strengths: [
            "計画・レビュー・セキュリティなど70以上のエージェントと300以上のスキルを一括導入",
            "計画 → テスト → 実装 → レビュー → 検証の流れをすべての作業に組み込む",
            "AgentShield がプロンプト・フック・MCP 設定・シークレットをスキャン",
          ],
        },
        gstack: {
          credential: "Y Combinator 代表（President & CEO）",
          summary: "gstack：仮想のエンジニアリングチームとして働くスラッシュコマンド集。",
          strengths: [
            "CEO・デザイナー・EM・QA・セキュリティ・リリースの役割をスラッシュコマンドで",
            "/review が CI は通るが本番で壊れるバグを見つける",
            "/qa が実際のブラウザを開いてバグを再現・修正",
          ],
        },
        mattpocock: {
          credential: "TypeScript 教育者、Total TypeScript 制作者（元 Vercel）",
          summary: "Skills for Real Engineers：本人の .agents フォルダから出した小さく組み合わせやすいスキル。",
          strengths: [
            "/grill-me で作る前にエージェントが質問し、意図をすり合わせる",
            "/grill-with-docs でプロジェクト用語集を作り、冗長な出力とトークンを削減",
            "/tdd と /diagnosing-bugs でレッド・グリーン・リファクタと段階的デバッグを徹底",
          ],
        },
        superpowers: {
          credential: "Superpowers 作者、Prime Radiant",
          summary: "Superpowers：組み合わせ可能なスキルで構成された開発方法論。",
          strengths: [
            "何を作りたいのかをまず尋ね、仕様を読みやすい短い単位で提示",
            "本物のレッド/グリーン TDD・YAGNI・DRY を軸に計画を立てる",
            "サブエージェント駆動開発で数時間にわたり計画どおり自律作業",
          ],
        },
        addy: {
          credential: "『Learning JavaScript Design Patterns』著者、元 Google Chrome デベロッパーエクスペリエンス責任者",
          summary: "Agent Skills: 仕様からリリースまで開発の全工程をカバーする実務向けエンジニアリングスキル。",
          strengths: [
            "/spec、/plan、/build、/test、/review、/ship など 10 個のスラッシュコマンドで開発の流れを進行",
            "/build が計画を立て、一度承認すれば全タスクをテスト優先で実装し、タスクごとにコミット",
            "/webperf と /a11y で Web パフォーマンスとアクセシビリティを監査",
          ],
        },
        "compound-engineering": {
          credential: "Every の Compound Engineer、Compound Engineering の共同メンテナー",
          summary: "Compound Engineering: ブレインストーミング → 計画 → 作業 → 蓄積のループで構成された 38 スキルのプラグイン。",
          strengths: [
            "/ce-brainstorm と /ce-plan で要件をすぐ実装できる計画に育てる",
            "/ce-work が計画を実行し、簡素化・レビュー・コミットまで済ませてから PR を作成",
            "/ce-compound が学びを docs/solutions/ に残し、次の /ce-plan がそれを読み込む",
          ],
        },
        lifeos: {
          credential: "セキュリティ研究者、Fabric の作者",
          summary: "LifeOS: 目標・文脈・記憶をエージェントに与える、Claude Code ベースの個人 AI ハーネス。",
          strengths: [
            "過去のセッション、決定、学びを継続して記憶",
            "リサーチやセキュリティから執筆・アート・動画まで 97 個の公開スキル",
            "インストーラーは設定を上書きせずマージし、USER/ フォルダには触れない",
          ],
        },
        tstack: {
          credential: "Ping.gg CEO、T3 Stack の作者",
          summary: "tstack: Theo が毎日使うエージェントスキルを、誰でも使えるよう整理したもの。",
          strengths: [
            "full-send が変更を検証・レビュー・PR 作成・見守り・マージまで最後まで進める",
            "council が異なる提供元の 3 つのモデルにレビューさせ、合意するまで繰り返す",
            "takeover が他人の PR・ブランチ・エージェントのスレッドを引き継いで仕上げ、クレジットは残す",
          ],
        },
      },
    },
  },
  analyze: {
    pageTitle: "GitHubリポジトリを分析",
    pageDescription:
      "公開GitHubリポジトリを入力すると、このカタログのオープンソースのうち既に使われているものと、そのスタックに合いそうなものを表示します。",
    inputLabel: "GitHubリポジトリ",
    inputPlaceholder: "github.com/owner/repo",
    submitLabel: "分析",
    loading: "分析中…",
    errorInvalid: "GitHubリポジトリのURLまたはowner/repo形式で入力してください。",
    errorNotFound: "リポジトリが見つかりません。分析できるのは公開リポジトリのみです。",
    errorRateLimited: "お使いのネットワークでGitHubのリクエスト上限に達しました。数分後に再度お試しください。",
    errorGeneric: "このリポジトリを分析できませんでした。再度お試しください。",
    stackHeading: "検出されたスタック",
    languageLabel: "主な言語",
    frameworksLabel: "フレームワーク",
    dependenciesLabel: "{files}から依存関係{count}件",
    noManifests:
      "リポジトリのルートに対応する依存関係ファイル（package.json、requirements.txt、pyproject.toml、go.mod、Cargo.toml）が見つかりませんでした。",
    usedHeading: "このカタログから既に使用中",
    usedEmpty: "このリポジトリの依存関係に、カタログ内のプロジェクトは見つかりませんでした。",
    matchedVia: "{package} 経由",
    recommendHeading: "このプロジェクトに合いそうなオープンソース",
    recommendReason: "{ecosystem}パッケージとして導入可能 · このリポジトリで{category}のプロジェクトは未検出",
    recommendEmpty: "おすすめはありません。チェック対象のカテゴリはすべて使用済みです。",
    limitationNote:
      "リポジトリのルートにある依存関係ファイルのみを読み込むため、モノレポでは一部しか表示されない場合があります。おすすめの対象は認証、テスト、モニタリング、分析、検索のカテゴリのみです。",
  },
  projectDetail: {
    overviewHeading: "概要",
    whyHeading: "このカタログに掲載されている理由",
    descriptionLabel: "説明",
    catalogRatingLabel: "カタログ評価",
    githubButton: "GitHub",
    websiteButton: "Webサイト",
    documentationButton: "ドキュメント",
    categoriesLabel: "カテゴリ",
    keywordsLabel: "キーワード",
    languagesLabel: "言語",
    licenseLabel: "ライセンス",
    relatedProjects: "関連プロジェクト",
    spottedError: "誤りを見つけましたか? ",
    suggestEditLink: "GitHub で修正を提案する",
    suggestEditSuffix: "",
  },
  productionReadiness: {
    foundational: "基盤プロジェクト",
    mature: "成熟",
    emerging: "新興",
    experimental: "実験的",
  },
  governance: {
    foundation: "財団によるガバナンス",
    "vendor-backed": "ベンダー主導",
    community: "コミュニティ主導",
    unknown: "ガバナンス未評価",
  },
  about: {
    title: "FindOpenSource について",
    intro:
      "多くのオープンソースディレクトリは、探しているプロジェクトの名前をすでに知っていることを前提にしています。FindOpenSource は違う問いから始まります:",
    questionQuote: "この機能を作るのに、どのオープンソースが使えるだろう?",
    paragraph2:
      "名前ではなく、作りたいもの — 認証、チャット機能、CMS、ベクトルデータベース — から検索し、それを解決できるオープンソースプロジェクトの一覧を、すばやく比較・評価できる情報とともに確認できます。",
    howItWorksHeading: "仕組み",
    howItWorksBody:
      "FindOpenSource は完全に静的なオープンソースディレクトリです。ログインも、データベースも、独自のバックエンドサービスもありません — すべてのプロジェクトは GitHub の Pull Request でレビューされ、マージされるシンプルな JSON ファイルです。これにより、プロジェクトはシンプルで透明性が高く、コントリビュートしやすい状態を保っています。",
    contributingHeading: "コントリビュート",
    contributingBody: "誰でも Pull Request を送ることでプロジェクトを追加できます。",
    contributingLinkText: "コントリビューションガイドを見る",
    contributingLinkSuffix: "から始めましょう。",
    supportHeading: "FindOpenSource をサポートする",
    supportBody: "FindOpenSource は今後も無料で利用できます。ちょうどいいプロジェクトを見つける助けになったなら、",
    supportCta: "GitHub Sponsors",
    supportBodySuffix: " で運営をサポートできます。",
  },
  contribute: {
    title: "プロジェクトをコントリビュートする",
    intro:
      "FindOpenSource はコミュニティによって運営されています。誰でも GitHub の Pull Request を通じて新しいオープンソースプロジェクトを追加できます。必要なのは JSON ファイルを編集する程度のスキルだけです。",
    steps: [
      {
        title: "リポジトリをフォークする",
        description: "GitHub で FindOpenSource をフォークし、ローカルにクローンします。",
      },
      {
        title: "プロジェクトファイルを追加する",
        description: "data/projects/ に、プロジェクトの slug 名で新しい JSON ファイルを作成します。",
      },
      {
        title: "情報を入力する",
        description: "プロジェクト名、説明、GitHub リポジトリ、カテゴリ、キーワード、ライセンスを入力します。",
      },
      {
        title: "検証する",
        description: "ローカルで npm run validate を実行し、ファイルがすべてのチェックを通過することを確認します。",
      },
      {
        title: "Pull Request を送る",
        description: "Pull Request を送信すると、GitHub Actions が自動で検証します。",
      },
    ],
    readContributing: "CONTRIBUTING.md を読む",
    suggestViaIssue: "Issue でプロジェクトを提案する",
    preferNotToEdit: "コードの編集はちょっと…という方は、",
    issueLinkText: "Issue",
    preferNotToEditSuffix: "を開いてください。誰かが代わりに追加します。",
  },
  notFound: {
    title: "ページが見つかりません",
    description: "お探しのページは存在しないか、移動した可能性があります。",
    backHome: "ホームに戻る",
  },
  support: {
    title: "FindOpenSource をサポート",
    metaDescription:
      "GitHub Sponsors で FindOpenSource をサポートし、プロジェクトのキュレーションや検索の改善、多言語コンテンツの制作を継続できるよう支援してください。",
    intro:
      "FindOpenSource は、開発者が名前ではなく解決したい課題からオープンソースプロジェクトを見つけられるようにするツールです。ログインも広告もない、無料のコミュニティキュレーション・ディレクトリです。",
    whyHeading: "サポートが役立つ理由",
    whyIntro: "いただいたサポートは、FindOpenSource を運営する以下のような活動に使われます:",
    whyItems: [
      "プロジェクトデータを正確かつ最新の状態に保つこと",
      "カタログに新しいオープンソースプロジェクトを追加すること",
      "複数言語にまたがる検索タクソノミーの改善",
      "多言語コンテンツの拡充と磨き上げ",
      "サイト全般のメンテナンス",
      "パフォーマンスと SEO の改善",
    ],
    howHeading: "サポートの方法",
    howBody:
      "FindOpenSource 自体は決済を処理しません。サポートは GitHub の公式スポンサーシッププラットフォームである GitHub Sponsors を通じて行われます。下のボタンから GitHub Sponsors のページに移動できます。",
    ctaLabel: "GitHub Sponsors でサポートする",
    ctaAriaLabel: "GitHub Sponsors で FindOpenSource をサポートする(新しいタブで開きます)",
  },
  privacy: {
    title: "プライバシーポリシー",
    metaDescription: "FindOpenSource が情報、Cookie、第三者サービス、外部リンクをどのように扱っているかについて説明します。",
    lastUpdated: "最終更新日: 2026年11月13日",
    sections: [
      {
        heading: "はじめに",
        paragraphs: [
          "FindOpenSource(以下「FindOpenSource」「当サイト」)は、解決したい課題からオープンソースプロジェクトを見つけられる、無料のコミュニティ運営ディレクトリです。このプライバシーポリシーでは、本サイトを利用する際にどのような情報が関係し、それがどのように扱われるかを説明します。",
          "FindOpenSource 自体がオープンソースプロジェクトです。このポリシーを含むコードベース全体が GitHub 上で公開されています。",
        ],
      },
      {
        heading: "収集する情報",
        paragraphs: [
          "FindOpenSource の利用にアカウント登録やログインは必要ありません。独自のデータベースやバックエンドサービスも運用しておらず、サイト全体が静的ファイルで構成されています。",
          "氏名、メールアドレス、決済情報などの個人情報の入力をサイト内で求めることはありません。",
        ],
      },
      {
        heading: "情報の利用方法",
        paragraphs: [
          "FindOpenSource はサイトを通じて個人情報を収集していないため、当社が利用・販売・共有するユーザー提供データは存在しません。",
        ],
      },
      {
        heading: "検索クエリと利用情報",
        paragraphs: [
          "FindOpenSource で検索すると、検索語はページの URL に含まれ（例: /search?q=database）、ブラウザ上でサイトのプロジェクト一覧と照合されます。FindOpenSource が検索語を独自のデータベースに保存することはありません。ただし検索語はページアドレスの一部であるため、閲覧した他のページとともに Google アナリティクスに記録されることがあります（下記参照）。",
          "ほとんどのウェブサイトと同様に、ホスティングインフラはセキュリティおよび運用目的で IP アドレス、ブラウザの種類、リクエスト日時などの基本的な技術情報を自動的に記録することがあります。これは一般的な Web サーバーの標準的な挙動であり、FindOpenSource のアプリケーションコードが別途収集・処理しているものではありません。",
        ],
      },
      {
        heading: "Cookie、広告、アクセス解析",
        paragraphs: [
          "FindOpenSource 自体は Cookie を設定しません。ただし、ブラウザに Cookie や類似の識別子を保存する 2 つの Google サービスを利用しています。訪問者数やよく使われるページを把握するための Google アナリティクスと、広告を配信するための Google AdSense です。",
          "Google などの第三者配信事業者は Cookie を使用して、ユーザーがこのサイトや他のウェブサイトに過去にアクセスした際の情報に基づいて広告を配信します。Google が広告 Cookie を使用することにより、ユーザーがこのサイトやインターネット上の他のサイトにアクセスした際の情報に基づいて、Google やそのパートナーが広告を表示できます。Google がサービスを利用するサイトの情報をどのように使用するかは https://policies.google.com/technologies/partner-sites で確認できます。",
          "パーソナライズ広告は Google の広告設定（https://adssettings.google.com）で無効にできます。また https://www.aboutads.info/choices で、一部の第三者配信事業者によるパーソナライズ広告用 Cookie の使用を無効にできます。Google アナリティクスによるデータ収集は https://tools.google.com/dlpage/gaoptout のブラウザアドオンで停止でき、ブラウザの設定で Cookie をブロックまたは削除することもできます。",
        ],
      },
      {
        heading: "第三者サービス",
        paragraphs: [
          "本サイトは、プロジェクトのソースコード・Issue・Pull Request のための GitHub、および(設定されている場合の)サポートリンクのための GitHub Sponsors など、第三者サービスにリンクしています。これらのサービスには独自のプライバシーポリシーがあり、それらのサービスとのやり取りは本ポリシーではなく各サービスのポリシーに従います。",
          "本サイトは第三者のホスティングプラットフォーム上でホストされており、サイトを配信する過程で標準的な技術的リクエストデータが処理される場合があります。",
        ],
      },
      {
        heading: "外部リンク",
        paragraphs: [
          "プロジェクトページには、GitHub リポジトリ、公式プロジェクトサイト、ドキュメントなどの外部リソースへのリンクが含まれます。これらは FindOpenSource ではなく、各オープンソースプロジェクトや組織が運営しています。外部サイトのコンテンツやプライバシーへの取り組みについて当社は責任を負いません。各サイトのポリシーを直接ご確認ください。",
        ],
      },
      {
        heading: "オープンソースプロジェクトの情報",
        paragraphs: [
          "FindOpenSource に表示されるプロジェクト名、説明、リポジトリリンクなどの情報は、各オープンソースプロジェクトについて公開されている情報をもとに、GitHub の Pull Request を通じてコミュニティがキュレーションしたものです。これは訪問者であるあなたに関する情報ではなく、プロジェクト自体に関する情報です。",
        ],
      },
      {
        heading: "データの保持",
        paragraphs: [
          "FindOpenSource はサイトを通じて個人情報を収集しないため、独自のユーザーデータ保存期間はありません。Google アナリティクスと AdSense の Cookie を通じて収集されたデータは Google のポリシーに、ホスティング基盤が生成する技術ログはそのプロバイダーの方針に従って保存され、いずれも FindOpenSource の管理外です。",
        ],
      },
      {
        heading: "データセキュリティ",
        paragraphs: [
          "FindOpenSource はデータベース、ユーザーアカウント、個人データを収集するフォームを一切持たない静的サイトであり、この設計自体が訪問者情報の露出を限定しています。",
        ],
      },
      {
        heading: "プライバシーに関する権利",
        paragraphs: [
          "お住まいの地域によっては、適用されるデータ保護法のもとで、自分について収集された情報を知る権利や削除を求める権利などが認められる場合があります。FindOpenSource はサイトを通じて個人情報を意図的に収集していないため、通常そのような請求に該当する個人データは保有していません。プライバシーに関するご質問やご懸念がある場合は、お問い合わせページからご連絡ください。",
        ],
      },
      {
        heading: "海外からの利用者について",
        paragraphs: [
          "FindOpenSource は英語、簡体字中国語、日本語、韓国語、スペイン語、ドイツ語で提供されており、さまざまな国のユーザーが利用しています。このポリシーは当社の一般的な取り組みを説明するものであり、特定の法域における法的助言の代わりとなるものではありません。FindOpenSource は特定のデータ保護フレームワークに基づく認証を取得していると主張するものではありません。",
        ],
      },
      {
        heading: "子どものプライバシー",
        paragraphs: [
          "FindOpenSource は子どもを対象としたサービスではなく、子どもから意図的に個人情報を収集することはありません。子どもが本サイトを通じて個人情報を提供したと思われる場合は、ご連絡いただければ対応いたします。",
        ],
      },
      {
        heading: "本プライバシーポリシーの変更",
        paragraphs: [
          "サイトの発展に伴い、本ポリシーを更新することがあります。ページ上部の「最終更新日」は最新の改定日を示しています。",
        ],
      },
      {
        heading: "お問い合わせ",
        paragraphs: [
          "本プライバシーポリシーに関するご質問は、お問い合わせページからお送りください。GitHub 経由での連絡方法を案内しています。",
        ],
      },
    ],
  },
  terms: {
    title: "利用規約",
    metaDescription: "FindOpenSource のオープンソースディレクトリを利用する際に適用される規約です。",
    lastUpdated: "最終更新日: 2026年9月15日",
    sections: [
      {
        heading: "規約への同意",
        paragraphs: ["FindOpenSource を利用することで、本利用規約に同意したものとみなされます。同意いただけない場合は、本サイトをご利用にならないでください。"],
      },
      {
        heading: "FindOpenSource について",
        paragraphs: [
          "FindOpenSource は、機能や解決したい課題からオープンソースプロジェクトを見つけられる、無料のコミュニティ運営ディレクトリ兼検索ツールです。ユーザーアカウント、ログイン、バックエンドデータベースを持たない静的ウェブサイトです。",
        ],
      },
      {
        heading: "ディレクトリおよびプロジェクト情報",
        paragraphs: [
          "名前、説明、カテゴリ、キーワード、リンクを含む FindOpenSource のプロジェクト情報は、コミュニティによってキュレーションされ、GitHub の Pull Request を通じてレビューされます。正確性の向上に努めていますが、この情報が不完全であったり、古くなっていたり、誤りを含んでいる場合があります。ご利用の前に、必ず各プロジェクト自身のリポジトリと公式ドキュメントで詳細をご確認ください。",
        ],
      },
      {
        heading: "外部サイトおよび第三者のコンテンツ",
        paragraphs: [
          "FindOpenSource は、GitHub リポジトリ、公式プロジェクトサイト、ドキュメントなど、それぞれのメンテナーや組織が独自に運営する外部サイトにリンクしています。当社はこれら外部サイトのコンテンツ、可用性、取り組みについて管理・保証・責任を負いません。",
        ],
      },
      {
        heading: "オープンソースライセンス",
        paragraphs: [
          "FindOpenSource は、ディレクトリに掲載されているオープンソースプロジェクトを所有・ライセンス供与しておらず、それらに関するいかなる権利も付与しません。各プロジェクトは、そのエントリに表示されているライセンスのもとで、それぞれの著作者または組織が所有・ライセンス供与しています。掲載されているプロジェクトを利用する前に、実際のライセンスと公式リポジトリを確認し、適用される条件をご確認ください。",
        ],
      },
      {
        heading: "正確性と可用性",
        paragraphs: [
          "FindOpenSource は「現状有姿」および「提供可能な範囲」で提供されます。本サイトおよび掲載されているプロジェクト情報が完全であること、正確であること、中断なく利用できること、誤りがないことを保証するものではありません。",
        ],
      },
      {
        heading: "ユーザーによる貢献",
        paragraphs: [
          "コントリビュートページで説明されているとおり、誰でも GitHub で Pull Request や Issue を作成して、プロジェクトカタログへの追加や修正を提案できます。貢献はマージされる前にメンテナーによってレビューされ、特定の貢献が採用されること、または特定の期間内に採用されることを保証するものではありません。",
        ],
      },
      {
        heading: "知的財産権",
        paragraphs: [
          "FindOpenSource のコードベースおよびウェブサイトは MIT ライセンスのもとでオープンソースとして公開されており、GitHub で確認できます。ディレクトリ内で言及されているプロジェクト名、ロゴ、商標、ソフトウェアはそれぞれの所有者に帰属し、識別のためにのみ使用されています。プロジェクトが掲載されていることは、その所有者による推奨や提携関係を意味するものではありません。",
        ],
      },
      {
        heading: "禁止事項",
        paragraphs: [
          "サイトの妨害を試みる行為、他の利用者のサービス品質を低下させるようなスクレイピング、違法または有害なコンテンツの配布を目的とした利用など、FindOpenSource を不正に利用しないことに同意するものとします。",
        ],
      },
      {
        heading: "免責事項",
        paragraphs: [
          "FindOpenSource は、本サイトおよびリンク先のオープンソースプロジェクトについて、商品性、特定目的への適合性、権利非侵害を含め、明示または黙示を問わずいかなる保証も行いません。",
        ],
      },
      {
        heading: "責任の制限",
        paragraphs: [
          "適用法で許容される最大限の範囲において、FindOpenSource およびそのコントリビューターは、本サイトの利用、本サイトに掲載された情報への依拠、および本サイトがリンクする第三者のプロジェクトやウェブサイトに関連する問題から生じるいかなる損害についても責任を負いません。",
        ],
      },
      {
        heading: "本規約の変更",
        paragraphs: [
          "サイトの発展に伴い、本利用規約を更新することがあります。ページ上部の「最終更新日」は最新の改定日を示しています。変更が適用された後も本サイトの利用を継続された場合、変更後の規約に同意したものとみなされます。",
        ],
      },
      {
        heading: "お問い合わせ",
        paragraphs: ["本利用規約に関するご質問は、お問い合わせページからお送りください。"],
      },
    ],
  },
  contact: {
    title: "お問い合わせ",
    metaDescription: "プロジェクト情報の修正、ライセンスに関する懸念、サイトへのご意見など、FindOpenSource への連絡方法です。",
    intro:
      "FindOpenSource には専任のサポートチームはありませんが、コミュニティ運営プロジェクトとして皆さまのご意見をお待ちしています。最も確実な連絡方法は GitHub を通じてです。",
    reasonsHeading: "こんなときはぜひご連絡ください",
    reasons: [
      "プロジェクト情報が古い、誤っている、または欠けている場合",
      "リンク切れを見つけた場合",
      "掲載プロジェクトのライセンスや権利に関する懸念がある場合",
      "プロジェクト情報の更新や削除を希望する場合",
      "ディレクトリへの貢献について質問がある場合",
      "プライバシーに関する質問がある場合",
      "サイトに関する一般的なフィードバック",
    ],
    howHeading: "連絡方法",
    howBody: "FindOpenSource に最も早く連絡する方法は、GitHub で Issue を作成することです。プロジェクトを運営しているメンバーに直接届きます。",
    ctaLabel: "GitHub で Issue を作成する",
  },
};

export default dictionary;
