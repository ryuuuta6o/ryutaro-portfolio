import { projects as baseProjects, type Project } from "./portfolio";
export { careerInterests, copy, identity, type Locale, type Project, type ProjectEvidence } from "./portfolio";

const estimate: Project = {
    id: "photo-estimate", number: "",
    title: { ja: "見積もりAIエージェント：写真から工事の概算へ", en: "Estimation agent: from site photos to a quote" },
    category: { ja: "見積支援・導入先で利用中", en: "Estimation support · in use" },
    summary: { ja: "現場写真、工事条件、料金表、見積履歴を扱う見積もり支援。写真から工事項目の候補を出し、導入先で利用されています。", en: "Estimate support for photos, job conditions, a price list, and history. It suggests work items from photos and is in use at a client site." },
    detail: { ja: "現場写真と工事条件を入力して概算と履歴を扱う仕組みを、Next.jsとSupabaseでつくりました。実際に現場写真を入力し、AIが工事項目の候補を表示するところまで本人が実機で確認しました。根拠や追加確認事項を整理することも設計に含めています。概算には料金表と計算ルールを使い、担当者が内容を確認・修正します。画面内の数値はデモデータです。", en: "I built an estimate and history workflow with Next.js and Supabase. I entered a site photo and verified on my device that the AI displayed suggested line items. Explanations and follow-up questions are also part of the design. The estimate uses price-list rules; a person checks and adjusts the result. The screen shows demo data." },
    image: "/sites/ryutaro/photo-estimate-agent-full.jpg",
    alt: { ja: "デモデータを表示した見積もり支援の集計画面", en: "Estimate dashboard with demo data" },
    tags: [{ja:"料金ルール", en:"Pricing rules"}, {ja:"人による確認", en:"Human review"}],
    badge: { ja: "画面・デモデータ", en: "Screen · demo data" },
    status: { ja: "導入先で利用中", en: "In use at a client site" },
  };

const recording = {
  ja: "テスト録画で、操作バーと録画枠が保存したMP4に映らないことを確認しました。会話中の音声を文字に起こし、質問を検出して、登録資料に基づく回答候補を表示するAIアシストも試作し、実機で確認しました。返答する内容は利用者が選びます。",
  en: "A test recording confirmed that the control bar and recording border stayed out of the saved MP4. I also prototyped and tested AI assistance that transcribes speech during a conversation, detects questions, and displays suggested replies based on reference materials. The user decides what to say.",
};

const cases = baseProjects.map(p => p.id !== "meeting-recorder" ? p : {
  ...p, detail: { ja: p.detail.ja + recording.ja, en: p.detail.en + " " + recording.en },
});
export const projects: Project[] = [
  ...cases.slice(0, 5), estimate, ...cases.slice(5),
].map((p, index) => ({ ...p, number: String(index + 1).padStart(2, "0") }));
