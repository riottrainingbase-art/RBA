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
 * - 仙台スクール料金の掲載（2026-12-24 リリース候補）: 2027年1月料金の決定を
 *   受け、/ja/sendai-school に「料金とお支払い」セクションを新設し、本レジストリ
 *   のスクールリンク（U12／U15の月額・年払い、入会金）を「入会のご案内を受けた
 *   方のお支払い」として参照する形に改めた。公開はリリース判断に委ねられ、
 *   本番反映までは本番サイトの表示は変わらない。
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

/**
 * 仙台スクール（U12／U15）の決済リンク正本（2026-12-24 リリース候補へ追加）。
 *
 * 経緯:
 * - U15月額¥9,900・年払い¥99,000、U12年払い¥89,000、入会金（共通）¥11,500は
 *   2026-12-21に、入会金（体験経由・差額）¥10,000は2026-12-21〜22に作成され、
 *   台帳（~/workspace/rba-stripe-links-2026-12-15/LINKS.md）にのみ存在した。
 * - 年払い2本は2026-12-22に年会費専用商品へ差し替え済み。差し替え前の
 *   旧リンクは無効化されているため、ここには現行リンクだけを載せる
 *   （旧ID・旧URLは台帳の2026-12-22節を参照）。
 * - 料金は2026-12-21決定の2027年1月料金（U15 ¥9,900／月・入会金はU12と共通で
 *   ¥11,500）。/ja/sendai-school の料金・お支払いセクションが本レジストリを参照する。
 * - 体験（¥1,500）のリンクは lib/school-trial.ts が正本のため、ここには載せない。
 */
export type SchoolPaymentLink = MonthlyPaymentLink & {
  /** month=月額 / year=年払い / once=一回払い */
  cadence: "month" | "year" | "once";
};

/** RBA U15スクール（仙台）月会費 ¥9,900。2026-12-21作成。 */
export const u15SchoolMonthlyPaymentLink: SchoolPaymentLink = {
  id: "u15-school",
  name: "RBA U15スクール（仙台）月会費",
  amount: 9900,
  cadence: "month",
  paymentLinkId: "plink_1Up6EYRXDnnSs6XNk2r7GdgX",
  priceId: "price_1Up6EURXDnnSs6XNzCKsJq6x",
  productId: "prod_VqnqPSBkifCpsM",
  url: "https://buy.stripe.com/8x23cx423eTW62FeAL7EQ3P",
};

/** RBA U15スクール（仙台）年会費 ¥99,000（月額×10・2か月分無料）。2026-12-22差し替え後の現行リンク。 */
export const u15SchoolAnnualPaymentLink: SchoolPaymentLink = {
  id: "u15-school-annual",
  name: "RBA U15スクール（仙台）年会費",
  amount: 99000,
  cadence: "year",
  paymentLinkId: "plink_1Up9pCRXDnnSs6XNsENJF9v0",
  priceId: "price_1Up9p9RXDnnSs6XNdCN1eeXQ",
  productId: "prod_VqrY219xM0iffs",
  url: "https://buy.stripe.com/6oU4gB9mn6nq3UxeAL7EQ3Y",
};

/** RBA U12スクール（仙台）年会費 ¥89,000（月額×10・2か月分無料）。2026-12-22差し替え後の現行リンク。 */
export const u12SchoolAnnualPaymentLink: SchoolPaymentLink = {
  id: "u12-school-annual",
  name: "RBA U12スクール（仙台）年会費",
  amount: 89000,
  cadence: "year",
  paymentLinkId: "plink_1Up9pORXDnnSs6XNsvOOYssP",
  priceId: "price_1Up9pLRXDnnSs6XN7uArT7CA",
  productId: "prod_VqrYainurcQCxN",
  url: "https://buy.stripe.com/14AdRbfKLdPS62F0JV7EQ3Z",
};

/** RBA 入会金（スクール共通・U12／U15）¥11,500。一回払い。2026-12-21作成。 */
export const schoolEnrollmentFeePaymentLink: SchoolPaymentLink = {
  id: "school-enrollment",
  name: "RBA 入会金（スクール共通）",
  amount: 11500,
  cadence: "once",
  paymentLinkId: "plink_1Up6F7RXDnnSs6XNF802YRJw",
  priceId: "price_1Up6F2RXDnnSs6XNAPnDYrb0",
  productId: "prod_VqnqlR377us2yB",
  url: "https://buy.stripe.com/4gM6oJgOP4figHjfEP7EQ3U",
};

/** RBA 入会金（スクール共通・有料体験済みの方専用）¥10,000。体験料¥1,500の相殺後の差額。配布は有料体験済みの方のみ。 */
export const schoolEnrollmentFeeTrialOffsetPaymentLink: SchoolPaymentLink = {
  id: "school-enrollment-trial-offset",
  name: "RBA 入会金（スクール共通・有料体験済みの方専用）",
  amount: 10000,
  cadence: "once",
  paymentLinkId: "plink_1Up71XRXDnnSs6XN2xK64FPs",
  priceId: "price_1Up71NRXDnnSs6XNqgo64oww",
  productId: "prod_VqnqlR377us2yB",
  url: "https://buy.stripe.com/9B600lbuv7ru76J2S37EQ3W",
};

export const schoolPaymentLinks: readonly SchoolPaymentLink[] = [
  { ...u12SchoolMonthlyPaymentLink, cadence: "month" },
  u12SchoolAnnualPaymentLink,
  u15SchoolMonthlyPaymentLink,
  u15SchoolAnnualPaymentLink,
  schoolEnrollmentFeePaymentLink,
  schoolEnrollmentFeeTrialOffsetPaymentLink,
];

/**
 * RTB 少人数S&C 年払い＋ATHLETE ASSESSMENT の決済リンク正本（2026-12-25 追加）。
 *
 * 経緯:
 * - 少人数S&Cの年払い（月額×10＝2か月分無料）は、2026-12-25に代表が承認した
 *   提案P-Aとして新規作成した。BASE／PERFORMANCE年払い（2026-12-21作成）と同じ型で、
 *   既存の月額プラン商品に年額Priceを追加し、リンク側metadataに
 *   purpose=rtb_sc_*_annual を付けた。作成後にStripe APIで読み戻し検証済み
 *   （active=true／金額・年次課金・税込・metadata）。
 * - ATHLETE ASSESSMENT ¥6,600 は、2026-12-25に代表が承認した提案P-Bで正式化した
 *   単発ライン（「体験＋MOVE CHECKへ一本化」案は採らず、正式価格として残した）。
 *   料金ページ（app/ja/rtb/offers.ts）でも正式価格（status:"existing"）として表示する。
 * - 掲載方針: 年払い3本はBASE／PERFORMANCE年払いと同様に個別案内用とし、
 *   公開ページの申込ボタンには載せない（月額の申込は verifiedRtbCheckout の
 *   実照合を通った場合のみ表示する fail-closed 設計を維持する）。
 *   ATHLETE ASSESSMENT は予約・相談のうえ、案内時に本レジストリのURLを渡す。
 */
export type RtbAnnualPaymentLink = MonthlyPaymentLink & { cadence: "year" };

/** RTB 少人数S&C 月2回 年払い ¥77,000（月額×10・2か月分無料）。2026-12-25作成。 */
export const rtbSc2AnnualPaymentLink: RtbAnnualPaymentLink = {
  id: "athlete-2-annual",
  name: "少人数S&C 月2回 年払い",
  amount: 77000,
  cadence: "year",
  paymentLinkId: "plink_1UqLf8RXDnnSs6XNiWmpKc3G",
  priceId: "price_1UqLevRXDnnSs6XNHm0xoHpf",
  productId: "prod_rtb_athlete_2_20261201",
  url: "https://buy.stripe.com/7sYbJ3dCD4ficr3gIT7ER0g",
};

/** RTB 少人数S&C 月4回 年払い ¥132,000（月額×10・2か月分無料）。2026-12-25作成。 */
export const rtbSc4AnnualPaymentLink: RtbAnnualPaymentLink = {
  id: "athlete-4-annual",
  name: "少人数S&C 月4回 年払い",
  amount: 132000,
  cadence: "year",
  paymentLinkId: "plink_1UqLf9RXDnnSs6XNGWtJYUX8",
  priceId: "price_1UqLezRXDnnSs6XNSea5W7X1",
  productId: "prod_rtb_athlete_4_20261201",
  url: "https://buy.stripe.com/8x228t1TV5jmfDfgIT7ER0h",
};

/** RTB 少人数S&C 月8回 年払い ¥242,000（月額×10・2か月分無料）。2026-12-25作成。 */
export const rtbSc8AnnualPaymentLink: RtbAnnualPaymentLink = {
  id: "athlete-8-annual",
  name: "少人数S&C 月8回 年払い",
  amount: 242000,
  cadence: "year",
  paymentLinkId: "plink_1UqLfBRXDnnSs6XNdW1XcqHP",
  priceId: "price_1UqLf0RXDnnSs6XNFQ4cAV32",
  productId: "prod_rtb_athlete_8_20261201",
  url: "https://buy.stripe.com/00wdRbcyz9zCcr350b7ER0i",
};

export const rtbScAnnualPaymentLinks: readonly RtbAnnualPaymentLink[] = [
  rtbSc2AnnualPaymentLink,
  rtbSc4AnnualPaymentLink,
  rtbSc8AnnualPaymentLink,
];

/** RTB ATHLETE ASSESSMENT ¥6,600（一回払い）。2026-12-25に正式化（提案P-B）して作成。 */
export const rtbAthleteAssessmentPaymentLink: SchoolPaymentLink = {
  id: "athlete-assessment",
  name: "RTB ATHLETE ASSESSMENT",
  amount: 6600,
  cadence: "once",
  paymentLinkId: "plink_1UqLfLRXDnnSs6XNwTVTk6QS",
  priceId: "price_1UqLfKRXDnnSs6XNeQMlsifE",
  productId: "prod_Vs5rU0fHm230l8",
  url: "https://buy.stripe.com/fZu5kF6ab7rucr3gIT7ER0j",
};
