import type { Locale, Localized } from "./portfolio";

// 代表実績の3件。見出し順は「課題→作ったもの→担当→AIと人の確認→結果→技術」。
export const casesIntro = {
  ja: { title: "代表実績", body: "自分の実務で使った仕組みと、導入先で利用中の仕組み2件です。どれも最後は人が確認する流れにしています。", detail: "画面と詳細を見る" },
  en: { title: "Featured work", body: "A system used in my own work and two in use at client sites. In each, a person makes the final check.", detail: "Screens and details" },
} satisfies Record<Locale, Record<string, string>>;

const keys = {
  ja: ["課題", "作ったもの", "担当", "AIと人の確認", "結果", "技術"],
  en: ["Problem", "What I built", "My role", "AI and human checks", "Result", "Technology"],
};

type Case = { id: string; name: Localized; status: Localized; caption: Localized; rows: Record<Locale, [string, string][]> };

const make = (id: string, name: Localized, status: Localized, caption: Localized, ja: string[], en: string[]): Case => ({
  id, name, status, caption,
  rows: { ja: ja.map((value, i) => [keys.ja[i], value]), en: en.map((value, i) => [keys.en[i], value]) },
});

export const featuredCases: Case[] = [
  make("settlement",
    { ja: "受付から精算までを、案件ごとに管理", en: "Intake to settlement, case by case" },
    { ja: "実運用（自分の実務）", en: "Used in my own work" },
    { ja: "業務の流れを示した図です。", en: "Diagram of the workflow." },
    ["受付・見積・発注・精算の情報が分かれ、口頭のやり取りと手計算に頼っていました。", "受付・見積・協力会社への発注・手数料の精算を、案件単位で扱う業務システム。", "要件定義、設計、実装、テスト、実務での運用と改善。", "生成AIは構築の支援に使いました。例外的な料金は自動で確定せず、人が根拠を確認します。", "2026年10月時点の記録で、月平均約50件を扱いました。", "Next.js、TypeScript、Supabase"],
    ["Intake, estimate, order, and settlement data were scattered and relied on verbal handoffs and manual math.", "A case-based system for intake, estimates, partner orders, and fee settlement.", "Requirements, design, implementation, testing, and improvements in daily use.", "Generative AI assisted the build. Exceptional fees are never finalized without a person checking the basis.", "About 50 cases a month on average, per records as of October 2026.", "Next.js, TypeScript, Supabase"]),
  make("hospital-inventory",
    { ja: "備品の発注時期を知らせ、メールを下書き", en: "Reorder alerts and drafted order emails" },
    { ja: "導入先で利用中", en: "In use at the client site" },
    { ja: "架空の備品データを使った参考画面です。", en: "Reference screen with fictional data." },
    ["備品の残数確認と発注の準備を、担当者がその都度行う必要がありました。", "在庫と発注点の管理、発注時期の通知、帳票印刷、発注メールの下書きを行う仕組み。", "要件定義、設計、実装、テスト、保守運用（約7か月）。", "AIはメール文の下書きまで。担当者が確認してから送信します。", "構築とサポートを終え、導入先で利用が続いています。施設名と実データは非公開です。", "OpenAI API、在庫管理・通知・印刷連携"],
    ["Staff had to check stock levels and prepare orders by hand each time.", "Stock and reorder-point management, alerts, printed reports, and drafted order emails.", "Requirements, design, implementation, testing, and maintenance over about seven months.", "AI only drafts the email. Staff review it before sending.", "Delivered and supported; still in use. The facility and its data are confidential.", "OpenAI API, inventory rules, alerts, printing"]),
  make("photo-estimate",
    { ja: "現場写真から、見積もりの候補を出す", en: "Suggested estimate items from site photos" },
    { ja: "導入先で利用中", en: "In use at a client site" },
    { ja: "集計画面。表示はデモデータです。", en: "Dashboard with demo data." },
    ["写真と料金表を行き来しながら、工事項目と確認事項を整理する必要がありました。", "写真と工事条件から候補を出し、料金表の計算ルールで概算して、履歴を残す画面。", "要件定義、設計、実装、動作検証。", "AIは工事項目と確認事項の候補まで。金額は料金ルールで計算し、担当者が確定します。", "実際の工事写真で候補が表示されることを確認し、導入先で利用されています。", "Next.js、TypeScript、Supabase、Claude、sharp、Zod"],
    ["Sorting work items and open questions meant going back and forth between photos and a price list.", "Screens that suggest items from photos and job conditions, price them by rule, and keep history.", "Requirements, design, implementation, and testing.", "AI only suggests items and questions. Pricing rules calculate; a person confirms.", "Confirmed suggestions with real job-site photos; in use at a client site.", "Next.js, TypeScript, Supabase, Claude, sharp, Zod"]),
];
