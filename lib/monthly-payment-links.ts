/**
 * RBA 月額（サブスクリプション）Payment Link の正本レジストリ。
 *
 * 経緯（2026-12-20 修正）:
 * - 2026-12-15に作成した月額リンク6本は台帳ファイル
 *   （~/workspace/rba-stripe-links-2026-12-15/LINKS.md）にしか存在せず、
 *   サイトコードのどこにも載っていないため、保護者・コーチが
 *   どこからも辿り着けない状態だった。本ファイルがコード側の正本。
 * - URL・IDは2026-12-20にStripe APIで実物照合済み（文字単位で一致）。
 *
 * 掲載状態の考え方（リンクが存在することと、公開申込を受けることは別）:
 * - RTB 5プラン: /ja/rtb/membership・/ja/rtb/payment が
 *   `verifiedRtbCheckout`（app/ja/rtb/checkout.ts）で実照合に通った場合だけ
 *   申込ボタンを出す fail-closed 設計。環境変数と規約同意設定が揃うまでは
 *   先行案内表示のまま（docs/rtb-selling-release.md の手順参照）。
 *   本レジストリのURLをページへ直書きして照合を迂回してはならない。
 * - U15 ELITE: 2027年4月開始・選抜制。募集の線引き（選抜案内と公開申込の
 *   切り分け）は代表判断が未了のため、公開ページの申込ボタンには載せない。
 *   案内メール・個別案内で渡す正規URLは本レジストリのものを使う。
 *   なおこのリンクは登録した月から課金が始まる（4月開始の先行確定に使う
 *   場合は、課金開始時期の扱いを案内文で必ず明示すること）。
 * - U12スクール月謝: 2026-12-20に受け皿（商品・価格・リンク）を新規作成。
 *   会場が候補段階のため、公開ページの申込ボタンには載せない
 *   （u12-school ページの「受け入れが決まってから正式な料金と支払い方法を
 *   ご案内します」の表示が正）。開講決定後に本レジストリのURLで案内する。
 */

export type MonthlyPaymentLink = {
  id: string;
  name: string;
  /** 月額（税込・円） */
  amount: number;
  paymentLinkId: string;
  priceId: string;
  productId: string;
  url: string;
};

/** RTB 月額5プラン。id は app/ja/rtb/catalog.ts の rtbMonthlyPlans と一致させる。 */
export const rtbMonthlyPaymentLinks: readonly MonthlyPaymentLink[] = [
  { id: "base", name: "RTB BASE", amount: 3300, paymentLinkId: "plink_1UmbKpRXDnnSs6XNLWncNger", priceId: "price_1UhktzRXDnnSs6XNYvumeUh2", productId: "prod_rtb_base_20261201", url: "https://buy.stripe.com/cNi5kF423dPSezbcsD7EQ2S" },
  { id: "performance", name: "RTB PERFORMANCE", amount: 8800, paymentLinkId: "plink_1UmbKqRXDnnSs6XNyT6txfZ6", priceId: "price_1Uhku1RXDnnSs6XNCECMD54f", productId: "prod_rtb_performance_20261201", url: "https://buy.stripe.com/7sYaEZgOP4fi0IlcsD7EQ2T" },
  { id: "athlete-2", name: "少人数S&C 月2回", amount: 7700, paymentLinkId: "plink_1UmbKrRXDnnSs6XN3RwmN0BS", priceId: "price_1UhkttRXDnnSs6XNTUcBaQcZ", productId: "prod_rtb_athlete_2_20261201", url: "https://buy.stripe.com/aFa00lbuveTWbmZ64f7EQ2U" },
  { id: "athlete-4", name: "少人数S&C 月4回", amount: 13200, paymentLinkId: "plink_1UmbKtRXDnnSs6XNb6zo2IgQ", priceId: "price_1UhktvRXDnnSs6XNHO5mEwjG", productId: "prod_rtb_athlete_4_20261201", url: "https://buy.stripe.com/7sY6oJ1TVh243Ux1NZ7EQ2V" },
  { id: "athlete-8", name: "少人数S&C 月8回", amount: 24200, paymentLinkId: "plink_1UmbKuRXDnnSs6XNev6HzyQY", priceId: "price_1UhktxRXDnnSs6XNLyH5gRHz", productId: "prod_rtb_athlete_8_20261201", url: "https://buy.stripe.com/5kQ3cx0PR9zCezb64f7EQ2W" },
] as const;

/** RBA U15 ELITE（2027年4月開始・定員10名・選抜制）。公開申込ボタンには載せない（冒頭コメント参照）。 */
export const u15EliteMonthlyPaymentLink: MonthlyPaymentLink = {
  id: "u15-elite",
  name: "RBA U15 ELITE",
  amount: 16500,
  paymentLinkId: "plink_1UmbKvRXDnnSs6XNmYiqkfbz",
  priceId: "price_1UmHRORXDnnSs6XNBYIZELRy",
  productId: "prod_rba_u15_elite_202704",
  url: "https://buy.stripe.com/8x2dRbdCD7ru8aNakv7EQ2X",
};

/** RBA U12スクール（仙台）月会費。2026-12-20作成。会場確定後に案内する受け皿（冒頭コメント参照）。 */
export const u12SchoolMonthlyPaymentLink: MonthlyPaymentLink = {
  id: "u12-school",
  name: "RBA U12スクール（仙台）月会費",
  amount: 8900,
  paymentLinkId: "plink_1UofQSRXDnnSs6XNuNr3f0KT",
  priceId: "price_1UofQNRXDnnSs6XNpdhhdkP6",
  productId: "prod_VqM8kYHrRUEb3h",
  url: "https://buy.stripe.com/9B6fZj7ef136cr30JV7EQ3O",
};

export const allMonthlyPaymentLinks: readonly MonthlyPaymentLink[] = [
  ...rtbMonthlyPaymentLinks,
  u15EliteMonthlyPaymentLink,
  u12SchoolMonthlyPaymentLink,
];
