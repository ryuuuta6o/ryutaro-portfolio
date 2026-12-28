import type { Locale, Localized } from "./portfolio";

type Status = "live" | "client" | "demo" | "proto";

export const statusLabels: Record<Status, Localized> = {
  live: { ja: "実運用", en: "In use" },
  client: { ja: "導入先で利用中", en: "In use by a client" },
  demo: { ja: "デモ", en: "Demo" },
  proto: { ja: "試作", en: "Prototype" },
};

const t = (ja: string, en: string): Localized => ({ ja, en });

export const industries: { id: string; field: Localized; problem: Localized; built: Localized; status: Status; result: Localized }[] = [
  { id: "settlement", field: t("修理・工事", "Repair and construction"), problem: t("受付から精算までの情報が分かれている", "Job data is scattered from intake to settlement"), built: t("受付・見積・発注・精算システム", "Intake-to-settlement system"), status: "live", result: t("月平均約50件（2026年10月時点の記録）", "About 50 cases a month (records as of Oct 2026)") },
  { id: "photo-estimate", field: t("修理・工事", "Repair and construction"), problem: t("写真と料金表を見比べる見積もりに手間がかかる", "Estimating from photos and price lists takes effort"), built: t("写真見積もり支援AI", "Photo estimate assistant"), status: "client", result: t("実際の工事写真で候補表示を確認", "Suggestions confirmed with real job photos") },
  { id: "hospital-inventory", field: t("医療", "Healthcare"), problem: t("備品の残数確認と発注準備に手がかかる", "Checking supplies and preparing orders by hand"), built: t("在庫管理と発注メールの下書き", "Inventory alerts and drafted orders"), status: "client", result: t("利用が継続（施設名は非公開）", "Still in use (facility confidential)") },
  { id: "hotel-demo", field: t("宿泊", "Hotels"), problem: t("予約・空室・料金をまとめて確認したい", "See bookings, availability, and rates together"), built: t("予約画面と管理画面", "Booking and admin screens"), status: "client", result: t("ホテルに導入済み", "Deployed at a hotel") },
  { id: "retail-forecast", field: t("小売", "Retail"), problem: t("発注前に、数週間先の販売数の目安がほしい", "Orders need a sales outlook weeks ahead"), built: t("4週間先の販売数予測", "Four-week sales forecast"), status: "demo", result: t("平均誤差14.08個（前年同週方式は22.14個）", "Mean error 14.08 units (last-year baseline 22.14)") },
  { id: "whitepaper-rag", field: t("製造・社内文書", "Manufacturing and documents"), problem: t("長い資料から根拠を探すのに時間がかかる", "Finding evidence in long documents is slow"), built: t("根拠ページを示す調査チャット", "Research chat that cites pages"), status: "demo", result: t("資料内の固定21問に正答", "Correct on 21 fixed in-document questions") },
  { id: "ouchi", field: t("地域の住宅サービス", "Local home services"), problem: t("検索から相談につながる情報を整えたい", "Turn searches into inquiries"), built: t("サイト制作とSEO／AIO", "Website, SEO and AI search"), status: "live", result: t("検索クリック35→74件（28日間の比較）", "Search clicks 35 → 74 (28-day periods)") },
  { id: "meeting-recorder", field: t("会議・面談", "Meetings"), problem: t("話した内容をあとで振り返りたい", "Review what was said afterwards"), built: t("録画ツールと回答候補の表示", "Recorder with reply suggestions"), status: "proto", result: t("録画は実装、AIの回答支援は試作", "Recorder built; AI replies prototyped") },
];

export const industryCopy = {
  ja: { title: "業種別の改善例", body: "お困りごとに近い行から、作ったものを開けます。実際に使われているものと、デモ・試作は分けて書いています。", heads: ["業種", "困りごと", "作ったもの", "状態と結果"] },
  en: { title: "Examples by industry", body: "Open the work closest to your problem. Systems in real use are marked apart from demos and prototypes.", heads: ["Field", "Problem", "What I built", "Status and result"] },
} satisfies Record<Locale, { title: string; body: string; heads: string[] }>;

export const requestGuide = {
  ja: {
    title: "お願いできること",
    can: "頼める内容",
    canItems: ["業務の聞き取りと整理、要件づくり", "受付・在庫・予約・精算などの業務用Webアプリ", "生成AIの組み込み（写真や文書からの抽出、下書き、資料検索チャット）", "Webサイト・LPの制作と検索まわりの改善"],
    flow: "進め方",
    flowItems: ["いまの業務の流れと困りごとを聞く", "AIに任せる部分と、人が確認する部分を決める", "小さく作り、実際の画面とデータで確かめる", "使いながら直す"],
    terms: [["働き方", "正社員を希望しています。業務委託も相談できます。"], ["場所", "名古屋周辺、またはフルリモート。"], ["経験がないこと", "大人数でのチーム開発と、Java・AWSの実務経験はありません。PHPは生成AIを使った制作のみです。"]],
  },
  en: {
    title: "What you can ask me to do",
    can: "Work I take on",
    canItems: ["Interviewing, workflow mapping, and requirements", "Business web apps for intake, inventory, bookings, and settlement", "Generative AI features: extraction from photos and documents, drafting, document search chat", "Websites, landing pages, and search improvements"],
    flow: "How I work",
    flowItems: ["Hear how the work runs now and where it hurts", "Decide what AI does and what people check", "Build small and test with real screens and data", "Refine it in use"],
    terms: [["Engagement", "I am looking for a full-time role; contract work is also open to discussion."], ["Location", "Around Nagoya, or fully remote."], ["Not experienced in", "Large-team development, or professional work with Java or AWS. PHP only through AI-assisted builds."]],
  },
};

export const career = {
  ja: {
    title: "経歴",
    items: [["2023年1月〜現在", "個人事業・業務委託", "Web制作・AIを活用したシステム開発・家電修理。業務Webアプリの構築と改善、Webサイト・LP・バナーの制作、家電の訪問修理。"], ["2019年7月〜2022年5月", "会社員", "通信系の構築、お客様のホームページ制作・改善（HTML・CSS・JavaScript）、家電の故障診断・修理。"], ["2012年4月〜2018年12月", "会社員", "昇降機の保守・点検、故障対応・修理。"]],
    license: "資格：第二種電気工事士、普通自動車第二種運転免許",
  },
  en: {
    title: "Career",
    items: [["Jan 2023 – present", "Self-employed", "Web production, AI-assisted system development, and appliance repair: business web apps, websites, landing pages, banners, and on-site repair."], ["Jul 2019 – May 2022", "Company employee", "Communications system builds, client website production (HTML, CSS, JavaScript), appliance diagnosis and repair."], ["Apr 2012 – Dec 2018", "Company employee", "Elevator maintenance, inspection, and fault repair."]],
    license: "Licenses: Class 2 Electrician, Class 2 ordinary vehicle driver's license",
  },
};
