import type { Dictionary } from "../types";

const dictionary: Dictionary = {
  skipToContent: "Zum Inhalt springen",
  adSlotLabel: "Werbung",
  evidenceBadges: {
    activelyMaintained: "Aktiv gepflegt",
    wellDocumented: "Gut dokumentiert",
    permissiveLicense: "Permissive Lizenz",
    foundationBacked: "Von einer Foundation unterstützt",
  },
  nav: {
    skills: "Skill Builder",
    categories: "Kategorien",
    contribute: "Mitmachen",
    github: "GitHub",
    support: "Unterstützen",
  },
  languageSwitcher: {
    label: "Sprache auswählen",
  },
  footer: {
    tagline: "Die Projektdaten werden von der Community auf GitHub gepflegt.",
    about: "Über uns",
    contribute: "Mitmachen",
    compare: "Vergleichen",
    analyze: "Repository analysieren",
    github: "GitHub",
    support: "FindOpenSource unterstützen",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    contact: "Kontakt",
  },
  home: {
    metaTitle: "Agent Skill Builder & Open-Source-Suche",
    introTitleLine1: "Mach deinen KI-Agenten stärker.",
    introTitleLine2: "Finde das passende Open Source.",
    introSubtitle: "FindOpenSource macht aus Open-Source-Agent-Skills einen Installations-Prompt zum Einfügen und hilft dir, Open-Source-Projekte zu finden, zu vergleichen und zu analysieren.",
    stats: {
      skills: "Agent Skills",
      projects: "Open-Source-Projekte",
      categories: "Kategorien",
      languages: "Sprachen",
    },
    quickMenu: {
      heading: "Funktionen",
      items: {
        skills: { title: "Skill Builder", body: "Skills mit einem Prompt installieren" },
        search: { title: "Suche", body: "Open Source nach Funktion finden" },
        categories: { title: "Kategorien", body: "22 Kategorien durchstöbern" },
        analyze: { title: "Repo analysieren", body: "Sehen, was dein Repo nutzt" },
        compare: { title: "Vergleichen", body: "Zwei Projekte nebeneinander" },
        contribute: { title: "Mitmachen", body: "Ein Projekt vorschlagen" },
      },
    },
    featureSkills: {
      eyebrow: "Agent Skill Builder",
      title: "Skills wählen. Einen Prompt einfügen. Den Rest erledigt dein Agent.",
      body: "Wähle einzelne Skills aus den besten Open-Source-Skill-Paketen, wähle deinen Agenten und erhalte einen Prompt oder Terminal-Befehl, der genau deine Auswahl installiert.",
      steps: [
        "Skills auswählen oder mit einem Set starten",
        "Agent wählen: Claude Code, Codex, Cursor, Gemini CLI und mehr",
        "Prompt in den Agenten einfügen – er installiert die Skills selbst",
      ],
      cta: "Mein Skill-Set erstellen",
      presetsLabel: "Starter-Sets",
      exampleLabel: "Beispiel: {preset} → {agent}",
    },
    featureSearchEyebrow: "Open-Source-Suche",
    featureAnalyze: {
      eyebrow: "Repo-Analyse",
      title: "Sieh, was dein Repo bereits nutzt",
      body: "Gib ein öffentliches GitHub-Repo ein und finde heraus, welche Katalogprojekte es nutzt und was zu seinem Stack passt.",
      cta: "Repo analysieren",
    },
    featureCompare: {
      eyebrow: "Vergleichen",
      title: "Zwei Projekte nebeneinander",
      body: "Vergleiche Lizenz, Wartung, Reife und Qualitätsscore, bevor du dich festlegst.",
      cta: "Projekte vergleichen",
    },
    heroTitleLine1: "Finde die passende Open-Source-",
    heroTitleLine2: "Lösung für dein Projekt.",
    heroSubtitle: "Entdecke Open-Source-Projekte nach Funktion, Technologie und Kategorie.",
    searchPlaceholder: "Suche nach Funktion, Technologie oder Kategorie",
    popularSearchesLabel: "Beliebte Suchanfragen",
    popularSearches: ["Authentifizierung", "Chat", "Datenbank", "Bild-Upload", "CMS", "KI"],
    browseCategories: "Kategorien durchsuchen",
    popularOpenSource: "Beliebte Open-Source-Projekte",
  },
  search: {
    inputLabel: "Open-Source-Projekte durchsuchen",
    submitLabel: "Suchen",
    resultsCountOne: '{count} Projekt gefunden für "{query}"',
    resultsCountOther: '{count} Projekte gefunden für "{query}"',
    noResultsTitle: 'Keine Projekte gefunden für "{query}".',
    noResultsSuggestion: "Versuche es stattdessen mit einem dieser Begriffe:",
    pageTitle: "Suche",
    pageDescription: "Durchsuche Open-Source-Projekte nach Funktion, Technologie oder Kategorie.",
    startHeading: "Durchsuche Open-Source-Projekte",
    relatedSearchesLabel: "Versuch es auch mit",
    relatedCategoryLabel: "Verwandte Kategorie",
  },
  categories: {
    ai: {
      name: "KI & Machine Learning",
      description: "Open-Source-Frameworks für Machine Learning, große Sprachmodelle und KI-Infrastruktur.",
    },
    authentication: {
      name: "Authentifizierung & Sicherheit",
      description: "Open-Source-Tools für Authentifizierung, Identität und Sicherheit.",
    },
    backend: {
      name: "Backend",
      description: "Backend-Plattformen und BaaS-Tools zum Erstellen von Anwendungen.",
    },
    database: {
      name: "Datenbank",
      description: "Relationale, dokumentenbasierte, Vektor- und In-Memory-Datenbanken.",
    },
    api: {
      name: "API",
      description: "Tools zum Erstellen, Bereitstellen und Verwalten von APIs.",
    },
    cms: {
      name: "CMS",
      description: "Headless- und klassische Content-Management-Systeme.",
    },
    chat: {
      name: "Chat & Messaging",
      description: "Team-Chat-, Messaging- und Echtzeit-Kommunikationsplattformen.",
    },
    "developer-tools": {
      name: "Entwicklertools",
      description: "Tools, die Entwicklern beim Erstellen, Testen und Ausliefern von Software helfen.",
    },
    ui: {
      name: "UI & Komponenten",
      description: "Komponentenbibliotheken und Designsysteme für die Erstellung von Benutzeroberflächen.",
    },
    analytics: {
      name: "Analytics",
      description: "Web- und Produktanalyse-Plattformen.",
    },
    storage: {
      name: "Storage",
      description: "Objektspeicher, Dateisynchronisierung und selbstgehostete Speichersysteme.",
    },
    automation: {
      name: "Automatisierung",
      description: "Workflow-Automatisierung sowie No-Code-/Low-Code-Integrationstools.",
    },
    devops: {
      name: "DevOps",
      description: "Infrastruktur-, Orchestrierungs- und Deployment-Tools.",
    },
    search: {
      name: "Suche",
      description: "Volltextsuche und Suchmaschinen-Infrastruktur.",
    },
    monitoring: {
      name: "Monitoring",
      description: "Tools für Observability, Metriken, Logging und Fehlerverfolgung.",
    },
    ecommerce: {
      name: "E-Commerce",
      description: "Open-Source-Plattformen für Commerce und Onlineshops.",
    },
    payments: {
      name: "Zahlungen",
      description: "Open-Source-Infrastruktur für Zahlungsabwicklung und Abrechnung.",
    },
    media: {
      name: "Medien",
      description: "Medienserver, Streaming sowie Dokument- und Medienverarbeitungstools.",
    },
    testing: {
      name: "Testing",
      description: "Test-Frameworks und Tools für Browser-Automatisierung.",
    },
    mobile: {
      name: "Mobile",
      description: "Frameworks zum Erstellen plattformübergreifender mobiler Apps.",
    },
    productivity: {
      name: "Produktivität & Zusammenarbeit",
      description: "Selbst hostbare Apps für Notizen, Dokumente, Projektmanagement, CRM, Finanzen und andere Alltagsaufgaben im Team.",
    },
    "ai-agents": {
      name: "KI-Agenten & Agenten-Tools",
      description:
        "Frameworks und Infrastruktur zum Erstellen von KI-Agenten, damit sie Tools nutzen und echte Aufgaben erledigen können.",
    },
  },
  categoriesPage: {
    title: "Kategorien",
    description: "Entdecke Open-Source-Projekte, gruppiert nach Funktion oder Technologie.",
  },
  categoryDetail: {
    backLink: "Alle Kategorien",
    emptyMessage: "In dieser Kategorie gibt es noch keine Projekte.",
    addOneLink: "Eines hinzufügen",
    filterAll: "Alle",
    filterAiAgents: "KI-Agenten",
    filterAgentTools: "Agenten-Tools",
  },
  projectsPage: {
    title: "Alle Projekte",
    descriptionOne: "{count} Open-Source-Projekt, kuratiert und gepflegt von der Community.",
    descriptionOther: "{count} Open-Source-Projekte, kuratiert und gepflegt von der Community.",
  },
  compare: {
    indexTitle: "Projekte vergleichen",
    indexDescription: "Wähle zwei Open-Source-Projekte aus, um Lizenz, Kategorien, Sprachen und Katalog-Signale direkt zu vergleichen.",
    firstProjectLabel: "Erstes Projekt",
    secondProjectLabel: "Zweites Projekt",
    projectPlaceholder: "Nach Namen suchen…",
    selectPrompt: "Wähle zwei Projekte zum Vergleichen aus.",
    evidenceLabel: "Belege",
    startCompareLabel: "Mit einem anderen Projekt vergleichen",
    allCategoriesOption: "Alle Kategorien",
    categoryFilterLabel: "Nach Kategorie filtern",
    changeSelectionLabel: "Ändern",
    noMatchesLabel: "Keine passenden Projekte.",
  },
  skills: {
    pageTitle: "Agent Skill Builder",
    pageDescription: "Wähle Open-Source-Agent-Skills und deinen Coding-Agenten und kopiere einen Prompt (oder Terminal-Befehl), der genau diese Skills installiert.",
    presetsHeading: "Starter-Sets",
    presets: {
      coding: {
        title: "Diszipliniert coden",
        description: "Brainstorming, Planung, Test-first, systematisches Debugging und Prüfung vor dem Abschluss.",
        benefits: [
          "Klärt die Spezifikation vor dem Code, also weniger Nacharbeit",
          "Test-first und Ursachen-Debugging statt Raten und Flicken",
          "Zeigt erst die Verifikation, bevor es \"fertig\" sagt: weniger falsches \"läuft\"",
        ],
      },
      frontend: {
        title: "Frontend & React",
        description: "Eigenständiges UI-Design, React-Best-Practices und Browser-Tests.",
        benefits: [
          "UI mit bewusster visueller Richtung statt Template-Look",
          "Wendet Vercels React/Next.js-Performance-Regeln und skalierbare Kompositionsmuster an",
          "Prüft Barrierefreiheit und UX nach den Web Interface Guidelines und testet die echte App mit Playwright",
        ],
      },
      lean: {
        title: "Schlanker Code",
        description: "Verhindert Over-Engineering: die einfachste funktionierende Änderung in kleinen Schritten.",
        benefits: [
          "Die kleinste Änderung, die die Aufgabe löst, ohne spekulative Abstraktionen",
          "Liefert in dünnen, überprüfbaren Schritten statt eines riesigen Diffs",
          "Reviewt und vereinfacht Code, ohne sein Verhalten zu ändern",
        ],
      },
      ml: {
        title: "ML mit Hugging Face",
        description: "Hub-Operationen, Datensätze, Modelltraining und GPU-Speicherabschätzung.",
        benefits: [
          "Modelle, Datasets und Spaces im Hub mit der hf-CLI verwalten",
          "Datasets über die Dataset Viewer API erkunden, durchsuchen und filtern",
          "Mit TRL nachtrainieren (SFT, DPO, GRPO) und den GPU-Speicherbedarf eines Modells schätzen",
        ],
      },
      shortform: {
        title: "Kurzvideo & Social",
        description: "Trendrecherche, Kurzvideo-Skripte, Anzeigen-Hooks und Captions ohne KI-Klang.",
        benefits: [
          "Findet, worüber gerade auf Reddit, X, YouTube und TikTok gesprochen wird, bevor du etwas erstellst",
          "Kurzvideo-Skripte, Karussells, Threads und Posting-Kalender pro Plattform",
          "Hooks und Blickwinkel für TikTok- und Meta-Anzeigen, plus welcher Videoansatz passt: KI-Avatar, generiert oder Remotion",
          "Entfernt KI-Merkmale aus Captions und Skripten, damit sie nach dir klingen",
        ],
      },
      growth: {
        title: "Marketing & SEO-Wachstum",
        description: "Copywriting, SEO und KI-Suche, Conversion und Launches.",
        benefits: [
          "Seitentexte und Headlines mit Aussagen, die du belegen kannst",
          "Diagnostiziert SEO-Probleme (Indexierung, Core Web Vitals) und wie du in ChatGPT und AI Overviews zitiert wirst",
          "Findet, warum eine Seite nicht konvertiert und was zuerst zu ändern ist",
          "Launch-Pläne und Checklisten für Product Hunt, Betas und Wartelisten",
        ],
      },
    },
    listLabel: "Verfügbare Skills",
    searchLabel: "Skills durchsuchen",
    searchPlaceholder: "Skills suchen (z. B. debugging, react, pdf)",
    descriptionNote: "Die Beschreibungen sind aus der SKILL.md des jeweiligen Skills übersetzt.",
    noResults: "Keine Skills passen zu deiner Suche.",
    skillCount: "{count} Skills",
    selectPack: "Alle auswählen",
    clearPack: "Alle abwählen",
    viewPack: "Über dieses Paket",
    viewSource: "{name} auf GitHub ansehen",
    selectedCount: "{count} ausgewählt",
    clearAll: "Zurücksetzen",
    shareLink: "Link kopieren",
    removeSkill: "{name} entfernen",
    agentLabel: "Agent",
    otherAgents: "Andere Agenten",
    scopeLabel: "Installieren für",
    scopeProject: "Dieses Projekt",
    scopeGlobal: "Alle Projekte",
    promptTab: "Agent-Prompt",
    commandTab: "Terminal-Befehl",
    promptHint: "In deinen Agenten einfügen – er installiert die Skills selbst.",
    commandHint: "Im Projektordner ausführen (Node.js 22.20+).",
    emptySelection: "Wähle links Skills aus oder starte mit einem Set.",
    copy: "Kopieren",
    copied: "Kopiert!",
    jumpToOutput: "Prompt für {count} Skills",
    presetDetails: "Details",
    benefitsLabel: "Was es bringt",
    includedLabel: "Enthaltene Skills",
    packGuide: {
      title: "{name}-Leitfaden: für wen es passt und womit du anfängst",
      bestForHeading: "Für wen es passt",
      startWithHeading: "Damit fängst du an",
      openInBuilder: "Im Skill Builder öffnen",
      beforeInstallHeading: "Vor der Installation",
      allSkillsHeading: "Alle {count} Skills",
      projectLink: "Projektübersicht, Lizenz und Links",
      guidesHeading: "Leitfäden zu den Skill-Paketen",
    },
    setups: {
      heading: "Setups bekannter Entwickler",
      intro: "Die Claude-Code-Setups, die diese Leute täglich nutzen, als Open Source. Jedes wird komplett mit seinem offiziellen Befehl installiert.",
      installLabel: "In Claude Code installieren",
      installHint: "Zeilen mit / am Anfang laufen in Claude Code, der Rest im Terminal. Voraussetzungen und andere Agents stehen in der README.",
      items: {
        ecc: {
          credential: "Gewinner des Anthropic x Forum Ventures Hackathons (Sep. 2025)",
          summary: "ECC (Everything Claude Code): ein komplettes Agent-Harness aus Agents, Skills, Hooks, Regeln und Memory.",
          strengths: [
            "Über 70 Agents und 300 Skills für Planung, Review, Security und mehr in einer Installation",
            "Verankert den Ablauf Planen → Testen → Implementieren → Review → Verifizieren in jeder Aufgabe",
            "AgentShield scannt Prompts, Hooks, MCP-Konfiguration und Secrets",
          ],
        },
        gstack: {
          credential: "President & CEO von Y Combinator",
          summary: "gstack: Slash-Befehle, die wie ein virtuelles Engineering-Team arbeiten.",
          strengths: [
            "Rollen für CEO, Designer, Eng Manager, QA, Security und Release als Slash-Befehle",
            "/review findet Bugs, die die CI bestehen, aber in Produktion brechen",
            "/qa öffnet einen echten Browser, um Bugs zu reproduzieren und zu beheben",
          ],
        },
        mattpocock: {
          credential: "TypeScript-Lehrer, Macher von Total TypeScript (ex-Vercel)",
          summary: "Skills for Real Engineers: kleine, kombinierbare Skills direkt aus seinem .agents-Ordner.",
          strengths: [
            "/grill-me lässt den Agenten vor dem Bauen nachfragen, damit er versteht, was du willst",
            "/grill-with-docs baut ein Projekt-Glossar, das Geschwätzigkeit und Tokens spart",
            "/tdd und /diagnosing-bugs erzwingen Red-Green-Refactor und schrittweises Debugging",
          ],
        },
        superpowers: {
          credential: "Macher von Superpowers, Prime Radiant",
          summary: "Superpowers: eine vollständige Entwicklungsmethodik aus kombinierbaren Skills.",
          strengths: [
            "Fragt, was du wirklich baust, und zeigt die Spezifikation in kurzen, lesbaren Häppchen",
            "Plant mit echtem Red/Green-TDD, YAGNI und DRY",
            "Subagent-getriebene Entwicklung arbeitet den Plan stundenlang selbstständig ab",
          ],
        },
        addy: {
          credential: "Autor von Learning JavaScript Design Patterns; leitete bei Google die Chrome Developer Experience",
          summary: "Agent Skills: produktionsreife Engineering-Skills für den ganzen Ablauf von der Spezifikation bis zum Release.",
          strengths: [
            "10 Slash-Befehle bilden den Ablauf ab: /spec, /plan, /build, /test, /review, /ship und mehr",
            "/build schreibt den Plan und setzt nach einer Freigabe jede Aufgabe testgetrieben um, mit einem Commit pro Aufgabe",
            "/webperf und /a11y prüfen Web-Performance und Barrierefreiheit",
          ],
        },
        "compound-engineering": {
          credential: "Compound Engineer bei Every, Co-Maintainer von Compound Engineering",
          summary: "Compound Engineering: ein Plugin mit 38 Skills rund um den Kreislauf Brainstorming → Plan → Umsetzung → Wissen sichern.",
          strengths: [
            "/ce-brainstorm und /ce-plan machen aus Anforderungen einen umsetzungsreifen Plan",
            "/ce-work setzt den Plan um, vereinfacht, prüft und committet, bevor der PR entsteht",
            "/ce-compound hält Erkenntnisse in docs/solutions/ fest, und der nächste /ce-plan liest sie wieder ein",
          ],
        },
        lifeos: {
          credential: "Sicherheitsforscher, Entwickler von Fabric",
          summary: "LifeOS: ein persönliches KI-Harness auf Basis von Claude Code, das dem Agenten deine Ziele, deinen Kontext und dein Gedächtnis gibt.",
          strengths: [
            "Dauerhaftes Gedächtnis für frühere Sitzungen, Entscheidungen und Erkenntnisse",
            "97 öffentliche Skills, von Recherche und Sicherheit bis zu Schreiben, Kunst und Video",
            "Der Installer führt Einstellungen zusammen statt sie zu überschreiben und lässt deinen USER/-Ordner unangetastet",
          ],
        },
        tstack: {
          credential: "CEO von Ping.gg, Entwickler des T3 Stack",
          summary: "tstack: die Agent-Skills, die Theo täglich nutzt, aufgeräumt für alle.",
          strengths: [
            "full-send bringt eine Änderung bis zum gemergten PR: Nachweis, Review, PR, Betreuung und Merge",
            "council lässt drei Modelle verschiedener Anbieter prüfen und wiederholt, bis sie sich einig sind",
            "takeover vollendet den PR, Branch oder Agent-Thread einer anderen Person und behält deren Credit bei",
          ],
        },
      },
    },
  },
  analyze: {
    pageTitle: "GitHub-Repository analysieren",
    pageDescription:
      "Füge ein öffentliches GitHub-Repository ein, um zu sehen, welche Open-Source-Projekte aus diesem Katalog es bereits nutzt und welche zu seinem Stack passen könnten.",
    inputLabel: "GitHub-Repository",
    inputPlaceholder: "github.com/owner/repo",
    submitLabel: "Analysieren",
    loading: "Wird analysiert…",
    errorInvalid: "Gib eine GitHub-Repository-URL oder owner/repo ein.",
    errorNotFound: "Repository nicht gefunden. Nur öffentliche Repositories können analysiert werden.",
    errorRateLimited:
      "Das GitHub-Anfragelimit für dein Netzwerk ist erreicht. Versuche es in ein paar Minuten erneut.",
    errorGeneric: "Dieses Repository konnte nicht analysiert werden. Versuche es erneut.",
    stackHeading: "Erkannter Stack",
    languageLabel: "Hauptsprache",
    frameworksLabel: "Frameworks",
    dependenciesLabel: "{count} Abhängigkeiten in {files}",
    noManifests:
      "Im Stammverzeichnis des Repositorys wurde keine unterstützte Abhängigkeitsdatei (package.json, requirements.txt, pyproject.toml, go.mod, Cargo.toml) gefunden.",
    usedHeading: "Nutzt bereits aus diesem Katalog",
    usedEmpty: "In den Abhängigkeiten dieses Repositorys wurden keine Projekte aus diesem Katalog gefunden.",
    matchedVia: "über {package}",
    recommendHeading: "Könnte zu diesem Projekt passen",
    recommendReason: "Als {ecosystem}-Paket installierbar · kein {category}-Projekt in diesem Repository erkannt",
    recommendEmpty: "Keine Empfehlungen – dieses Repository deckt die geprüften Kategorien bereits ab.",
    limitationNote:
      "Es werden nur Abhängigkeitsdateien im Stammverzeichnis gelesen, daher können Monorepos unvollständige Ergebnisse zeigen. Empfehlungen decken nur Authentifizierung, Testing, Monitoring, Analytics und Suche ab.",
  },
  projectDetail: {
    overviewHeading: "Überblick",
    whyHeading: "Warum es in diesem Katalog steht",
    descriptionLabel: "Beschreibung",
    catalogRatingLabel: "Katalog-Bewertung",
    githubButton: "GitHub",
    websiteButton: "Website",
    documentationButton: "Dokumentation",
    categoriesLabel: "Kategorien",
    keywordsLabel: "Schlagwörter",
    languagesLabel: "Sprachen",
    licenseLabel: "Lizenz",
    relatedProjects: "Ähnliche Projekte",
    spottedError: "Einen Fehler entdeckt? ",
    suggestEditLink: "Änderung auf GitHub vorschlagen",
    suggestEditSuffix: ".",
  },
  productionReadiness: {
    foundational: "Grundlegend etabliert",
    mature: "Ausgereift",
    emerging: "Aufstrebend",
    experimental: "Experimentell",
  },
  governance: {
    foundation: "Stiftungsgeführt",
    "vendor-backed": "Herstellergestützt",
    community: "Community-getrieben",
    unknown: "Governance nicht bewertet",
  },
  about: {
    title: "Über FindOpenSource",
    intro:
      "Die meisten Open-Source-Verzeichnisse gehen davon aus, dass du den Namen des gesuchten Projekts bereits kennst. FindOpenSource stellt eine andere Frage:",
    questionQuote: "Welches Open-Source-Projekt kann ich nutzen, um diese Funktion zu bauen?",
    paragraph2:
      "Suche nach dem, was du bauen möchtest – Authentifizierung, eine Chat-Funktion, ein CMS, eine Vektordatenbank – und erhalte eine kuratierte Liste passender Open-Source-Projekte mit genug Informationen, um sie schnell zu bewerten und zu vergleichen.",
    howItWorksHeading: "So funktioniert's",
    howItWorksBody:
      "FindOpenSource ist ein vollständig statisches Open-Source-Verzeichnis. Es gibt kein Login, keine Datenbank und keinen eigenen Backend-Dienst – jedes Projekt ist eine einfache JSON-Datei, die per GitHub Pull Request geprüft und gemergt wird. Das hält das Projekt einfach, transparent und leicht zugänglich für Beiträge.",
    contributingHeading: "Mitmachen",
    contributingBody: "Jeder kann ein Projekt per Pull Request hinzufügen. ",
    contributingLinkText: "Schau dir den Contribution Guide an",
    contributingLinkSuffix: ", um loszulegen.",
    supportHeading: "FindOpenSource unterstützen",
    supportBody:
      "FindOpenSource ist kostenlos nutzbar und wird es auch bleiben. Wenn es dir geholfen hat, das richtige Projekt zu finden, kannst du den Betrieb auf ",
    supportCta: "GitHub Sponsors",
    supportBodySuffix: " unterstützen.",
  },
  contribute: {
    title: "Ein Projekt beitragen",
    intro:
      "FindOpenSource wird von der Community gepflegt. Jeder kann über einen GitHub Pull Request ein neues Open-Source-Projekt hinzufügen – dafür ist nicht mehr als das Bearbeiten einer JSON-Datei nötig.",
    steps: [
      {
        title: "Repository forken",
        description: "Forke FindOpenSource auf GitHub und klone es lokal.",
      },
      {
        title: "Projektdatei hinzufügen",
        description: "Erstelle eine neue JSON-Datei in data/projects/, benannt nach dem Slug deines Projekts.",
      },
      {
        title: "Angaben ausfüllen",
        description: "Füge Projektname, Beschreibung, GitHub-Repository, Kategorien, Schlagwörter und Lizenz hinzu.",
      },
      {
        title: "Validieren",
        description: "Führe lokal npm run validate aus, um sicherzustellen, dass die Datei alle Prüfungen besteht.",
      },
      {
        title: "Pull Request öffnen",
        description: "Reiche einen Pull Request ein. GitHub Actions validiert ihn automatisch.",
      },
    ],
    readContributing: "CONTRIBUTING.md lesen",
    suggestViaIssue: "Projekt per Issue vorschlagen",
    preferNotToEdit: "Möchtest du keinen Code bearbeiten? Eröffne ein ",
    issueLinkText: "Issue",
    preferNotToEditSuffix: ", und jemand hilft dir beim Hinzufügen.",
  },
  notFound: {
    title: "Seite nicht gefunden",
    description: "Die gesuchte Seite existiert nicht oder wurde möglicherweise verschoben.",
    backHome: "Zurück zur Startseite",
  },
  support: {
    title: "FindOpenSource unterstützen",
    metaDescription:
      "Unterstütze FindOpenSource auf GitHub Sponsors und hilf, die laufende Projektkuratierung, Suchverbesserungen und mehrsprachige Inhalte zu finanzieren.",
    intro:
      "FindOpenSource hilft Entwicklern, Open-Source-Projekte anhand des Problems zu finden, das sie lösen – nicht nur anhand des Namens. Es ist ein kostenloses, von der Community kuratiertes Verzeichnis ohne Login und ohne störende Werbung.",
    whyHeading: "Warum Unterstützung hilft",
    whyIntro: "Deine Unterstützung fließt in die laufende Arbeit am Betrieb von FindOpenSource, darunter:",
    whyItems: [
      "Projektdaten korrekt und aktuell halten",
      "Neue Open-Source-Projekte zum Katalog hinzufügen",
      "Die Such-Taxonomie über mehrere Sprachen hinweg verbessern",
      "Mehrsprachige Inhalte erweitern und verfeinern",
      "Allgemeine Wartung der Website",
      "Performance- und SEO-Verbesserungen",
    ],
    howHeading: "So kannst du unterstützen",
    howBody:
      "FindOpenSource wickelt Zahlungen nicht selbst ab. Die Unterstützung des Projekts erfolgt über GitHub Sponsors, die offizielle Sponsoring-Plattform von GitHub – der Button unten führt dich zur GitHub-Sponsors-Seite.",
    ctaLabel: "Auf GitHub Sponsors unterstützen",
    ctaAriaLabel: "FindOpenSource auf GitHub Sponsors unterstützen (öffnet in einem neuen Tab)",
  },
  privacy: {
    title: "Datenschutzerklärung",
    metaDescription: "Wie FindOpenSource mit Informationen, Cookies, Diensten Dritter und externen Links umgeht.",
    lastUpdated: "Zuletzt aktualisiert: 13. November 2026",
    sections: [
      {
        heading: "Einleitung",
        paragraphs: [
          "FindOpenSource (FindOpenSource, wir) ist ein kostenloses, von der Community gepflegtes Verzeichnis, das dir hilft, Open-Source-Projekte anhand des Problems zu finden, das sie lösen. Diese Datenschutzerklärung erläutert, welche Informationen bei der Nutzung dieser Website eine Rolle spielen und wie damit umgegangen wird.",
          "FindOpenSource ist selbst ein Open-Source-Projekt. Der gesamte Code, einschließlich dieser Erklärung, ist öffentlich auf GitHub verfügbar.",
        ],
      },
      {
        heading: "Informationen, die wir erheben",
        paragraphs: [
          "Für die Nutzung von FindOpenSource ist kein Konto, kein Login und keine Registrierung erforderlich. Wir betreiben auch keine Datenbank oder einen Backend-Dienst — die gesamte Website besteht aus statischen Dateien.",
          "Wir bitten dich an keiner Stelle der Website darum, personenbezogene Daten wie Namen, E-Mail-Adressen oder Zahlungsinformationen anzugeben.",
        ],
      },
      {
        heading: "Wie wir Informationen verwenden",
        paragraphs: [
          "Da FindOpenSource über die Website selbst keine personenbezogenen Daten erhebt, gibt es keine von Nutzern übermittelten Daten, die wir verwenden, verkaufen oder weitergeben könnten.",
        ],
      },
      {
        heading: "Suchanfragen und Nutzungsinformationen",
        paragraphs: [
          "Wenn du auf FindOpenSource suchst, steht deine Suchanfrage in der Seiten-URL (zum Beispiel /search?q=database) und wird in deinem Browser mit dem Projektkatalog der Website abgeglichen. FindOpenSource speichert deine Suchanfragen in keiner eigenen Datenbank. Da die Anfrage aber Teil der Seitenadresse ist, kann Google Analytics sie zusammen mit den anderen von dir besuchten Seiten erfassen (siehe unten).",
          "Wie praktisch jede Website kann die zugrunde liegende Hosting-Infrastruktur automatisch grundlegende technische Anfrageinformationen (wie IP-Adresse, Browsertyp und Zeitstempel der Anfrage) aus Sicherheits- und Betriebsgründen erfassen. Dies ist ein Standardverhalten von Webservern und wird nicht separat vom Anwendungscode von FindOpenSource erhoben oder verarbeitet.",
        ],
      },
      {
        heading: "Cookies, Werbung und Analyse",
        paragraphs: [
          "FindOpenSource setzt keine eigenen Cookies. Die Website nutzt jedoch zwei Google-Dienste, die Cookies und ähnliche Kennungen in deinem Browser speichern: Google Analytics, um zu verstehen, wie viele Menschen die Website besuchen und welche Seiten sie nutzen, und Google AdSense, um Anzeigen auszuliefern.",
          "Drittanbieter, einschließlich Google, verwenden Cookies, um Anzeigen auf Grundlage deiner früheren Besuche auf dieser oder anderen Websites auszuliefern. Mithilfe von Werbe-Cookies können Google und seine Partner dir Anzeigen auf Grundlage deiner Besuche auf dieser und/oder anderen Websites im Internet präsentieren. Wie Google Informationen von Websites verwendet, die seine Dienste nutzen, wird unter https://policies.google.com/technologies/partner-sites erläutert.",
          "Du kannst personalisierte Werbung in den Google-Anzeigeneinstellungen (https://adssettings.google.com) deaktivieren oder die Verwendung von Cookies für personalisierte Werbung durch einige Drittanbieter unter https://www.aboutads.info/choices ablehnen. Mit dem Browser-Add-on unter https://tools.google.com/dlpage/gaoptout kannst du die Datenerfassung durch Google Analytics verhindern; außerdem kannst du Cookies in deinen Browsereinstellungen blockieren oder löschen.",
        ],
      },
      {
        heading: "Dienste Dritter",
        paragraphs: [
          "Diese Website verlinkt auf Dienste Dritter, darunter GitHub (für den Quellcode des Projekts, Issues und Pull Requests) und GitHub Sponsors (für den optionalen Support-Link, sofern konfiguriert). Diese Dienste haben eigene Datenschutzerklärungen, und deine Interaktionen mit ihnen unterliegen deren Richtlinien, nicht dieser hier.",
          "Die Website wird auf der Infrastruktur eines Drittanbieters für Hosting betrieben, der im Rahmen der Bereitstellung der Website standardmäßige technische Anfragedaten verarbeiten kann.",
        ],
      },
      {
        heading: "Externe Links",
        paragraphs: [
          "Projektseiten verlinken auf externe Ressourcen wie GitHub-Repositories, offizielle Projektwebsites und Dokumentationen. Diese werden von den jeweiligen Open-Source-Projekten oder Organisationen betrieben, nicht von FindOpenSource. Wir sind nicht verantwortlich für die Inhalte oder Datenschutzpraktiken externer Websites und empfehlen dir, deren Richtlinien direkt zu prüfen.",
        ],
      },
      {
        heading: "Informationen zu Open-Source-Projekten",
        paragraphs: [
          "Die auf FindOpenSource angezeigten Projektnamen, Beschreibungen, Repository-Links und weiteren Details stammen aus öffentlich verfügbaren Informationen über das jeweilige Open-Source-Projekt und werden von der Community über GitHub Pull Requests gepflegt. Diese Informationen betreffen die Projekte selbst, nicht dich als Besucher.",
        ],
      },
      {
        heading: "Datenspeicherung",
        paragraphs: [
          "Da FindOpenSource über die Website keine personenbezogenen Daten erhebt, gibt es keine eigene Aufbewahrungsfrist für Nutzerdaten. Über Cookies von Google Analytics und AdSense erhobene Daten werden nach den Richtlinien von Google aufbewahrt, technische Protokolle der Hosting-Infrastruktur nach den Praktiken des jeweiligen Anbieters – beides außerhalb der Kontrolle von FindOpenSource.",
        ],
      },
      {
        heading: "Datensicherheit",
        paragraphs: [
          "FindOpenSource ist eine statische Website ohne Datenbank, ohne Nutzerkonten und ohne Formulare, die personenbezogene Daten erfassen — dieses Design begrenzt von vornherein, welche Besucherinformationen überhaupt offengelegt werden könnten.",
        ],
      },
      {
        heading: "Deine Datenschutzrechte",
        paragraphs: [
          "Je nachdem, wo du lebst, kannst du nach geltendem Datenschutzrecht Rechte haben, etwa das Recht zu erfahren, welche Informationen über dich erhoben werden, oder deren Löschung zu verlangen. Da FindOpenSource über die Website selbst wissentlich keine personenbezogenen Daten erhebt, liegen für eine solche Anfrage in der Regel keine personenbezogenen Daten vor. Bei Fragen oder Bedenken zum Datenschutz kannst du uns über die Kontaktseite erreichen.",
        ],
      },
      {
        heading: "Internationale Nutzer",
        paragraphs: [
          "FindOpenSource ist auf Englisch, vereinfachtem Chinesisch, Japanisch, Koreanisch, Spanisch und Deutsch verfügbar und wird von Nutzern aus vielen Ländern besucht. Diese Erklärung beschreibt unsere Praktiken allgemein; sie ersetzt keine Rechtsberatung zu deiner spezifischen Rechtsordnung, und FindOpenSource behauptet keine Zertifizierung nach einem bestimmten Datenschutzrahmen.",
        ],
      },
      {
        heading: "Datenschutz von Kindern",
        paragraphs: [
          "FindOpenSource richtet sich nicht an Kinder, und wir erheben wissentlich keine personenbezogenen Daten von Kindern. Solltest du glauben, dass ein Kind über diese Website personenbezogene Daten übermittelt hat, kontaktiere uns bitte, damit wir dies klären können.",
        ],
      },
      {
        heading: "Änderungen dieser Datenschutzerklärung",
        paragraphs: [
          "Wir können diese Erklärung im Zuge der Weiterentwicklung der Website aktualisieren. Das Datum „Zuletzt aktualisiert“ oben auf dieser Seite gibt die letzte Überarbeitung an.",
        ],
      },
      {
        heading: "Kontakt",
        paragraphs: [
          "Fragen zu dieser Datenschutzerklärung kannst du über unsere Kontaktseite senden, die erklärt, wie du uns über GitHub erreichen kannst.",
        ],
      },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    metaDescription: "Die Bedingungen, die für die Nutzung des Open-Source-Verzeichnisses von FindOpenSource gelten.",
    lastUpdated: "Zuletzt aktualisiert: 15. September 2026",
    sections: [
      {
        heading: "Annahme der Bedingungen",
        paragraphs: ["Durch die Nutzung von FindOpenSource stimmst du diesen Nutzungsbedingungen zu. Wenn du nicht einverstanden bist, nutze die Website bitte nicht."],
      },
      {
        heading: "Über FindOpenSource",
        paragraphs: [
          "FindOpenSource ist ein kostenloses, von der Community gepflegtes Verzeichnis und Suchwerkzeug, um Open-Source-Projekte anhand der Funktion oder des Problems zu finden, das sie lösen. Es handelt sich um eine statische Website ohne Nutzerkonten, ohne Login und ohne Backend-Datenbank.",
        ],
      },
      {
        heading: "Verzeichnis- und Projektinformationen",
        paragraphs: [
          "Projekteinträge auf FindOpenSource — einschließlich Namen, Beschreibungen, Kategorien, Schlagwörtern und Links — werden von der Community gepflegt und über GitHub Pull Requests geprüft. Wir bemühen uns um Genauigkeit, dennoch können diese Informationen unvollständig, veraltet sein oder Fehler enthalten. Überprüfe Details stets im Repository des jeweiligen Projekts und in dessen offizieller Dokumentation, bevor du dich darauf verlässt.",
        ],
      },
      {
        heading: "Externe Websites und Inhalte Dritter",
        paragraphs: [
          "FindOpenSource verlinkt auf externe Websites, darunter GitHub-Repositories, offizielle Projektseiten und Dokumentationen, die unabhängig von den jeweiligen Maintainern oder Organisationen betrieben werden. Wir kontrollieren, befürworten oder verantworten weder Inhalt, Verfügbarkeit noch Praktiken externer Websites.",
        ],
      },
      {
        heading: "Open-Source-Lizenzen",
        paragraphs: [
          "FindOpenSource besitzt, lizenziert oder gewährt keinerlei Rechte an den im Verzeichnis aufgeführten Open-Source-Projekten. Jedes Projekt gehört den jeweiligen Autoren oder Organisationen und ist unter der auf seinem Eintrag angezeigten Lizenz lizenziert. Prüfe vor der Nutzung eines gelisteten Projekts dessen tatsächliche Lizenz und offizielles Repository, um die geltenden Bedingungen zu bestätigen.",
        ],
      },
      {
        heading: "Genauigkeit und Verfügbarkeit",
        paragraphs: [
          "FindOpenSource wird ohne jegliche Gewähr (wie besehen und nach Verfügbarkeit) bereitgestellt. Wir garantieren nicht, dass die Website oder darin enthaltene Projektinformationen vollständig, korrekt, unterbrechungsfrei oder fehlerfrei sind.",
        ],
      },
      {
        heading: "Beiträge von Nutzern",
        paragraphs: [
          "Jeder kann Ergänzungen oder Korrekturen zum Projektkatalog vorschlagen, indem er auf GitHub einen Pull Request oder ein Issue eröffnet, wie auf der Mitmachen-Seite beschrieben. Beiträge werden vor dem Merge von Maintainern geprüft, und wir garantieren nicht, dass ein bestimmter Beitrag angenommen wird oder innerhalb eines bestimmten Zeitraums angenommen wird.",
        ],
      },
      {
        heading: "Geistiges Eigentum",
        paragraphs: [
          "Der Code und die Website von FindOpenSource sind unter der MIT-Lizenz quelloffen und auf GitHub verfügbar. Im Verzeichnis genannte Projektnamen, Logos, Marken und Software gehören ihren jeweiligen Eigentümern und werden ausschließlich zu Identifikationszwecken verwendet; die Aufnahme eines Projekts impliziert keine Empfehlung durch oder Verbindung zu dessen Eigentümern.",
        ],
      },
      {
        heading: "Verbotene Nutzung",
        paragraphs: [
          "Du verpflichtest dich, FindOpenSource nicht zu missbrauchen — zum Beispiel durch den Versuch, die Website zu stören, sie auf eine Weise auszulesen, die den Dienst für andere beeinträchtigt, oder sie zur Verbreitung rechtswidriger oder schädlicher Inhalte zu nutzen.",
        ],
      },
      {
        heading: "Haftungsausschluss",
        paragraphs: [
          "FindOpenSource gibt keine ausdrücklichen oder stillschweigenden Zusicherungen über die Website oder die verlinkten Open-Source-Projekte ab, einschließlich jeglicher Zusicherung der Marktgängigkeit, Eignung für einen bestimmten Zweck oder Nichtverletzung von Rechten.",
        ],
      },
      {
        heading: "Haftungsbeschränkung",
        paragraphs: [
          "Im gesetzlich zulässigen Umfang haften FindOpenSource und seine Mitwirkenden nicht für Schäden, die aus der Nutzung der Website oder dem Vertrauen auf darauf gefundene Informationen entstehen, einschließlich Problemen mit verlinkten Projekten oder Websites Dritter.",
        ],
      },
      {
        heading: "Änderungen dieser Bedingungen",
        paragraphs: [
          "Wir können diese Nutzungsbedingungen im Zuge der Weiterentwicklung der Website aktualisieren. Das Datum „Zuletzt aktualisiert“ oben auf dieser Seite gibt die letzte Überarbeitung an. Die fortgesetzte Nutzung der Website nach Inkrafttreten von Änderungen gilt als Zustimmung zu den aktualisierten Bedingungen.",
        ],
      },
      {
        heading: "Kontakt",
        paragraphs: ["Fragen zu diesen Nutzungsbedingungen kannst du über unsere Kontaktseite senden."],
      },
    ],
  },
  contact: {
    title: "Kontakt",
    metaDescription: "So erreichst du FindOpenSource bei Korrekturen, Lizenzfragen oder allgemeinem Feedback.",
    intro:
      "FindOpenSource ist ein von der Community gepflegtes Projekt ohne eigenes Support-Team, aber wir freuen uns, von dir zu hören. Der beste Weg, uns zu erreichen, ist über GitHub.",
    reasonsHeading: "Gute Gründe, uns zu kontaktieren",
    reasons: [
      "Die Informationen zu einem Projekt sind veraltet, falsch oder fehlen",
      "Ein Link ist defekt",
      "Bedenken zu Lizenz oder Eigentümerschaft eines gelisteten Projekts",
      "Eine Bitte, einen Projekteintrag zu aktualisieren oder zu entfernen",
      "Eine Frage zum Mitmachen im Verzeichnis",
      "Eine Frage zum Datenschutz",
      "Allgemeines Feedback zur Website",
    ],
    howHeading: "So erreichst du uns",
    howBody: "Der schnellste Weg, FindOpenSource zu erreichen, ist ein Issue auf GitHub zu eröffnen. Es geht direkt an die Personen, die das Projekt pflegen.",
    ctaLabel: "Issue auf GitHub eröffnen",
  },
};

export default dictionary;
