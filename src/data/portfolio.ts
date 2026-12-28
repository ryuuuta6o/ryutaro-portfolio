export type Locale = "ja" | "en";
export type Localized = Record<Locale, string>;

export type ProjectEvidence = {
  kind: "aio" | "seo";
  title: Localized;
  caption: Localized;
  image: string;
  alt: Localized;
  highlights: Localized[];
};

export type ProjectCaseStudy = {
  sections: { heading: Localized; body: Localized }[];
  evidence: ProjectEvidence[];
  report?: "ouchi-seo";
};

export type Project = {
  id: string;
  number: string;
  title: Localized;
  cardTitle?: Localized;
  dialogSubtitle?: Localized;
  category: Localized;
  summary: Localized;
  detail: Localized;
  image: string;
  fullImage?: string;
  longImage?: boolean;
  alternateImage?: string;
  alt: Localized;
  tags: Localized[];
  badge: Localized;
  href?: string;
  status?: Localized;
  featured?: boolean;
  caseStudy?: ProjectCaseStudy;
  screens?: { image: string; caption: Localized }[];
};

export const identity = {
  name: { ja: "R.T.", en: "R.T." },
  roles: {
    ja: "AI導入支援・AIコンサルティング・業務改善",
    en: "AI adoption support, AI consulting, and workflow improvement",
  },
  wantedly: "https://www.wantedly.com/id/ryuuuta6o",
  github: "https://github.com/ryuuuta6o/",
  portrait: "/sites/ryutaro/ryutaro-profile-20261209.jpg",
};

export const careerInterests: Localized[] = [
  { ja: "AI導入支援・AIコンサルティング（聞き取りから導入後の改善まで）", en: "AI adoption support and AI consulting, from discovery to post-launch improvement" },
  { ja: "FDE（お客様の現場に入り、聞きながら仕組みをつくる）", en: "Forward deployed engineering: building on site alongside the customer" },
  { ja: "ソリューションエンジニア・業務システム導入支援", en: "Solutions engineering and business systems implementation support" },
];

export const copy = {
  ja: {
    nav: ["業種別の例", "代表実績", "ほかの実績", "お願いできること", "経歴"],
    hire: "相談する",
    heroLine: "現場の業務を、",
    heroAccent: "AIで使える仕組みに。",
    heroBody: ["受付、見積、在庫、精算などの仕事を聞き取り、AIに任せる部分と人が確かめる部分を決めて、導入後の直しまで担当します。"],
    facts: [
      ["月約50件", "自作の受付・精算システムで扱った案件（2026年10月時点の記録）"],
      ["約7か月", "病院向け在庫システムの構築・サポート。導入先で利用が継続"],
      ["35→74件", "制作・改善したサイトの検索クリック（28日間の比較）"],
    ],
    heroPrimary: "業種別の実績を見る",
    heroSecondary: "相談する",
    aboutTitle: "現場を知ることから、\nつくり始める。",
    aboutLead: "R.T.",
    aboutBody: [
      "昇降機の保守と家電の修理で、利用者の話を聞き、原因を切り分けて説明する仕事をしてきました。",
      "いまは、困りごとを聞いてAIに任せる部分を決め、生成AIで業務の仕組みをつくっています。要件、画面、例外の扱いは自分で判断し、動かして確かめてから使います。",
    ],
    interestsTitle: "希望する仕事",
    preferenceLabel: ["第一希望", "第二希望", "第三希望"],
    projectsTitle: "ほかの制作実績",
    projectsBody: "需要予測、資料検索、録画ツール、ホテル予約、経済指標ダッシュボード、Web制作です。",
    viewAll: "残りも表示する",
    viewLess: "一部だけ表示する",
    viewDetails: "作品詳細を見る",
    visit: "サイトを見る",
    close: "閉じる",
    nextImage: "別の画面を見る",
    contactTitle: "業務の相談を、\nお待ちしています。",
    contactBody: "「この作業を仕組みにできるか」という段階でも構いません。Wantedlyからご連絡ください。",
    contactPrimary: "Wantedlyで連絡する",
    contactSecondary: "GitHubを見る",
    footer: "R.T. 現場から、業務の改善へ。",
    language: "English",
    motionOff: "動きをOFF",
    motionOn: "動きをON",
    modalLabel: "作品の詳細",
    workNote: "作品詳細では、実運用・導入先で利用中・デモ・試作を区別し、担当した範囲と確認できた結果を紹介しています。",
  },
  en: {
    nav: ["Industries", "Featured", "More work", "Services", "Career"],
    hire: "Get in touch",
    heroLine: "Field work,",
    heroAccent: "turned into AI workflows.",
    heroBody: ["I learn how intake, estimates, inventory, and settlement run, decide what AI handles and what people check, and keep improving after launch."],
    facts: [
      ["~50/month", "Cases handled by my own intake-to-settlement system (records as of Oct 2026)"],
      ["~6 months", "Hospital inventory system build; still in use"],
      ["35→74", "Search clicks on a site I built and improved (28-day periods)"],
    ],
    heroPrimary: "See work by industry",
    heroSecondary: "Get in touch",
    aboutTitle: "Start with the people\nand the workflow.",
    aboutLead: "R.T.",
    aboutBody: [
      "Elevator maintenance and appliance repair taught me to listen, isolate causes, and explain them clearly.",
      "Today I listen to the problem, decide what to hand to AI, and build the workflow with generative AI. I decide requirements, screens, and exception handling, and test before use.",
    ],
    interestsTitle: "Roles I am seeking",
    preferenceLabel: ["First preference", "Second preference", "Third preference"],
    projectsTitle: "More work",
    projectsBody: "Sales forecast and document search demos, a recorder, a hotel booking demo, and web production.",
    viewAll: "Show the rest",
    viewLess: "Show fewer",
    viewDetails: "View project details",
    visit: "Visit site",
    close: "Close",
    nextImage: "View another screen",
    contactTitle: "Tell me about\nthe work.",
    contactBody: "It is fine to start with “could this task become a system?” Reach me on Wantedly.",
    contactPrimary: "Connect on Wantedly",
    contactSecondary: "View GitHub",
    footer: "R.T. From field insight to better workflows.",
    language: "日本語",
    motionOff: "Reduce motion",
    motionOn: "Enable motion",
    modalLabel: "Project details",
    workNote: "Details separate systems in use from demos and prototypes, with my role and verified results.",
  },
} as const;

const projectEntries: Project[] = [
{
  id: "retail-forecast", number: "",
  title: { ja: "小売の販売数予測", en: "Retail Sales Forecast" },
  category: { ja: "データ分析", en: "Data analysis" },
  summary: { ja: "10店舗×50商品の4週間先の販売数を予測。3方式を過去13回の模擬運用で比較し、季節調整の方式を採用しました。", en: "Forecasts four weeks of sales for 10 stores × 50 items. Compared three methods over 13 simulated runs and chose a seasonal one." },
  detail: { ja: "週1回の発注を想定し、店舗・商品ごとの週間販売数を4週間先まで予測しました。方式の選択に使っていない最終4週間で、平均誤差（MAE）は14.08個。前年同週の実績を使う方式は22.14個、直近4週平均は109.20個でした。予測に未来の情報が混ざらないことも確認しています。実店舗での運用実績はありません。", en: "Weekly sales per store and item, four weeks ahead, for a weekly ordering cycle. On the final four weeks, held out from method selection, mean absolute error was 14.08 units, against 22.14 for the same week last year and 109.20 for a recent four-week average. I checked that no future data leaked into forecasts. It has not been deployed in a live store." },
  image: "/sites/ryutaro/retail-forecast-cover.jpg",
  fullImage: "/sites/ryutaro/retail-forecast-report.jpg",
  longImage: true,
  alt: { ja: "3つの予測方式の平均誤差を比べた報告書の画面", en: "Report page comparing the mean error of three forecast methods" },
  tags: [{ ja: "Python", en: "Python" }, { ja: "需要予測", en: "Forecasting" }],
  badge: { ja: "報告書の一部", en: "Report excerpt" },
  status: { ja: "2026年12月・コード非公開", en: "December 2026 · source not published" },
},
{
  id: "whitepaper-rag", number: "",
  title: { ja: "白書を調べるチャット", en: "White Paper Research Chat" },
  category: { ja: "資料検索AI", en: "Document search AI" },
  summary: { ja: "340ページの公開資料を対象に、根拠ページを示して回答。資料にない内容は回答を保留します。", en: "Answers from a 340-page public document with page evidence, and holds back when the answer is not in it." },
  detail: { ja: "公開されている2024年版ものづくり白書（340ページ）を対象にした調査チャットです。キーワード検索（BM25）とベクトル検索を併用し、手元のパソコンで動くAIが根拠ページを示して回答します。資料内の固定21問はすべて正答しました。別に用意した4問では、完全な正答2問、部分的な正答1問、適切な保留1問でした。", en: "A research chat over the public 2024 Japanese Manufacturing White Paper (340 pages). It combines BM25 keyword search with vector search, and a locally run model answers with page evidence. All 21 fixed in-document questions were answered correctly; on four separate questions: two fully correct, one partly correct, one appropriately withheld." },
  image: "/sites/ryutaro/whitepaper-rag-screen.jpg",
  alt: { ja: "質問を入力する調査チャットと、回答の根拠を表示する欄の画面", en: "Research chat screen with a question box and an evidence panel" },
  tags: [{ ja: "Python", en: "Python" }, { ja: "RAG", en: "RAG" }, { ja: "ローカルLLM", en: "Local LLM" }],
  badge: { ja: "実画面", en: "Actual screen" },
  status: { ja: "2026年12月・コード非公開", en: "December 2026 · source not published" },
},
{
  "id": "hospital-inventory",
  "number": "11",
  "title": {
    "ja": "病院向け在庫・発注業務の自動化",
    "en": "Hospital Inventory and Ordering Automation"
  },
  "category": {
    "ja": "業務自動化・非公開",
    "en": "Workflow automation · confidential"
  },
  "summary": {
    "ja": "備品の在庫が発注点に達すると担当者に通知。AIが発注メールの下書きを用意し、担当者が確認して送信できます。",
    "en": "When a supply reaches its reorder point, staff receive an alert and an AI-drafted order email to review and send."
  },
  "detail": {
    "ja": "病院の備品管理システムを、サポートも含めて約7か月（2026年6月～12月）担当しました。在庫表とプリンターを連携し、残数が設定値まで減ると発注時期を自動で通知します。担当者は画面横のチャットで対象品目を確認し、AIが下書きした発注メールを見直してから送信できます。画像は架空の備品データを使った参考画面です。実際の院内画面や医療機関名は掲載していません。",
    "en": "I built and supported this hospital supplies system over about seven months (June–December 2026). It links the inventory register to a printer and notifies staff when stock reaches a preset reorder level. Staff can check the items in the chat sidebar, review the order email drafted by AI, and send it themselves. The reference screen uses fictional supply data; it does not show the actual hospital interface or identify the institution."
  },
  "image": "/sites/ryutaro/hospital-inventory-reference.webp",
  "alt": {
    "ja": "参考画面：架空の備品を使った在庫一覧と、発注時期を知らせるチャット欄",
    "en": "Reference screen: a fictional supplies register beside a chat panel with reorder reminders"
  },
  "tags": [
    {
      "ja": "在庫管理",
      "en": "Inventory"
    },
    {
      "ja": "プリンター連携",
      "en": "Printer integration"
    },
    {
      "ja": "自動通知",
      "en": "Automated alerts"
    },
    {
      "ja": "AI連携",
      "en": "AI integration"
    }
  ],
  "badge": {
    "ja": "参考イメージ（架空データ）",
    "en": "Reference screen · fictional data"
  },
  "status": {
    "ja": "非公開・約7か月（2026年6月～12月）",
    "en": "Confidential · approx. 6 months"
  }
},
{
  "id": "meeting-recorder",
  "number": "11",
  "title": {
    "ja": "画面・音声録画ツール",
    "en": "Screen and Audio Recorder"
  },
  "category": {
    "ja": "録画・会話支援／Windows",
    "en": "Recording and conversation support · Windows"
  },
  "summary": {
    "ja": "会議や作業の画面、PC音声、マイクを記録するWindowsツール。会話中の質問に対し、登録資料に基づく回答候補を表示するAI支援も試作しました。",
    "en": "A Windows tool that records the screen, system audio, and microphone during meetings or work. It includes a prototype that suggests answers to live questions using reference materials."
  },
  "detail": {
    "ja": "会議や作業を記録し、必要な場面を振り返るためのWindowsツールです。画面全体・ウィンドウ・範囲を選んで録画し、PC音声とマイクを別トラックで保存してMP4へまとめる構成。録画中のマーカー、一覧、切り出しにも対応しています。制作約2か月・サポート込み約3か月。録画前には参加者への通知や各サービスの規約を確認します。",
    "en": "A Windows tool for recording and reviewing meetings or work sessions. It supports full-screen, window, and region capture, separate system-audio and microphone tracks, MP4 mixing, markers, recording lists, and trimming. Approximately two months to develop and three months including support. Participant notice and service terms should be checked before recording."
  },
  "image": "/sites/ryutaro/meeting-recorder-ui.jpg",
  "alt": {
    "ja": "録画待機中の実画面。画面の選択、PC音声、マイク、録画設定が表示されている。",
    "en": "Actual idle recorder screen showing screen selection, system audio, microphone, and recording settings."
  },
  "tags": [
    {
      "ja": "Python / Tkinter",
      "en": "Python / Tkinter"
    },
    {
      "ja": "FFmpeg",
      "en": "FFmpeg"
    },
    {
      "ja": "WASAPI",
      "en": "WASAPI"
    }
  ],
  "badge": {
    "ja": "録画ツールの実画面",
    "en": "Actual recorder screen"
  },
  "status": {
    "ja": "Windowsツール・ソース非公開",
    "en": "Windows tool · source not published"
  }
},
{
  "id": "hotel-demo",
  "number": "12",
  "title": {
    "ja": "ホテル予約システム",
    "en": "Hotel Booking System"
  },
  "category": {
    "ja": "予約システム・導入済み",
    "en": "Booking system · deployed"
  },
  "summary": {
    "ja": "予約一覧・空室・料金を確認できる管理画面と、宿泊者向けの予約画面を制作。",
    "en": "Built the management dashboard for bookings, availability, and rates, and a separate booking screen for guests."
  },
  "detail": {
    "ja": "ホテル予約管理システムを制作し、ホテルに導入しました（2026年7月～12月、約6か月）。管理側はダッシュボード、予約一覧、空室・料金の確認、ホテル切り替えに対応。宿泊者向け予約画面も用意しています。参考画面とリンク先は、架空データを表示した確認用の画面です。閲覧にはChatGPTログインが必要です。",
    "en": "Built a hotel booking management system and deployed it at a hotel (July–December 2026, about six months). It includes a dashboard, a reservation list, availability and rates, switching between hotels, and a separate guest booking screen. The reference image shows the actual interface with fictional data. The linked site is a preview with fictional data and requires ChatGPT sign-in."
  },
  "image": "/sites/ryutaro/hotel-demo-dashboard.jpg",
  "alt": {
    "ja": "架空のホテルデータを使ったダッシュボードの参考画面。",
    "en": "Reference screenshot of the booking dashboard using fictional hotel data."
  },
  "tags": [
    {
      "ja": "予約UI",
      "en": "Booking UI"
    },
    {
      "ja": "管理画面",
      "en": "Admin dashboard"
    }
  ],
  "badge": {
    "ja": "参考画面",
    "en": "Reference screenshot"
  },
  "href": "https://staynote-hotel-demo-ryu.ryuuuta6o.chatgpt.site/",
  "status": {
    "ja": "約6か月・閲覧にはChatGPTログインが必要",
    "en": "About six months · ChatGPT sign-in required"
  }
},
  {
    id: "kyn", number: "01",
    title: { ja: "KYNエアコンサービス", en: "KYN Air Conditioning Service" },
    category: { ja: "サービスサイト", en: "Service website" },
    summary: { ja: "エアコンサービスの内容と相談導線を伝えるWebサイト。", en: "A service website communicating air-conditioning work and contact routes." },
    detail: { ja: "サービス内容を分かりやすく並べ、問い合わせまでの導線を整理した制作実績です。公開サイトのリンクを掲載しています。成果数値は掲載していません。", en: "A website that presents the service and organizes a route to inquiry. A public link is available. No measured outcomes are presented." },
    image: "/sites/ryutaro/kyn-aircon-cover.jpg",
    alt: { ja: "KYNエアコンサービスのWebサイト画面", en: "KYN Air Conditioning Service website screen" },
    tags: [{ ja: "Webサイト", en: "Website" }, { ja: "導線設計", en: "User flow" }],
    badge: { ja: "サイト画面", en: "Website screen" },
    href: "https://kynacservice.com/",
    status: { ja: "2026年5月～11月", en: "May–November 2026" },
  },
  {
    id: "aircon-lp", number: "02",
    title: { ja: "エアコンクリーニングLP", en: "Air Conditioner Cleaning LP" },
    category: { ja: "ランディングページ", en: "Landing page" },
    summary: { ja: "サービスの特徴から問い合わせへつなぐ長尺LP。", en: "A long-form landing page from service benefits to inquiry." },
    detail: { ja: "サービスの説明と問い合わせ導線をひと続きで見せるランディングページです。縦長の実画面を拡大表示で確認できます。集客の成果数値は確認できていません。", en: "A landing page linking service explanation to inquiry. Its actual long-form screen is available in the expanded view. Acquisition results have not been verified." },
    image: "/sites/ryutaro/ouchi-aircon-lp-cover.jpg",
    fullImage: "/sites/ryutaro/ouchi-aircon-lp-full.jpg",
    longImage: true,
    alt: { ja: "エアコンクリーニングLPの実際の画面", en: "Actual screen of the air conditioner cleaning landing page" },
    tags: [{ ja: "LP", en: "Landing page" }, { ja: "縦長画面", en: "Long-form screen" }],
    badge: { ja: "LP実画面", en: "Actual LP screen" },
    href: "https://ouchi-aircon-lp.vercel.app/",
    status: { ja: "2026年6月", en: "June 2026" },
  },
  {
    id: "settlement", number: "04",
    featured: true,
    title: { ja: "案件受付・見積・協力会社への発注・精算を管理する業務システム", en: "Business System for Intake, Estimates, Partner Orders, and Settlement" },
    cardTitle: { ja: "案件受付・見積・発注・精算システム", en: "Intake, Estimate, Order & Settlement System" },
    dialogSubtitle: { ja: "自分の実務の受付から協力会社への発注・精算まで", en: "From case intake to partner orders and settlement in my own work" },
    category: { ja: "自分の実務・実運用", en: "Personal workflow · in use" },
    summary: { ja: "受付から協力会社への発注・精算までをひとつの流れで管理。2026年10月時点で3か月間、実務で使用しました。", en: "One workflow from intake through partner orders and settlement. As of October 2026: three months in use." },
    detail: { ja: "家電修理の実務で使っている管理システムです。受付から見積、協力会社への発注、手数料・紹介料の精算までを扱います。", en: "A system used in my own field-service workflow. It covers intake, estimates, orders to partner contractors, and settlement of service and referral fees." },
    image: "/sites/ryutaro/settlement-workflow.svg",
    alt: { ja: "案件受付、見積、協力会社への発注、精算の順につながる業務フロー図", en: "Workflow diagram: intake, estimate, partner order, and settlement" },
    tags: [{ ja: "業務設計", en: "Workflow design" }, { ja: "AI活用", en: "AI-assisted build" }, { ja: "人による確認", en: "Human review" }],
    badge: { ja: "業務フロー図", en: "Workflow diagram" },
    status: { ja: "自分の実務で実運用", en: "In use in my own work" },
    screens: [
      { image: "/sites/ryutaro/settlement-intake.jpg", caption: { ja: "受付の入力。スクリーンショットからの自動入力にも対応しています。", en: "Case intake, with autofill from a screenshot." } },
      { image: "/sites/ryutaro/settlement-roles.jpg", caption: { ja: "役割、集金者、内訳を案件ごとに設定します。", en: "Roles, collector, and breakdown are set per case." } },
      { image: "/sites/ryutaro/settlement-dashboard.jpg", caption: { ja: "未精算の支払い指示をまとめて確認します。", en: "Unsettled payment instructions in one view." } },
    ],
    caseStudy: {
      sections: [
        {
          heading: { ja: "01　業務上の課題", en: "01 · The business problem" },
          body: { ja: "受付・見積・発注・精算の情報が分散し、口頭のやり取りや手計算に頼る部分がありました。案件ごとに情報と判断の根拠を確認できるようにすることが課題でした。", en: "Intake, estimates, orders, and settlement information were scattered, with some steps relying on verbal exchanges and manual calculations. I needed to see the information and basis for decisions together for each case." },
        },
        {
          heading: { ja: "02　業務フローと必要な機能", en: "02 · Workflow and requirements" },
          body: { ja: "案件受付、見積、協力会社への発注、手数料・紹介料の按分精算の順に業務を整理。各工程で必要な情報と、人が確認する判断を分けました。", en: "I mapped intake, estimation, partner orders, and the allocation of service and referral fees, separating information needed at each step from decisions that require human review." },
        },
        {
          heading: { ja: "03　構築した仕組み", en: "03 · What I built" },
          body: { ja: "Next.js、TypeScript、Supabaseなどを使用。受付から精算までを案件単位で管理し、発注や精算に必要な情報をひとつの流れで確認できるようにしました。", en: "Built with Next.js, TypeScript, and Supabase. The system organizes work by case and keeps the information needed for partner orders and settlement in one workflow." },
        },
        {
          heading: { ja: "04　本人の担当とAIの活用", en: "04 · My role and AI assistance" },
          body: { ja: "業務フロー・要件の整理、画面や料金ルールの判断、動作確認、運用改善を担当しました。生成AIは、整理した要件を画面やコードに落とし込む構築作業の支援に使いました。", en: "I mapped the workflow, defined requirements, decided on screens and pricing rules, checked behavior, and refined operations. Generative AI assisted with translating those requirements into screens and code." },
        },
        {
          heading: { ja: "05　動作確認と運用上の工夫", en: "05 · Checks and operating safeguards" },
          body: { ja: "案件の流れや精算の表示を確認し、実務に合わせて改善。例外的な料金計算は自動確定させず、人が根拠を確認して判断する運用にしています。", en: "I checked the case workflow and settlement display, then refined them during use. Exceptional fee calculations are held for human review of the basis before any final decision." },
        },
        {
          heading: { ja: "06　確認できる運用実績", en: "06 · Recorded use" },
          body: { ja: "2026年10月時点で3か月間、受付から精算までの実務で使用しました。", en: "As of October 2026, I had used the system for three months to manage work from intake through settlement." },
        },
      ],
      evidence: [],
    },
  },
  {
    id: "macro", number: "06",
    title: { ja: "経済指標ダッシュボード「Macro Crisis Dashboard」", en: "Macro Crisis Dashboard" },
    category: { ja: "データ可視化", en: "Data visualization" },
    summary: { ja: "31の経済指標を集め、危機の兆しを緑・黄・赤で一覧できるサイト。", en: "A site that tracks 31 economic indicators and flags signs of crisis in green, yellow, and red." },
    detail: { ja: "掲載画像は既存ポートフォリオにある制作時の画面です。公開先の現行表示は画像と異なるため、ここでは制作時の実画面として紹介します。数値の精度や投資成果は示していません。", en: "The screenshot is the original portfolio's production screen. The current live destination looks different, so it is presented here as a historical project screen. No claims are made about data accuracy or investment outcomes." },
    image: "/sites/ryutaro/macro-dashboard.webp",
    alt: { ja: "世界経済リスクダッシュボードの制作時の画面", en: "Production screen of the Global Economic Risk Dashboard" },
    tags: [{ ja: "ダッシュボード", en: "Dashboard" }, { ja: "情報整理", en: "Information design" }],
    badge: { ja: "制作時の画面", en: "Production screen" },
    status: { ja: "2026年6月～現在・公開中", en: "June 2026 – present · live" },
    href: "https://macro-crisis-dashboard.vercel.app/",
  },
{
  "id": "ouchi",
  "number": "07",
  "title": {
    "ja": "Web制作・集客導線の改善",
    "en": "Web Production and Inquiry Journeys"
  },
  "cardTitle": {
    "ja": "Web制作・集客導線",
    "en": "Web and Inquiry Journeys"
  },
  "dialogSubtitle": {
    "ja": "SNS・SEO記事・Googleビジネスプロフィール・AIO",
    "en": "Social Media, SEO Content, Google Business Profile & AIO"
  },
  "category": {
    "ja": "Web制作・運用改善",
    "en": "Web production & ongoing improvement"
  },
  "summary": {
    "ja": "サイト制作と問い合わせ導線の整備に加え、SNS運用、SEO記事の執筆・公開、Googleマップの投稿、AI検索に向けた情報整備に取り組んでいます。",
    "en": "Website production and inquiry journeys, alongside social media operation, SEO article writing and publishing, Google Maps posts, and information improvements for AI search."
  },
  "detail": {
    "ja": "サービス内容や現場で受ける質問をもとに、Webサイトの情報とフォーム・LINEへの導線を整理。SNS運用、SEO記事の執筆・公開、Googleビジネスプロフィールでの投稿を行い、検索と相談の接点を増やしています。AIOでは、AIが読み取りやすい情報構造、構造化情報、説明するテーマの充実に取り組んでいます。成果への因果関係を断定せず、実施内容と計測結果を分けて紹介します。",
    "en": "Organize service information and routes to forms and LINE around real field-service questions. Activities include social media operation, writing and publishing SEO articles, and Google Business Profile posts. AIO work focuses on accessible information structure, structured information, and topic coverage for AI search. Activities are distinguished from measured outcomes without claiming causation."
  },
  "image": "/sites/ryutaro/ouchi-homepage-cover.jpg",
  "alt": {
    "ja": "制作したサービスサイトの画面",
    "en": "Service website project screen"
  },
  "tags": [
    {
      "ja": "Web・SNS",
      "en": "Web & social"
    },
    {
      "ja": "SEO記事",
      "en": "SEO articles"
    },
    {
      "ja": "Googleマップ・AIO",
      "en": "Google Maps & AIO"
    }
  ],
  "badge": {
    "ja": "サイト画面",
    "en": "Website screen"
  },
  "href": "https://ouchi-nandemoya.com/",
"caseStudy":{
  "sections": [
{"heading": {"ja": "AI回答内の出典表示を確認", "en": "Observed citations in AI answers"}, "body": {"ja": "2026/11/18の試験計測で、ChatGPT回答15件のうち3件にサイトのページが出典として表示されました（OpenSEO、ブランド名を含まない質問15件）。順位や改善幅・問い合わせ数を示すものではありません。", "en": "In an OpenSEO test on November 18, 2026, pages from the site appeared as sources in 3 of 15 ChatGPT answers to unbranded queries. This does not indicate rankings, improvement over time, or inquiry volume."}},
    {
      "heading": {
        "ja": "直近の検索データ（同条件・各28日間）",
        "en": "Recent search data · equal 28-day periods"
      },
      "body": {
        "ja": "2026/9/24〜10/21：クリック35、表示1,506、CTR 2.32%。2026/10/22〜11/18：クリック74、表示4,427、CTR 1.67%。クリックは約2.1倍、表示は約2.9倍ですが、CTRは低下しています。",
        "en": "September 24–October 21, 2026: 35 clicks, 1,506 impressions, 2.32% CTR. October 22–November 18: 74 clicks, 4,427 impressions, 1.67% CTR. Clicks increased about 2.1× and impressions about 2.9×, while CTR declined."
      }
    },
    {
      "heading": {
        "ja": "集計条件と読み取り方",
        "en": "Scope and interpretation"
      },
      "body": {
        "ja": "出典：Google Search Console（2026/11/20取得の確定データ）。Web検索、同一ドメインのプロパティ、全ての国・端末、各28日間で比較。通常のWeb検索の集計であり、AI検索での掲載実績ではありません。施策単独の効果、問い合わせ数、売上の増加を証明するものではありません。",
        "en": "Source: Google Search Console finalized data retrieved November 20, 2026. Web search, the same domain property, all countries and devices, two 28-day periods. These are standard web-search metrics, not AI-search visibility results. They do not establish causation from individual changes or prove increased inquiries or revenue."
      }
    }
  ],
  "evidence": []
}
},
  {
    id: "electric-lp", number: "08",
    title: { ja: "法人向け電気工事LP", en: "Commercial Electrical Work LP" },
    category: { ja: "ランディングページ", en: "Landing page" },
    summary: { ja: "法人向けの工事内容と問い合わせ先を整理したLP。", en: "A landing page organizing commercial electrical services and inquiries." },
    detail: { ja: "法人向けのサービス情報を整理し、問い合わせへの流れを示した制作実績です。公開デモのリンクを掲載しています。成果数値は確認できていません。", en: "A project organizing information for business customers and guiding them toward inquiry. A public demo link is available. Measured outcomes have not been verified." },
    image: "/sites/ryutaro/electric-lp-cover.jpg",
    alt: { ja: "法人向け電気工事LPの画面", en: "Commercial electrical work landing page screen" },
    tags: [{ ja: "LP", en: "Landing page" }, { ja: "法人向け", en: "Business audience" }],
    badge: { ja: "LP実画面", en: "Actual LP screen" },
    href: "https://denki-line-lp-demo.vercel.app/",
    status: { ja: "2026年6月", en: "June 2026" },
  },
  {
    id: "banner", number: "09",
    title: { ja: "求人訴求向けバナー", en: "Recruitment Banner" },
    category: { ja: "販促クリエイティブ", en: "Promotional creative" },
    summary: { ja: "求人情報を短い視線の中で伝えるバナー制作。", en: "Banner creative designed to communicate recruitment quickly." },
    detail: { ja: "求人の訴求に使う画像制作実績です。実際の制作画像を拡大して確認できます。配信結果や採用成果は確認できていません。", en: "A recruitment-oriented design project. The actual image can be enlarged. Campaign and hiring results have not been verified." },
    image: "/sites/ryutaro/banner-creative-cover.jpg",
    alt: { ja: "制作した求人訴求向けバナー", en: "Actual recruitment banner design" },
    tags: [{ ja: "バナー", en: "Banner" }, { ja: "求人", en: "Recruitment" }],
    badge: { ja: "制作画像", en: "Actual design" },
    status: { ja: "2024年～2026年1月", en: "2024 – January 2026" },
  },
  {
    id: "line-menu", number: "10",
    title: { ja: "LINEリッチメニュー制作", en: "LINE Rich Menu Design" },
    category: { ja: "UI・販促デザイン", en: "UI and promotional design" },
    summary: { ja: "サービスへの入口を分かりやすく配置したリッチメニュー。", en: "Rich menu designs with clear routes into services." },
    detail: { ja: "カフェ向けとペット関連の2点を掲載しています。画面上の項目と見た目を整えた制作画像です。運用成果は確認できていません。", en: "Two actual designs are shown: one for a cafe and one related to pets. They arrange menu choices and visual cues. Operational results have not been verified." },
    image: "/sites/ryutaro/rich-menu-cafe-cover.jpg",
    alternateImage: "/sites/ryutaro/rich-menu-cat-cover.jpg",
    alt: { ja: "制作したLINEリッチメニューのカフェ向けデザイン", en: "Actual cafe-oriented LINE rich menu design" },
    tags: [{ ja: "LINE", en: "LINE" }, { ja: "リッチメニュー", en: "Rich menu" }],
    badge: { ja: "制作画像", en: "Actual design" },
    status: { ja: "2024年～2026年1月", en: "2024 – January 2026" },
  },
];

const projectOrder = [
  "settlement", "hospital-inventory", "hotel-demo", "macro", "retail-forecast", "whitepaper-rag", "meeting-recorder", "ouchi", "kyn",
  "aircon-lp", "electric-lp", "banner", "line-menu",
];

export const projects: Project[] = projectOrder.map((id, index) => {
  const project = projectEntries.find((entry) => entry.id === id);
  if (!project) throw new Error(`Unknown portfolio project: ${id}`);
  return { ...project, number: String(index + 1).padStart(2, "0") };
});
