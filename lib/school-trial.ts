/**
 * RBAスクール体験（仙台・U15）の申込設定。
 *
 * 決定事項（2026-12-20 西尾代表）:
 * - 体験料は1,500円（税込）。体験後にご入会いただいた場合、体験料は入会金から全額差し引く。
 * - 申込はこのページのフォーム入力 → 専用Stripe決済リンクでの決済完了をもって受付確定とする
 *   （申込と決済を一体にする。月会費など入会後の決済は、従来どおり条件確認後の個別案内）。
 *
 * 入力項目の保存先（2026-12-20 永続化ギャップ修正）:
 * - このフォームで入力するのは、保存先がある項目だけに絞る。
 *   メールアドレスは prefilled_email で決済画面へ引き継ぎ、学年ときっかけは
 *   client_reference_id（英数字・ハイフン・アンダースコアのみ可）にコードで載せて
 *   Stripeの決済セッションに残す（例: u15trial-m2-instagram）。
 * - お子様のお名前・ご希望の体験日は、決済リンクのカスタム項目（必須）で集める。
 *   フォーム側では聞かない（二重入力と入力消失を防ぐ）。
 * - 保護者氏名（カスタム項目3枠目）と電話番号（phone_number_collection）は
 *   決済リンク側への追加が承認待ち。追加が完了するまで、保護者氏名と電話番号は
 *   どこにも保存されないため、公開前にリンク更新と再取得確認を必ず行うこと。
 *   カスタム項目は最大3件（Stripe API仕様で確認済み）。
 *
 * - trialDatesJanuary2027: 2027年1月のU15開催は木曜（7・14・21・28日）のうち月3回。
 *   開催日が確定したら、この一覧を実際の開催日だけに差し替えること。
 * - 会場名: 現在は「仙台市太白区」まで。施設の利用条件・区分の確認が取れたら実名に差し替えること。
 */

export const schoolTrialStripeUrl = "https://buy.stripe.com/dRmfZj5678vygHj0JV7EQ3N";

export const schoolTrialFee = 1500;

/** code は client_reference_id に載せる値。英数字・ハイフン・アンダースコア以外は使わない。 */
export const schoolTrialGrades = [
  { code: "g6", label: "小学6年生" },
  { code: "m1", label: "中学1年生" },
  { code: "m2", label: "中学2年生" },
  { code: "m3", label: "中学3年生" },
] as const;

export const schoolTrialSources = [
  { code: "instagram", label: "Instagram" },
  { code: "website", label: "ホームページ" },
  { code: "friend", label: "友人・知人の紹介" },
  { code: "team_school", label: "所属チーム・学校の紹介" },
  { code: "other", label: "その他" },
] as const;

/**
 * フォーム入力を決済リンクURLへ引き継ぐ。
 * - prefilled_email: 決済画面のメール欄に事前入力される（保護者が修正可能）。
 * - client_reference_id: 学年・きっかけのコード。決済セッションに保存され、
 *   Stripe側で申込ごとに確認できる。個人情報は載せない。
 */
export function buildSchoolTrialCheckoutUrl(email: string, gradeCode: string, sourceCode: string) {
  const url = new URL(schoolTrialStripeUrl);
  if (email.trim()) url.searchParams.set("prefilled_email", email.trim());
  if (gradeCode && sourceCode) {
    url.searchParams.set("client_reference_id", `u15trial-${gradeCode}-${sourceCode}`);
  }
  return url.toString();
}

/** 2027年1月の木曜。開催はこのうち月3回（確定次第、実開催日に差し替える）。 */
export const trialDatesJanuary2027 = [
  { value: "2027-01-07", label: "2027年1月7日（木）18:00〜19:30" },
  { value: "2027-01-14", label: "2027年1月14日（木）18:00〜19:30" },
  { value: "2027-01-21", label: "2027年1月21日（木）18:00〜19:30" },
  { value: "2027-01-28", label: "2027年1月28日（木）18:00〜19:30" },
] as const;

export const schoolTrialDateNote =
  "※2027年1月は木曜4日のうち月3回の開催です。ご希望日が開催日に当たらない場合は、RBAから別日をご案内します。";
