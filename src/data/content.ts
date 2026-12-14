/**
 * Single source of truth for every piece of content on the site, in two languages.
 * Everything here traces back to the résumé — nothing is invented.
 * Star counts and PR states are as stated in the résumé (see STAR_DATA_ASOF).
 *
 * `en` is the default language. In English the name is shown Western-order
 * (given name first, surname last) — see `profile.name` / `profile.nameLatin`.
 */

export type Lang = 'en' | 'zh'

export const STAR_DATA_ASOF = '2026.08'

/* ── Shared types ───────────────────────────────────────── */

export interface TimelineItem {
  year: string
  period: string
  org: string
  role: string
  detail: string[]
  keywords: string[]
}

export type DiagramKind = 'unified' | 'p5rl' | 'cat' | null

export interface Project {
  id: string
  title: string
  org: string
  period: string
  /** One line. What it is, why it exists. */
  lede: string
  /** What I personally built. */
  contributions: { label: string; text: string }[]
  stack: string[]
  evidence?: {
    caption: string
    columns: [string, string]
    rows: [string, string][]
  }
  outcome?: string
  link?: string
  diagram: DiagramKind
}

export interface Contribution {
  project: string
  stars?: string
  status: string
  /** Whether the PR has been merged (drives the "merged" badge styling). */
  merged: boolean
  period: string
  summary: string
  points: string[]
  /** Only figures literally stated in the résumé. Absent where none exist. */
  stats?: { value: string; label: string }[]
  links: { label: string; href: string }[]
}

export interface Interest {
  index: string
  title: string
  /** Small uppercase subtitle. Empty in English (the title is already English). */
  titleEn: string
  build: string
  study: string
  care: string
}

export interface StackGroup {
  label: string
  title: string
  items: string[]
}

export interface NavItem {
  id: string
  label: string
}

/* ── Architecture-diagram strings ──────────────────────── */

export interface UnifiedDiagram {
  aria: string
  inputs: string[]
  hetero: string
  unify: string
  unifySub: string
  transformerNote: string
  e2e: string
  e2eSub: string
  kv: string
  mixedParam: string
}

export interface P5RLDiagram {
  aria: string
  main: string
  behaviorSeq: string
  p5: string
  p5Sub: string
  candidates: string
  topk: string
  random: string
  replaceBeam: string
  policy: string
  policySub: string
  drive: string
  memory: string
  memorySub: string
  embed: string
  embedSub: string
  stages: string
}

export interface CatDiagram {
  aria: string
  policy: string
  bt: string
  text: string
  state: string
  tfFilm: string
  tfFilmSub: string
  intents: string
  btEngine: string
  atomic: string
  atomicSub: string
  llm: string
  llmSub: string
  monologue: string
  monologueSub: string
  personality: string
  memory: string
}

export interface Ui {
  skipToContent: string
  navAriaLabel: string
  menu: string
  close: string
  heroSub: string
  contactHeading: [string, string]
  contactIntro: string
  loading: string
  copy: string
  copied: string
  openSourceIntro: string
  starAsOf: string
  researchIntro: string
  researchRows: { build: string; study: string; care: string }
  swipeHint: string
  resumeLink: string
  projectLink: string
  visitorUnavailable: string
  headings: {
    about: string
    experience: string
    projects: string
    openSource: string
    research: string
    stack: string
  }
  systemNodes: [string, string, string, string]
  systemAria: string
}

export interface Content {
  profile: {
    name: string
    nameLatin: string
    focus: string[]
    thesis: string
    github: string
    githubHandle: string
  }
  about: { meta: string[]; paragraphs: string[] }
  publication: {
    heading: string
    title: string
    authors: string
    status: string
    summary: string
    contribution: string
    href: string
  }
  timeline: TimelineItem[]
  featuredProjects: Project[]
  secondaryProjects: Project[]
  contributions: Contribution[]
  interests: Interest[]
  stack: StackGroup[]
  navItems: NavItem[]
  ui: Ui
  diagrams: { unified: UnifiedDiagram; p5rl: P5RLDiagram; cat: CatDiagram }
}

/** Split so naive scrapers can't lift it from the static HTML. */
export const emailParts = { user: '2208499028', domain: 'qq.com' } as const
export const email = () => `${emailParts.user}@${emailParts.domain}`

/* ── English (default) ─────────────────────────────────── */

export const en: Content = {
  profile: {
    name: 'Zheng Xu',
    nameLatin: 'Zheng Xu',
    focus: ['AI Applications', 'LLM Agents', 'Engineering Reliability'],
    thesis:
      'AI application developer focused on reliable agents in real business workflows.',
    github: 'https://github.com/returnSGD',
    githubHandle: 'returnSGD',
  },

  about: {
    meta: [
      'University of Jinan · Data Science & Big Data Technology',
      'Institute of Automation, Chinese Academy of Sciences · In progress',
      'Beijing Caiduodui Information Technology Co., Ltd. (TTC) · HR Agent Intern',
    ],
    paragraphs: [
      'I study Data Science & Big Data Technology at the University of Jinan. I want to turn practical experience into reusable tools and methods: a streaming bug fix, for example, became a shared reader and boundary-case tests. Recommendation and reinforcement-learning experiments are another way I investigate decisions under limited information.',
      'At the Institute of Automation, Chinese Academy of Sciences, I work on LLM agent safety and AI-assisted peer review. My work includes configurable benchmark tooling, dataset verification across 14 public datasets, and a proposed approach to identifying reviewer expertise gaps and generating targeted learning materials.',
      'At TTC, I build Feishu-based HR agents for document stamping, scoped HR/finance queries, and onboarding orchestration. I also contribute to open-source projects including LightRAG, n8n, and TensorTrade; a LightRAG refactor added 973 test lines while removing 290 lines of duplicated logic.',
    ],
  },

  publication: {
    heading: 'Research paper',
    title: 'Can Agents Truly Forget? Explore Machine Unlearning for LLM Agents',
    authors: 'Junkai Lin · Ge Xu · Zheng Xu · Junkai Chen · Xiangyuan Lan',
    status: 'arXiv preprint · 2026.10 · 2610.17659',
    summary: 'The paper studies agent unlearning through AUBench, considering parametric knowledge, persistent memory and tool-accessible information.',
    contribution: 'Co-author; my primary contribution was benchmark evaluation.',
    href: 'https://arxiv.org/abs/2610.17659',
  },

  timeline: [
    {
      year: '2026',
      period: '2026.09 — Present',
      org: 'Beijing Caiduodui Information Technology Co., Ltd. (TTC)',
      role: 'Functional Support Center - HR Department - Headquarters HR · Agent Productivity Tool Development Intern',
      detail: [
        'Built a single-seal document stamping agent inside the Feishu ecosystem: a colleague raises a request in Feishu, the agent parses document type / employee ID / seal, Feishu HR pulls the data, the service renders the PDF locally and Fadada applies the authorized auto-seal, then the sealed file and a ledger entry land back in a Feishu Bitable — the loop closes entirely within Feishu. "Preview-confirm + SHA-256 hash locking" and idempotent de-duplication turn irreversible stamping into an auditable act.',
        'Built an HR/finance query bot as a Feishu self-built app: it resolves the roster by name or employee ID and answers salary, bonus, annual-cost and team-summary queries; permissions are enforced in code as "role + scope" (HR > team lead > OP lead > BP > employee), so an employee sees only their own record; added LLM intent parsing with chain-of-thought, conversation memory with coreference resolution, a safe expression calculator, and full audit logging.',
        'Completed the M1 NestJS backend: Feishu authentication, approval-webhook verification and decryption, and field parsing. Recruiting, HR, contract and health-check integrations remain adapter interfaces, rather than a fully automated onboarding flow.',
      ],
      keywords: ['Feishu Open Platform', 'LLM Agent', 'E-signature', 'Role/Scope Permissions', 'NestJS Orchestration', 'Idempotency & Audit'],
    },
    {
      year: '2026',
      period: '2026.07 — Present',
      org: 'Institute of Automation, Chinese Academy of Sciences',
      role: 'MAIS State Key Laboratory of Multimodal Artificial Intelligence Systems · Remote Research Intern',
      detail: [
        'Independently responsible for literature review, benchmark evaluation, and the exploration and discussion of research directions, participating fully in group meetings and the entire research process. Systematically mapped the attack and defense landscape for LLM agents, including prompt injection, memory poisoning, backdoor attacks and representation steering. Also responsible for the agent-capability benchmark: studied technical reports such as Qwen3 and Llama3.1, aggregated mainstream agent evaluation datasets, and wrote configurable evaluation scripts to produce assessment results.',
      ],
      keywords: ['LLM Agent Safety', 'AUBench Evaluation', 'AI-assisted Peer Review', 'Knowledge Graph'],
    },
    {
      year: '2024',
      period: '2024.09 — 2028.06',
      org: 'University of Jinan',
      role: 'Data Science & Big Data Technology · Undergraduate',
      detail: [
        'Outside of coursework, most of my time goes to recommendation algorithms, reinforcement learning and LLM applications. Mathematical modeling and algorithm competitions built my foundation in statistical modeling and engineering implementation.',
      ],
      keywords: ['Data Science', 'Statistical Modeling', 'Algorithm Competitions'],
    },
  ],

  featuredProjects: [
    {
      id: 'stamp-agent',
      title: 'Feishu Document Stamping Assistant',
      org: 'TTC · HR Agent Engineering',
      period: '2026.09 — Present',
      lede: 'How do we ensure the document a colleague previews is the one that receives the seal? This agent connects Feishu requests, personnel data, PDF generation and Fadada stamping, with confirmation and audit records around the irreversible action.',
      contributions: [
        {
          label: 'Preview & confirm',
          text: 'Generate the document for preview and require confirmation before stamping. Use a SHA-256 lock to check that the file being stamped matches the confirmed file.'
        },
        {
          label: 'Repeat requests',
          text: 'Apply idempotency and duplicate-request checks around the stamping action, so retries do not simply repeat the write operation.'
        },
        {
          label: 'Audit trail',
          text: 'Return the sealed document to Feishu and record the operation in Bitable. Retain failed-operation records and a manual-review path.'
        }
      ],
      stack: [
        'Feishu Open Platform',
        'LLM Tool Calling',
        'Fadada',
        'SHA-256',
        'Idempotency & Audit'
      ],
      outcome: 'The model interprets requests; code enforces file identity, confirmation and duplicate-request checks.',
      diagram: null,
      evidence: {
        caption: 'Confirmation and execution checkpoints',
        columns: [
          'Stage',
          'Required evidence'
        ],
        rows: [
          [
            'Before stamping',
            'Document preview + explicit confirmation'
          ],
          [
            'At execution',
            'Confirmed file checked with SHA-256'
          ],
          [
            'After execution',
            'Sealed file + operation ledger / failure record'
          ]
        ]
      }
    },
    {
      id: 'lightrag-stream',
      title: 'Fixing LightRAG’s Stream Errors Reported as Authentication Failures',
      org: 'LightRAG · Merged PR #3269',
      period: '2026.06',
      lede: 'On the token-refresh retry path, stream-read errors were being classified as authentication failures. I separated stream handling from authentication handling and consolidated duplicated NDJSON readers.',
      contributions: [
        {
          label: 'Error boundary',
          text: 'Move retry-stream reading outside the authentication error handler and classify stream failures centrally, preserving the distinction between authentication and response-reading errors.'
        },
        {
          label: 'Boundary tests',
          text: 'Cover multibyte characters split across chunks, truncated JSON, forwarded errors and HTTP status codes with TypeScript and Python tests.'
        },
        {
          label: 'Shared mechanism',
          text: 'Extract a shared frontend reader and a backend stream-generator factory. The refactor added 973 test lines and removed 290 lines of duplicated logic.'
        }
      ],
      stack: [
        'TypeScript',
        'Python',
        'NDJSON',
        'Streaming',
        'Regression Tests'
      ],
      outcome: 'TypeScript, ESLint and Pytest checks passed before the PR was merged.',
      link: 'https://github.com/HKUDS/LightRAG/pull/3269',
      diagram: null,
      evidence: {
        caption: 'What changes when a stream fails after token refresh',
        columns: [
          'Before',
          'After'
        ],
        rows: [
          [
            'Stream-read failure reported as authentication failure',
            'Stream errors classified outside the authentication handler'
          ],
          [
            'Three duplicated frontend parsing loops',
            'Shared NDJSON reader with boundary tests'
          ]
        ]
      }
    },
    {
      id: 'cat',
      title: 'Cat Language: AI Decision Control & Language System',
      org: 'Tencent Game Creation Competition',
      period: '2026.04 — Present',
      lede:
        'A simulation-management game built around "understanding cat language". I own the cats\' decision control and language generation — the hard part is not making it move, but making it feel like the same cat across hundreds of hours.',
      contributions: [
        {
          label: 'Policy layer',
          text: 'A Transformer encoder with FiLM personality modulation takes a 422-dim state space and outputs 15 macro-intents, trained with BC pretraining and PPO reinforcement learning.',
        },
        {
          label: 'Behavior-tree layer',
          text: 'A self-built lightweight behavior-tree engine (Selector / Sequence / Parallel / Decorator) translates intent into safe atomic action sequences, with execution rules enforced by the behavior tree.',
        },
        {
          label: 'Text layer',
          text: 'A locally deployed DeepSeek-R1-Distill-Qwen-1.5B (Q4_0 quantized, ~1GB) generates 20–30 character emotional inner monologue on demand, with built-in cache and template fallback.',
        },
        {
          label: 'Consistency & memory',
          text: 'A personality filter (intent bias / behavior-parameter weighting / text keyword blocking) coupled with a two-tier memory system (20 working memory + 500 long-term memory + vector semantic retrieval) coordinates personality constraints and memory across the three layers.',
        },
      ],
      stack: ['PyTorch', 'PPO', 'Behavior Tree', 'DeepSeek-R1-Distill', 'Quantized Inference'],
      link: 'https://github.com/returnSGD/TGA2026/tree/main/cat_control',
      diagram: 'cat',
    },
    {
      id: 'unified-rec',
      title: 'Unified Recommender System',
      org: 'Tencent Advertising Algorithm Competition × KDD Cup',
      period: '2026.03 — 2026.05',
      lede:
        'In large-scale recommendation, sequence modeling and feature interaction have long been split into two stages, causing information loss and redundant computation. This project merges the two into an end-to-end single-stage architecture with a unified Transformer.',
      contributions: [
        {
          label: 'Unified tokenization',
          text: 'Maps heterogeneous features — user behavior sequences and item attributes — into the same semantic space, so cross-feature interaction can happen at the same layer depth.',
        },
        {
          label: 'Hybrid parameterization',
          text: 'Sequence tokens share parameters for efficiency; non-sequence tokens keep independent parameters to preserve semantic distinction.',
        },
        {
          label: 'Pyramid stacking',
          text: 'Layer pruning reduces the number of tokens processed by later layers; KV-cache reuse avoids repeated key/value computation. Dense attention at the first full-sequence layer remains quadratic.',
        },
      ],
      stack: ['PyTorch', 'Transformer', 'KV Cache', 'OneTrans / MixFormer'],
      outcome:
        'Tested on million-scale interaction data. The architecture combines token pruning and cache reuse; the page does not report a quantified speedup or an overall linear-complexity result.',
      diagram: 'unified',
    },
    {
      id: 'llm-rec',
      title: 'LLM-Augmented Recommender System',
      org: 'Independent research · P5 + Reinforcement Learning + Memory architecture',
      period: '2025.05 — Present',
      lede:
        'Reproduced P5, then explored a policy network with long/short-term memory as an alternative candidate-retrieval path. The experiments examine retrieval cost and policy collapse rather than treating either issue as resolved.',
      contributions: [
        {
          label: 'Baseline reproduction',
          text: 'Reproduced the P5 framework on a T5 backbone and ran sequence-recommendation experiments on Amazon Beauty (22,363 users / 12,101 items / 5-core filtering).',
        },
        {
          label: 'Policy network',
          text: 'Designed a POMDP reinforcement-learning policy network — MLP architecture, 16 discrete macro-actions, adaptive ε-greedy scheduling — combined with a FAISS long/short-term memory system (short-term buffer + long-term index + time decay) to drive dynamic candidate retrieval.',
        },
        {
          label: 'Lightweight embedding',
          text: 'Proposed a co-occurrence-matrix-based lightweight item embedding: about 1 second on CPU to build a 128-dim dense vector with no GPU training, to investigate policy collapse without GPU embedding training.',
        },
        {
          label: 'Experiment design',
          text: 'A four-stage experiment — P5 baseline training → evaluation → RL+Memory comparison → 5-variant ablation — systematically dissects each component\'s contribution.',
        },
      ],
      stack: ['T5', 'PyTorch', 'POMDP / RL', 'FAISS', 'Amazon Beauty'],
      outcome: 'HR@10 is 2.4% for RL + Memory and 0.17% for the random baseline. P5 and per-variant ablation scores are not reported here, so this comparison does not establish an improvement over P5 or isolate each component’s contribution.',
      link: 'https://github.com/returnSGD/LLMRec_recommendation',
      evidence: {"caption": "Reported HR@10", "columns": ["Method", "HR@10"], "rows": [["RL + Memory", "2.4%"], ["Random", "0.17%"]]},
      diagram: 'p5rl',
    },
  ],

  secondaryProjects: [
    {
      id: 'claude-md',
      title: 'Claude MD Editor',
      org: 'Independent project',
      period: '2026.05',
      lede: 'A desktop Markdown editor that puts writing and AI assistance in the same window.',
      contributions: [
        {
          label: 'Editor core',
          text: 'CodeMirror 6 for syntax highlighting, autocomplete and multi-tab; markdown-it for live preview, with KaTeX formulas and Mermaid diagrams.',
        },
        {
          label: 'AI terminal',
          text: 'An embedded Claude Code terminal (xterm.js + node-pty) lets you polish formatting and generate content without leaving the editor.',
        },
        {
          label: 'Engineering',
          text: 'One-click export to HTML / PDF / DOCX / images; a first-run wizard auto-detects Bun and walks through API-key setup; focus mode, global search, a file tree and light/dark themes, packaged for all three platforms.',
        },
      ],
      stack: ['Electron', 'React', 'TypeScript', 'CodeMirror 6'],
      link: 'https://github.com/returnSGD/claude-md',
      diagram: null,
    },
    {
      id: 'arxiv-mcp',
      title: 'arXiv Personalized Retrieval MCP Service',
      org: 'Powered by DeepSeek',
      period: '2026.04',
      lede:
        'Non-native-English researchers hunting for frontier papers get stuck on Chinese↔English conversion and result relevance. This service automates the whole pipeline.',
      contributions: [
        {
          label: 'Retrieval flow',
          text: 'Takes a Chinese query, has DeepSeek translate it and extract core academic keywords, then searches abstracts via the arXiv API.',
        },
        {
          label: 'Semantic reranking',
          text: 'The server reranks results at the semantic level with FlagReranker (bge-reranker-v2-m3), then translates English abstracts back to Chinese in real time.',
        },
        {
          label: 'Architecture',
          text: 'FastAPI provides the REST API; fastapi-mcp mounts it as an SSE endpoint, usable as a plug-and-play tool for agents like Claude Desktop.',
        },
      ],
      stack: ['FastAPI', 'MCP', 'DeepSeek', 'FlagReranker'],
      outcome: 'Automates the full "Chinese input → quality English papers (with Chinese abstracts)" flow.',
      link: 'https://github.com/returnSGD/arxiv_MCP',
      diagram: null,
    },
    {
      id: 'ai-cs',
      title: 'Intelligent Conversational Customer-Service System',
      org: 'Independent project · LoRA + RAG',
      period: '2025.03 — 2025.04',
      lede:
        'For e-commerce phone-consultation scenarios, a three-layer architecture solves both knowledge inaccuracy and multi-turn context loss at once.',
      contributions: [
        {
          label: 'RAG layer',
          text: 'Sentence-Transformers + FAISS retrieve relevant information from a product knowledge base, so every answer is grounded.',
        },
        {
          label: 'Reasoning layer',
          text: 'DeepSeek combines retrieved results with dialogue history to generate multiple candidate replies.',
        },
        {
          label: 'Ranking layer',
          text: 'A binary classifier fine-tuned from Chinese-MacBERT-Base via a LoRA adapter (rank=8) on one million e-commerce conversations scores candidates for context match and auto-picks the best.',
        },
      ],
      stack: ['LoRA / PEFT', 'FAISS', 'Sentence-Transformers', 'MacBERT'],
      link: 'https://github.com/returnSGD/AI_customer_service',
      diagram: null,
    },
    {
      id: 'churn',
      title: 'Player Churn Prediction & User Profiling Platform',
      org: 'National "Three Creativity" Competition · Business Big-Data Analysis',
      period: '2025.03 — 2025.04',
      lede:
        'The gaming market has entered zero-sum competition, and predicting who will churn is only the first step — the hard part is turning a prediction into an effective intervention.',
      contributions: [
        {
          label: 'Metric system',
          text: 'Built a churn-warning system on 26 behavioral metrics across 6 dimensions; XGBoost regression and classification models predict churn severity.',
        },
        {
          label: 'User segmentation',
          text: 'PCA dimensionality reduction plus the elbow method and silhouette score determine the optimal K; KMeans clustering completes profiling, comparing churn-prone vs. loyal groups to locate the key dissatisfaction dimensions.',
        },
        {
          label: 'Sentiment monitoring',
          text: 'BERT sentiment analysis and topic mining over 46,000+ player reviews enable real-time public-opinion monitoring.',
        },
        {
          label: 'Closed-loop operation',
          text: 'A "user profiling — sentiment correlation" mechanism links high-value user groups with negative sentiment, forming a complete warning-to-intervention loop.',
        },
      ],
      stack: ['XGBoost', 'BERT', 'KMeans / PCA', 'Sentiment Analysis'],
      link: 'https://github.com/returnSGD/User_growth_monitoring',
      diagram: null,
    },
    {
      id: 'gamegpt',
      title: 'GameGPT Player Decision Prediction',
      org: 'Data competition / engineering practice',
      period: '2026.05',
      lede: 'From 274GB of raw logs, predict a player\'s decision in the next 5 seconds using 20 seconds of history.',
      contributions: [
        {
          label: 'Data processing',
          text: 'Stream-reads compressed logs, parses coordinates, damage, actions and other raw fields, and extracts 55 structured features such as event density, combat intensity and item interaction.',
        },
        {
          label: 'Model ensembling',
          text: 'XGBoost, random forest and GBDT trained with cross-validation, soft-voting to fuse the "engage / avoid" intent decision with action classification.',
        },
      ],
      stack: ['XGBoost', 'Random Forest', 'GBDT', 'Stream Processing'],
      outcome: 'Validated the ensembling strategy\'s contribution to prediction stability on 289,201 samples.',
      diagram: null,
    },
  ],

  contributions: [
    {
      project: 'TensorTrade',
      stars: '6.3K',
      status: 'Submitted',
      merged: false,
      period: '2026.06',
      summary:
        'The quantitative-trading RL framework community has long lacked short-selling (Issue #439). I adopted a minimally invasive design that directly extends the existing OMS components, fully backward-compatible.',
      points: [
        'Added SHORT / COVER to the TradeSide enum; added a borrowing parameter to Wallet to allow negative balances, naturally expressing short positions; removed the negative-value restriction on Quantity; completed the full short-cover lifecycle execution functions.',
        'Extended BSH with an allow_short parameter to Discrete(3); SimpleOrders and ManagedRiskOrders now support custom trade-direction lists.',
        'Added 23 targeted tests for the short-cover lifecycle and risk-control exit direction; all 120 existing OMS unit tests passed. The change spans 14 files, net +1,161 lines.',
      ],
      stats: [
        { value: '+1,161', label: 'net lines / 14 files' },
        { value: '23', label: 'new targeted tests' },
        { value: '120', label: 'existing tests all pass' },
      ],
      links: [
        { label: 'PR #499', href: 'https://github.com/tensortrade-org/tensortrade/pull/499' },
      ],
    },
    {
      project: 'AI_HR_Project',
      status: 'Merged',
      merged: true,
      period: '2026.06',
      summary: 'Designed and implemented the HR-side batch resume-screening module for an open-source recruiting system.',
      points: [
        'Built a three-stage candidate recommendation flow — hard-condition filtering → LLM multi-dimensional scoring → smart ranking — with a new Batch Match API and a frontend admin page supporting batch resume upload, job-requirement configuration and candidate ranking display.',
        'Integrated the Anthropic Messages API and unified the call path; fixed the batch-screening page layout broken by global style pollution; designed a recruiter / job-seeker dual-entry routing scheme.',
      ],
      links: [{ label: 'PR #3', href: 'https://github.com/Begapunk/AI_HR_project/pull/3' }],
    },
    {
      project: 'n8n / WeMD',
      stars: '193K',
      status: 'Merged',
      merged: true,
      period: '2026.06',
      summary: 'Two regression diagnoses and minimal fixes.',
      points: [
        'n8n: a regression in v2.24.0 caused the old Form Trigger node to crash for missing the authentication default — added the default value "none" to the getNodeParameter call.',
        'WeMD: the table renderer\'s hard-coded font-size overrode the theme CSS; removed the hard-coding and returned it to theme control.',
      ],
      links: [
        { label: 'n8n PR #32629', href: 'https://github.com/n8n-io/n8n/pull/32629' },
        { label: 'WeMD PR #82', href: 'https://github.com/tenngoxars/WeMD/pull/82' },
      ],
    },
  ],

  interests: [
    {
      index: '01',
      title: 'Recommendation & Sequence Modeling',
      titleEn: '',
      build:
        'A unified Transformer architecture that merges sequence modeling and feature interaction into single-stage, end-to-end processing.',
      study: 'Unified recommendation paradigms like OneTrans / MixFormer, and P5\'s Pretrain-Prompt-Predict route.',
      care: 'Whether long-sequence computational complexity and semantic fidelity can hold at the same time.',
    },
    {
      index: '02',
      title: 'Decision Intelligence: Reinforcement Learning & Memory',
      titleEn: '',
      build:
        'A POMDP policy network paired with FAISS long/short-term memory to drive dynamic candidate retrieval for recommendation.',
      study: 'The causes of policy collapse, the design of discrete macro-action spaces, and time-decay mechanisms for memory.',
      care: 'How much missing information memory can actually replace when observations are incomplete.',
    },
    {
      index: '03',
      title: 'LLM Agents: Research & Tooling',
      titleEn: '',
      build:
        'Agent research at the Institute of Automation (safety benchmarks, evaluation scripts) plus Feishu-native HR agent tools at TTC — e-stamping, a role-scoped query bot, an onboarding pipeline.',
      study: 'Prompt injection, memory poisoning, backdoor attacks, representation steering, and how production agents put permissions and auditability in code.',
      care: 'How to measure an agent\'s capability and safety honestly, and keep its behavior auditable once it ships.',
    },
    {
      index: '04',
      title: 'User Growth & Behavioral Data',
      titleEn: '',
      build:
        'A complete loop from behavioral metrics to churn warning, user segmentation, and sentiment correlation.',
      study: 'How user stratification, lifecycle modeling and sentiment analysis land in operations.',
      care: 'How a prediction actually becomes an effective intervention.',
    },
  ],

  stack: [
    { label: 'LANGUAGES', title: 'Programming Languages', items: ['Python', 'TypeScript', 'C / C++', 'SQL'] },
    {
      label: 'MACHINE LEARNING',
      title: 'Machine Learning / Deep Learning',
      items: ['PyTorch', 'Transformers', 'XGBoost', 'scikit-learn', 'BERT', 'LoRA Fine-tuning', 'PCA / KMeans'],
    },
    {
      label: 'LLM & AGENT',
      title: 'LLM & Agents',
      items: ['LLM Applications', 'RAG', 'MCP', 'Claude Code', 'Tool Calling', 'Agent Runtime', 'Prompt Engineering', 'Feishu Open Platform'],
    },
    {
      label: 'ALGORITHMS',
      title: 'Algorithm Directions',
      items: ['Recommender Systems', 'Sequence Modeling', 'Reinforcement Learning (PPO / POMDP)', 'Sentiment Analysis'],
    },
    {
      label: 'SYSTEMS',
      title: 'Engineering Tools',
      items: ['Node.js', 'Git / GitHub', 'FastAPI', 'Electron + React', 'NestJS', 'Linux', 'Docker'],
    },
    {
      label: 'COLLABORATION',
      title: 'Open-source Collaboration',
      items: ['PR Review', 'Issue Triage', 'Testing & Documentation', 'Regression Checks'],
    },
  ],

  navItems: [
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'open-source', label: 'Open Source' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ],

  ui: {
    skipToContent: 'Skip to content',
    navAriaLabel: 'Main navigation',
    menu: 'Menu',
    close: 'Close',
    heroSub:
      'At TTC, I build Feishu tools that let HR preview and confirm documents before stamping, and query personnel data within their permissions. I also work on agent evaluation at CASIA and contributed a streaming-response error-handling fix to LightRAG.',
    contactHeading: ['Let\'s build', 'something interesting.'],
    contactIntro:
      'I would love to do what I love with like-minded people — whether research collaboration or shipping real products.',
    loading: 'Loading…',
    copy: 'Copy',
    copied: 'Copied',
    openSourceIntro:
      'Beyond the LightRAG case above, these contributions cover trading, recruiting and regression fixes. Each links to its original PR.',
    starAsOf: 'Star counts as of {date}.',
    researchIntro:
      'Rather than listing skills, let me be concrete: what I\'m building, what I\'m studying, and the question I actually care about.',
    researchRows: { build: 'Building', study: 'Studying', care: 'Care about' },
    swipeHint: 'Scroll to view',
    resumeLink: 'View my résumé',
    projectLink: 'Explore selected work',
    visitorUnavailable: 'Visit count unavailable',
    headings: {
      about: 'About',
      experience: 'Experience',
      projects: 'Selected Work',
      openSource: 'Open Source',
      research: 'Research Interests',
      stack: 'Stack',
    },
    systemNodes: ['Data', 'Model', 'Agent', 'System'],
    systemAria:
      'System diagram: data flows to models, models drive agents, agents compose systems, and systems produce new data.',
  },

  diagrams: {
    unified: {
      aria: 'Unified recommendation architecture diagram',
      inputs: ['User behavior sequence', 'Item attributes', 'Context features'],
      hetero: 'Heterogeneous features',
      unify: 'Unified tokenization',
      unifySub: 'Shared semantic space',
      transformerNote: 'Unified Transformer · Pyramid stacking (layer-wise pruning)',
      e2e: 'End-to-end output',
      e2eSub: 'Single-stage',
      kv: 'KV cache reuse',
      mixedParam:
        'Hybrid parameterization: sequence tokens share parameters for efficiency, non-sequence tokens keep independent parameters to preserve semantics',
    },
    p5rl: {
      aria: 'P5 with reinforcement learning and memory architecture diagram',
      main: 'Main pipeline',
      behaviorSeq: 'User behavior sequence',
      p5: 'P5 framework',
      p5Sub: 'T5 backbone · Prompt',
      candidates: 'Candidate item set',
      topk: 'Top-K recommendation',
      random: 'Random baseline  0.17%',
      replaceBeam: 'Replaces Beam Search',
      policy: 'POMDP policy network',
      policySub: 'MLP · 16 discrete macro-actions · ε-greedy',
      drive: 'Drives dynamic retrieval',
      memory: 'FAISS long/short-term memory',
      memorySub: 'Short-term buffer · Long-term index · Time decay',
      embed: 'Co-occurrence Item Embedding',
      embedSub: '~1s on CPU · 128-dim',
      stages: 'Four-stage experiment: P5 baseline training → evaluation → RL+Memory comparison → 5-variant ablation',
    },
    cat: {
      aria: 'Cat three-layer decision architecture diagram',
      policy: 'Policy layer',
      bt: 'Behavior-tree layer',
      text: 'Text layer',
      state: '422-dim state',
      tfFilm: 'Transformer + FiLM',
      tfFilmSub: 'BC pretraining → PPO',
      intents: '15 macro-intents',
      btEngine: 'Lightweight behavior-tree engine',
      atomic: 'Atomic action sequence',
      atomicSub: 'Controlled execution',
      llm: 'DeepSeek-R1-Distill 1.5B',
      llmSub: 'Q4_0 quantized · ~1GB local',
      monologue: 'Inner monologue 20–30 chars',
      monologueSub: 'Cache + template fallback',
      personality:
        'Across all three layers: personality filter (intent bias / behavior-parameter weighting / text keyword blocking)',
      memory: '× two-tier memory (working 20 · long-term 500 · vector semantic retrieval)',
    },
  },
}

/* ── Chinese ────────────────────────────────────────────── */

export const zh: Content = {
  profile: {
    name: '许政',
    nameLatin: 'Zheng Xu',
    focus: ['AI 应用研发', 'LLM Agent', '工程可靠性'],
    thesis: 'AI 应用开发者，关注 Agent 在真实业务中的可靠性。',
    github: 'https://github.com/returnSGD',
    githubHandle: 'returnSGD',
  },

  about: {
    meta: ['济南大学 · 数据科学与大数据技术', '中国科学院自动化研究所 · 在研', '北京才多对信息技术有限公司（TTC）· HR Agent 实习'],
    paragraphs: [
      '我在济南大学学习数据科学与大数据技术，希望把每次工程实践沉淀为可复用的工具和方法。例如，一次流式响应修复，最终整理成了共享读取器和覆盖边界情况的测试。推荐与强化学习实验，则是我探索有限信息下决策问题的另一条路径。',
      '在中国科学院自动化研究所，我参与 LLM Agent 安全与 AI 辅助学术评审研究，负责可配置的基准测评工具、14 个公开数据集的核验，并提出识别评审人专业缺口、生成针对性学习材料的研究方向。',
      '在 TTC，我开发飞书 HR Agent，覆盖文件盖章、人事/财务分权查询与入职流程编排。我也参与 LightRAG、n8n、TensorTrade 等开源项目；在 LightRAG 重构中新增 973 行测试，并删除 290 行重复逻辑。',
    ],
  },

  publication: {
    heading: '合作论文',
    title: 'Can Agents Truly Forget? Explore Machine Unlearning for LLM Agents',
    authors: 'Junkai Lin · Ge Xu · Zheng Xu · Junkai Chen · Xiangyuan Lan',
    status: 'arXiv 预印本 · 2026.10 · 2610.17659',
    summary: '论文通过 AUBench 探索 Agent 遗忘评测，关注模型参数、持久记忆与工具可访问信息三个通道。',
    contribution: '合作署名；主要负责 benchmark 测评工作。',
    href: 'https://arxiv.org/abs/2610.17659',
  },

  timeline: [
    {
      year: '2026',
      period: '2026.09 — 至今',
      org: '北京才多对信息技术有限公司（TTC）',
      role: '职能支持中心-人力资源部-总部人力资源 · agent 提效工具开发实习',
      detail: [
        '在飞书生态搭建单章文件自动化盖章 Agent：同事在飞书发起 → AI 解析文件类型/工号/印章 → 飞书人事取数 → 自建渲染 PDF → 法大大授权自动签落章 → 盖章件回传、用印台账写入飞书多维表格，全链路在飞书内闭环；以「预览确认 + SHA-256 哈希锁定」与防重幂等，把不可逆的盖章变成可审计动作。',
        '搭建飞书自建应用的人事/财务查询机器人：按姓名/工号查花名册，并支持薪酬、年终奖、全年成本与团队汇总查询；权限在代码层用「角色 + 范围」硬编码（HR > 团队负责人 > BP > 员工），员工只能查本人；接入 LLM 意图解析 + 思维链、会话记忆与指代消歧、安全表达式计算器，全程审计留痕。',
        '已完成入职编排后端的 M1 阶段：使用 NestJS 实现飞书鉴权、审批事件验签与解密、字段解析；为招聘、人事、合同和体检平台预留适配接口，其余平台尚未形成完整自动化链路。',
      ],
      keywords: ['飞书开放平台', 'LLM Agent', '电子签章', '角色/范围权限', 'NestJS 编排', '幂等与审计'],
    },
    {
      year: '2026',
      period: '2026.07 — 至今',
      org: '中国科学院自动化研究所',
      role: 'MAIS 多模态人工智能系统全国重点实验室 · 远程科研实习',
      detail: [
        '独立承担文献调研、基准评测与研究思路的探索与讨论，全程参与组会研讨与科研全流程。系统梳理 LLM Agent 的攻击与防御技术路线，包括提示注入、记忆投毒、后门攻击与表征转向。同时负责 Agent 能力 Benchmark 任务：调研 Qwen3、Llama3.1 等技术报告，聚合主流 Agent 评测数据集，编写可配置测评脚本并产出评估结果。',
      ],
      keywords: ['LLM Agent 安全', 'AUBench 测评', 'AI 辅助学术评审', '知识图谱'],
    },
    {
      year: '2024',
      period: '2024.09 — 2028.06',
      org: '济南大学',
      role: '数据科学与大数据技术 · 本科',
      detail: [
        '课程之外的时间基本都在推荐算法、强化学习与大模型应用上。数学建模与算法竞赛训练打下了统计建模与工程实现的底子。',
      ],
      keywords: ['数据科学', '统计建模', '算法竞赛'],
    },
  ],

  featuredProjects: [
    {
      id: 'stamp-agent',
      title: '飞书智能落章助手',
      org: 'TTC · HR Agent 工程实践',
      period: '2026.09 — 至今',
      lede: '怎样确保同事预览的文件，就是最终盖章的那一份？这个 Agent 串联飞书申请、人事取数、PDF 生成和法大大签章，在不可逆的落章动作前后设置确认与审计节点。',
      contributions: [
        {
          label: '预览与确认',
          text: '先生成文件供同事预览，明确确认后再落章；以 SHA-256 哈希锁定，核对执行时的文件与已确认文件是否一致。'
        },
        {
          label: '重复请求处理',
          text: '在写操作周围设置防重检查与幂等约束，避免重试直接重复落章。'
        },
        {
          label: '结果与失败台账',
          text: '将盖章件回传飞书，并写入多维表格用印台账；失败保留记录与人工复核入口。'
        }
      ],
      stack: [
        '飞书开放平台',
        'LLM 工具调用',
        '法大大',
        'SHA-256',
        '幂等与审计'
      ],
      outcome: '模型负责理解申请，代码负责文件一致性、确认条件和防重约束。',
      diagram: null,
      evidence: {
        caption: '确认与执行的检查节点',
        columns: [
          '阶段',
          '留下的依据'
        ],
        rows: [
          [
            '落章前',
            '文件预览 + 明确确认'
          ],
          [
            '执行时',
            'SHA-256 校验已确认文件'
          ],
          [
            '执行后',
            '盖章件 + 用印台账 / 失败记录'
          ]
        ]
      }
    },
    {
      id: 'lightrag-stream',
      title: '修复 LightRAG 将流读取错误误报为认证失败的问题',
      org: 'LightRAG · PR #3269 已合并',
      period: '2026.06',
      lede: 'Token 刷新重试路径把流读取错误归入认证失败。我将流处理与认证处理的错误边界分开，并统一重复的 NDJSON 读取逻辑。',
      contributions: [
        {
          label: '错误边界',
          text: '将重试后的流读取移出认证错误处理块，集中分类流异常，让认证问题与响应读取问题分别呈现。'
        },
        {
          label: '边界测试',
          text: '用 TypeScript 和 Python 测试覆盖多字节字符跨块拆分、截断 JSON、错误转发与 HTTP 状态码。'
        },
        {
          label: '共享机制',
          text: '前端提取共享 NDJSON 读取器，后端提取流生成器工厂；新增 973 行测试，删除 290 行重复逻辑。'
        }
      ],
      stack: [
        'TypeScript',
        'Python',
        'NDJSON',
        '流式响应',
        '回归测试'
      ],
      outcome: '合并前已通过 TypeScript、ESLint 和 Pytest 检查。',
      link: 'https://github.com/HKUDS/LightRAG/pull/3269',
      diagram: null,
      evidence: {
        caption: 'Token 刷新后流读取失败的处理变化',
        columns: [
          '修复前',
          '修复后'
        ],
        rows: [
          [
            '流读取失败被误报为认证失败',
            '将流异常与认证异常分开分类'
          ],
          [
            '前端存在三处重复解析循环',
            '统一为共享 NDJSON 读取器，并补齐边界测试'
          ]
        ]
      }
    },
    {
      id: 'cat',
      title: '《猫语心声》AI 决策控制与语言系统',
      org: '腾讯游戏创作大赛',
      period: '2026.04 — 至今',
      lede:
        '一款以「听懂猫语」为核心设定的模拟经营游戏。我负责猫咪的决策控制与语言生成——难点不在于让它动起来，而在于让它在几百个小时里始终像同一只猫。',
      contributions: [
        {
          label: '策略层',
          text: 'Transformer Encoder 结合 FiLM 性格调制，接收 422 维状态空间输出 15 种宏观意图，经 BC 预训练与 PPO 强化学习训练。',
        },
        {
          label: '行为树层',
          text: '自研轻量行为树引擎（Selector / Sequence / Parallel / Decorator），把意图翻译为原子动作序列，通过行为树约束执行顺序与条件。',
        },
        {
          label: '文本层',
          text: '本地部署 DeepSeek-R1-Distill-Qwen-1.5B（Q4_0 量化，约 1GB），按需生成 20–30 字的情感化内心独白，内置缓存与模板库降级机制。',
        },
        {
          label: '一致性与记忆',
          text: '性格过滤器（意图偏置 / 行为参数加权 / 文本关键词禁止）与双层记忆系统（工作记忆 20 条 + 长期记忆 500 条 + 向量语义检索）耦合，协调三层的性格约束与记忆调用。',
        },
      ],
      stack: ['PyTorch', 'PPO', 'Behavior Tree', 'DeepSeek-R1-Distill', '量化推理'],
      link: 'https://github.com/returnSGD/TGA2026/tree/main/cat_control',
      diagram: 'cat',
    },
    {
      id: 'unified-rec',
      title: '统一化推荐系统',
      org: '腾讯广告算法大赛 × KDD Cup',
      period: '2026.03 — 2026.05',
      lede:
        '大规模推荐里，序列建模与特征交互长期被拆成两个阶段处理，带来信息损耗与计算冗余。这个项目用一个统一的 Transformer 把两者合并为端到端的单阶段架构。',
      contributions: [
        {
          label: '统一分词策略',
          text: '将用户行为序列与物品属性等异构特征映射至同一语义空间，让跨特征交互得以在同一层深度发生。',
        },
        {
          label: '混合参数化',
          text: '序列 Token 共享参数以提升效率，非序列 Token 保留独立参数以维持语义区分度。',
        },
        {
          label: '金字塔堆叠',
          text: '逐层剪枝减少后续层参与注意力计算的 Token 数，KV 缓存复用减少重复的键值计算。首层全序列稠密注意力仍为平方级，不能据此宣称整体复杂度为线性。',
        },
      ],
      stack: ['PyTorch', 'Transformer', 'KV Cache', 'OneTrans / MixFormer'],
      outcome: '已在百万级交互数据上完成架构实验。剪枝与缓存分别减少后续层 Token 计算和重复键值计算；目前未展示量化加速结果或整体线性复杂度证明。',
      diagram: 'unified',
    },
    {
      id: 'llm-rec',
      title: 'LLM 增强推荐系统',
      org: '独立科研 · P5 + 强化学习 + 记忆架构',
      period: '2025.05 — 至今',
      lede:
        '复现 P5 后，探索以策略网络和长短期记忆替代候选检索路径，围绕检索开销与策略崩塌设计对比实验，尚不将这两类问题视为已解决。',
      contributions: [
        {
          label: '基线复现',
          text: '基于 T5 骨干复现 P5 框架，在 Amazon Beauty（22,363 用户 / 12,101 商品 / 5-core 过滤）上完成序列推荐实验。',
        },
        {
          label: '策略网络',
          text: '设计 POMDP 强化学习策略网络——MLP 架构、16 个离散宏动作、ε-greedy 自适应调度，结合 FAISS 长短期记忆系统（短期缓冲 + 长期索引 + 时间衰减）驱动候选物品动态检索。',
        },
        {
          label: '轻量嵌入',
          text: '提出基于共现矩阵的轻量 Item Embedding：CPU 上约 1 秒即可构建 128 维稠密向量，无需 GPU 训练，用于排查策略崩塌，避免额外的 GPU 嵌入训练。',
        },
        {
          label: '实验设计',
          text: '四阶段实验——P5 基线训练 → 评估 → RL+Memory 对比 → 5 变体消融，系统拆解各组件的实际贡献。',
        },
      ],
      stack: ['T5', 'PyTorch', 'POMDP / RL', 'FAISS', 'Amazon Beauty'],
      outcome: 'RL + Memory 的 HR@10 为 2.4%，随机基线为 0.17%。当前未展示 P5 与各消融变体的分项数值，不能由此判断相对 P5 的提升或各组件贡献。',
      link: 'https://github.com/returnSGD/LLMRec_recommendation',
      evidence: {"caption": "当前展示的 HR@10", "columns": ["方法", "HR@10"], "rows": [["RL + Memory", "2.4%"], ["随机基线", "0.17%"]]},
      diagram: 'p5rl',
    },
  ],

  secondaryProjects: [
    {
      id: 'claude-md',
      title: 'Claude MD Editor',
      org: '独立开发',
      period: '2026.05',
      lede: '把写作与 AI 辅助合进同一个窗口的桌面端 Markdown 编辑器。',
      contributions: [
        {
          label: '编辑器内核',
          text: 'CodeMirror 6 提供语法高亮、自动补全与多标签页，markdown-it 实时预览，支持 KaTeX 公式与 Mermaid 图表。',
        },
        {
          label: 'AI 对话终端',
          text: '内嵌 xterm.js + node-pty 的 Claude Code 终端，无需切换工具即可在编辑器内完成排版优化与内容生成。',
        },
        {
          label: '工程能力',
          text: '一键导出 HTML / PDF / DOCX / 图片；首次启动向导自动检测 Bun 并引导配置 API Key；专注模式、全局搜索、目录树与明暗主题，支持三平台打包。',
        },
      ],
      stack: ['Electron', 'React', 'TypeScript', 'CodeMirror 6'],
      link: 'https://github.com/returnSGD/claude-md',
      diagram: null,
    },
    {
      id: 'arxiv-mcp',
      title: 'arXiv 个性化检索 MCP 服务',
      org: '接入 DeepSeek',
      period: '2026.04',
      lede: '非英语母语的科研人员检索前沿论文，卡在中英转换与结果相关性上。这个服务把整条链路自动化了。',
      contributions: [
        {
          label: '检索流程',
          text: '接收中文查询后由 DeepSeek 翻译并提取核心学术关键词，经 arXiv API 检索摘要。',
        },
        {
          label: '语义重排',
          text: '服务端用 FlagReranker（bge-reranker-v2-m3）在语义层面重排结果，最终把英文摘要实时翻译为中文返回。',
        },
        {
          label: '工程架构',
          text: 'FastAPI 提供 REST API，fastapi-mcp 挂载为 SSE 端点，可作为 Claude Desktop 等智能体的即插即用工具。',
        },
      ],
      stack: ['FastAPI', 'MCP', 'DeepSeek', 'FlagReranker'],
      outcome: '实现「中文输入 → 优质英文论文（含中文摘要）」的全流程自动化。',
      link: 'https://github.com/returnSGD/arxiv_MCP',
      diagram: null,
    },
    {
      id: 'ai-cs',
      title: '智能对话 AI 客服系统',
      org: '独立开发 · LoRA + RAG',
      period: '2025.03 — 2025.04',
      lede: '面向电商手机咨询场景，用三层架构同时解决知识不准确与多轮上下文断裂两个问题。',
      contributions: [
        {
          label: 'RAG 层',
          text: 'Sentence-Transformers + FAISS 从产品知识库检索相关信息，确保回答有据可依。',
        },
        {
          label: '推理层',
          text: 'DeepSeek 结合检索结果与对话历史生成多个候选回复。',
        },
        {
          label: '排序层',
          text: '以 Chinese-MacBERT-Base 为基座，通过 PEFT 注入 LoRA 适配器（rank=8），在 100 万条电商对话上训练二分类模型，对候选回复做上下文匹配度评分并自动择优。',
        },
      ],
      stack: ['LoRA / PEFT', 'FAISS', 'Sentence-Transformers', 'MacBERT'],
      link: 'https://github.com/returnSGD/AI_customer_service',
      diagram: null,
    },
    {
      id: 'churn',
      title: '玩家流失预警与用户画像平台',
      org: '全国「三创赛」商务大数据分析实战赛',
      period: '2025.03 — 2025.04',
      lede:
        '游戏市场进入存量竞争，预测出谁会流失只是第一步——难的是把一个预测结果变成一次有效的干预。',
      contributions: [
        {
          label: '指标体系',
          text: '从 6 大维度 26 项行为指标出发构建流失预警体系，XGBoost 回归与分类模型预测流失程度。',
        },
        {
          label: '用户分群',
          text: 'PCA 降维配合肘部法则与轮廓系数确定最优 K 值，KMeans 聚类完成画像；对比易流失与不易流失群体，定位关键不满维度。',
        },
        {
          label: '舆情监测',
          text: '基于 4.6 万余条玩家评论，用 BERT 做情感分析与主题挖掘，实现实时舆情监测。',
        },
        {
          label: '运营闭环',
          text: '构建「用户画像—舆情关联」机制，把高价值用户群体与负面舆情动态关联，形成从预警到干预的完整闭环。',
        },
      ],
      stack: ['XGBoost', 'BERT', 'KMeans / PCA', '情感分析'],
      link: 'https://github.com/returnSGD/User_growth_monitoring',
      diagram: null,
    },
    {
      id: 'gamegpt',
      title: 'GameGPT 玩家决策预测',
      org: '数据竞赛 / 工程实践',
      period: '2026.05',
      lede: '从 274GB 原始日志里，用 20 秒的历史预测玩家未来 5 秒的决策。',
      contributions: [
        {
          label: '数据处理',
          text: '流式读取压缩包内日志，解析坐标、伤害、动作等原始字段，提取事件密度、战斗强度、物资交互等 55 维结构化特征。',
        },
        {
          label: '模型集成',
          text: 'XGBoost、随机森林与 GBDT 三种集成算法交叉验证训练，通过软投票融合「交战 / 避战」意图决策与动作分类。',
        },
      ],
      stack: ['XGBoost', 'Random Forest', 'GBDT', '流式处理'],
      outcome: '在 289,201 个样本上验证了集成策略对预测稳定性的提升。',
      diagram: null,
    },
  ],

  contributions: [
    {
      project: 'TensorTrade',
      stars: '6.3K',
      status: '已提交',
      merged: false,
      period: '2026.06',
      summary:
        '量化交易强化学习框架社区长期缺失做空功能（Issue #439）。采用最小侵入式设计直接扩展现有 OMS 组件，完全向后兼容。',
      points: [
        'TradeSide 枚举新增 SHORT / COVER；Wallet 新增 borrowing 参数允许负余额以自然表达空头持仓；Quantity 放开负值限制；补齐短仓—平仓完整生命周期执行函数。',
        'BSH 新增 allow_short 参数扩展为 Discrete(3)，SimpleOrders 与 ManagedRiskOrders 支持自定义交易方向列表。',
        '新增 23 个专项测试覆盖做空—平仓生命周期及风控出场方向；原有 120 个 OMS 单测通过。改动 14 个文件，净增 1,161 行。',
      ],
      stats: [
        { value: '+1,161', label: '净增行 / 14 文件' },
        { value: '23', label: '新增专项测试' },
        { value: '120', label: '原有单测全通过' },
      ],
      links: [
        { label: 'PR #499', href: 'https://github.com/tensortrade-org/tensortrade/pull/499' },
      ],
    },
    {
      project: 'AI_HR_Project',
      status: '已合并',
      merged: true,
      period: '2026.06',
      summary: '为开源招聘系统设计并实现 HR 端的批量简历筛选模块。',
      points: [
        '构建「硬性条件筛选 → LLM 多维评分 → 智能排序」三阶段候选人推荐流程，新增 Batch Match API 与前端管理页面，支持批量简历上传、岗位需求配置与候选人排名展示。',
        '完成 Anthropic Messages API 接入与调用链路统一；修复批量筛选页面因全局样式污染导致的布局问题，设计招聘者 / 求职者双入口分流方案。',
      ],
      links: [{ label: 'PR #3', href: 'https://github.com/Begapunk/AI_HR_project/pull/3' }],
    },
    {
      project: 'n8n / WeMD',
      stars: '193K',
      status: '已合并',
      merged: true,
      period: '2026.06',
      summary: '两次回归性问题的定位与最小修复。',
      points: [
        'n8n：v2.24.0 的回归导致旧版 Form Trigger 节点缺少 authentication 默认值而崩溃，为 getNodeParameter 调用补充默认值 "none"。',
        'WeMD：表格渲染器硬编码的 font-size 覆盖了主题 CSS 字号，移除硬编码改为交由主题控制。',
      ],
      links: [
        { label: 'n8n PR #32629', href: 'https://github.com/n8n-io/n8n/pull/32629' },
        { label: 'WeMD PR #82', href: 'https://github.com/tenngoxars/WeMD/pull/82' },
      ],
    },
  ],

  interests: [
    {
      index: '01',
      title: '推荐系统与序列建模',
      titleEn: 'Recommendation & Sequence Modeling',
      build: '统一 Transformer 架构，把序列建模与特征交互合并为单阶段端到端处理。',
      study: 'OneTrans / MixFormer 一类的统一推荐范式，以及 P5 的 Pretrain-Prompt-Predict 路线。',
      care: '长序列的计算复杂度与语义保真，能不能同时成立。',
    },
    {
      index: '02',
      title: '决策智能：强化学习与记忆',
      titleEn: 'Decision Making under Partial Observability',
      build: 'POMDP 策略网络配合 FAISS 长短期记忆，驱动推荐候选的动态检索。',
      study: '策略崩塌的成因、离散宏动作空间的设计，以及记忆的时间衰减机制。',
      care: '当观测不完整时，记忆究竟能替代多少缺失的信息。',
    },
    {
      index: '03',
      title: 'LLM Agent：研发与工具',
      titleEn: 'Agent Research & Tooling',
      build: '自动化所做 Agent 研发（安全评测集与可配置测评脚本），TTC 做飞书生态的 HR 提效 Agent 工具——自动盖章、分权查询机器人、入职流水线。',
      study: '提示注入、记忆投毒、后门攻击、表征转向等攻防，以及生产环境 Agent 如何把权限与可审计性落到代码。',
      care: '如何诚实地度量 Agent 的能力与安全边界，并在它真正上线后依然保持可审计。',
    },
    {
      index: '04',
      title: '用户增长与行为数据',
      titleEn: 'User Growth & Behavioral Data',
      build: '从行为指标到流失预警、用户分群，再到舆情关联的完整闭环。',
      study: '用户分层、生命周期建模与情感分析在运营侧的落地方式。',
      care: '一个预测结果，如何真正变成一次有效的干预。',
    },
  ],

  stack: [
    { label: 'LANGUAGES', title: '编程语言', items: ['Python', 'TypeScript', 'C / C++', 'SQL'] },
    {
      label: 'MACHINE LEARNING',
      title: '机器学习 / 深度学习',
      items: ['PyTorch', 'Transformers', 'XGBoost', 'scikit-learn', 'BERT', 'LoRA 微调', 'PCA / KMeans'],
    },
    {
      label: 'LLM & AGENT',
      title: '大模型与 Agent',
      items: ['LLM 应用', 'RAG', 'MCP', 'Claude Code', '工具调用', 'Agent Runtime', 'Prompt 工程', '飞书开放平台'],
    },
    {
      label: 'ALGORITHMS',
      title: '算法方向',
      items: ['推荐系统', '序列建模', '强化学习 (PPO / POMDP)', '情感分析'],
    },
    {
      label: 'SYSTEMS',
      title: '工程工具',
      items: ['Node.js', 'Git / GitHub', 'FastAPI', 'Electron + React', 'NestJS', 'Linux', 'Docker'],
    },
    {
      label: 'COLLABORATION',
      title: '开源协作',
      items: ['PR Review', 'Issue Triage', '测试与文档沉淀', '回归检查'],
    },
  ],

  navItems: [
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'open-source', label: 'Open Source' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ],

  ui: {
    skipToContent: '跳到主要内容',
    navAriaLabel: '主导航',
    menu: '菜单',
    close: '关闭',
    heroSub: '我在 TTC 为 HR 同事开发飞书工具，让他们能在聊天里预览并确认待盖章文件，也能按权限查询人事数据。我也在中科院自动化所参与 Agent 评测，并为 LightRAG 修复过流式响应的错误处理问题。',
    contactHeading: ['一起做点', '有意思的东西。'],
    contactIntro:
      '非常希望与志同道合的人一起做喜欢的事——无论是科研合作还是工程落地',
    loading: '载入中…',
    copy: '复制',
    copied: '已复制',
    openSourceIntro: '除前面的 LightRAG 案例外，我还参与交易、招聘与回归问题修复。每项贡献都附有原始 PR。',
    starAsOf: 'Star 数据截至 {date}。',
    researchIntro: '与其罗列技能，不如说清楚：我在做什么、在读什么、以及真正在意哪个问题。',
    researchRows: { build: '在做', study: '在读', care: '在意' },
    swipeHint: '可横向滑动',
    resumeLink: '查看我的简历',
    projectLink: '看代表项目',
    visitorUnavailable: '访问统计暂不可用',
    headings: {
      about: '关于',
      experience: '经历',
      projects: '代表作品',
      openSource: '开源贡献',
      research: '关注的方向',
      stack: '技术栈',
    },
    systemNodes: ['数据', '模型', '智能体', '系统'],
    systemAria: '系统示意图：数据流向模型，模型驱动智能体，智能体构成系统，系统再产生新的数据。',
  },

  diagrams: {
    unified: {
      aria: '统一推荐架构图',
      inputs: ['用户行为序列', '物品属性', '上下文特征'],
      hetero: '异构特征',
      unify: '统一分词',
      unifySub: '同一语义空间',
      transformerNote: '统一 Transformer · 金字塔堆叠（逐层剪枝）',
      e2e: '端到端输出',
      e2eSub: '单阶段',
      kv: 'KV 缓存复用',
      mixedParam: '混合参数化：序列 Token 共享参数以提升效率，非序列 Token 保留独立参数以维持语义',
    },
    p5rl: {
      aria: 'P5 加强化学习与记忆架构图',
      main: '主链路',
      behaviorSeq: '用户行为序列',
      p5: 'P5 框架',
      p5Sub: 'T5 骨干 · Prompt',
      candidates: '候选物品集',
      topk: 'Top-K 推荐',
      random: '随机基线  0.17%',
      replaceBeam: '替代 Beam Search',
      policy: 'POMDP 策略网络',
      policySub: 'MLP · 16 离散宏动作 · ε-greedy',
      drive: '驱动动态检索',
      memory: 'FAISS 长短期记忆',
      memorySub: '短期缓冲 · 长期索引 · 时间衰减',
      embed: '共现矩阵 Item Embedding',
      embedSub: 'CPU 约 1s · 128 维',
      stages: '四阶段实验：P5 基线训练 → 评估 → RL+Memory 对比 → 5 变体消融',
    },
    cat: {
      aria: '猫咪三层决策架构图',
      policy: '策略层',
      bt: '行为树层',
      text: '文本层',
      state: '422 维状态',
      tfFilm: 'Transformer + FiLM',
      tfFilmSub: 'BC 预训练 → PPO',
      intents: '15 种宏观意图',
      btEngine: '轻量行为树引擎',
      atomic: '原子动作序列',
      atomicSub: '可控执行',
      llm: 'DeepSeek-R1-Distill 1.5B',
      llmSub: 'Q4_0 量化 · 本地约 1GB',
      monologue: '内心独白 20–30 字',
      monologueSub: '缓存 + 模板降级',
      personality: '贯穿三层：性格过滤器（意图偏置 / 行为参数加权 / 文本关键词禁止）',
      memory: '× 双层记忆（工作记忆 20 · 长期记忆 500 · 向量语义检索）',
    },
  },
}

export const content: Record<Lang, Content> = { en, zh }
