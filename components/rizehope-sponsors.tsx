import Image from "next/image";
import styles from "@/components/rizehope-sponsors.module.css";

/**
 * RIZEHOPE JAPAN 2027 — dedicated sponsorship page (all locales).
 * Content source of truth: the approved sponsor proposal
 * (~/workspace/proactivity/rizehope-sponsors-2026-12-30/PROPOSAL.md) and the
 * prices already published on the event page (Main ¥300,000 / Official
 * ¥150,000 / Community ¥100,000 / programme ads / vendor). The naming-rights
 * tier (¥500,000) and in-kind sponsorship are new frames approved by the
 * user on 2026-12-30 and are labelled （案）/ proposal in every locale.
 * Application route is the same free Jotform consultation the event page
 * already uses — no payment flow is created here.
 */

export type RizehopeSponsorLocale = "ja" | "en" | "zh-tw" | "zh-cn" | "ko" | "mn";

export function rizehopeRegistrationOpen(now = Date.now()) {
  return now < Date.parse("2027-02-27T00:00:00+09:00");
}

const sponsorForm = "https://form.jotform.com/263222129730046";
const vendorForm = "https://form.jotform.com/263334944010046";
const contactMail = "mailto:riot.training.base@gmail.com";

export const rizehopeSponsorLang: Record<RizehopeSponsorLocale, string> = {
  ja: "ja",
  en: "en",
  "zh-tw": "zh-Hant-TW",
  ko: "ko",
  "zh-cn": "zh-CN",
  mn: "mn",
};

type Fact = { label: string; value: string };
type Card = { title: string; body: string };
type TeamEntry = { name: string; note: string };
type FundRow = { item: string; amount: string; basis: string; note: string };
type Tier = { name: string; price: string; tag: string; benefits: string[] };
type SmallTier = { name: string; price: string; body: string };
type Step = { title: string; body: string };

type Copy = {
  back: string;
  org: string;
  kicker: string;
  heroTitle: string;
  heroLead: string;
  meta: string[];
  ctaApply: string;
  ctaEvent: string;
  heroCaption: string;
  overviewH: string;
  overviewLead: string;
  facts: Fact[];
  nonprofitH: string;
  nonprofit: string;
  festivalH: string;
  festivalLead: string;
  festivalCards: Card[];
  festivalNote: string;
  kidsCaption: string;
  townH: string;
  townBody: string;
  townCaption: string;
  fundsH: string;
  fundsLead: string;
  legendBasis: string;
  legendEstimate: string;
  funds: FundRow[];
  fundsTotalLabel: string;
  fundsRange: string;
  whyH1: string;
  why1: string;
  whyH2: string;
  why2: string;
  tiersH: string;
  tiersLead: string;
  featured: Tier;
  tiers: Tier[];
  smallTiers: SmallTier[];
  benefitsH: string;
  benefitsLead: string;
  benefits: Card[];
  stepsH: string;
  steps: Step[];
  deadlineDate: string;
  deadlineBody: string;
  closedNote: string;
  mailLabel: string;
  notes: string[];
  conceptH: string;
  conceptLead: string;
  conceptCards: Card[];
  unitedH: string;
  unitedBody: string;
  unitedPoints: string[];
  unitedWindow: string;
  unitedLink: string;
  teamsH: string;
  teamsLead: string;
  teamsConfirmedH: string;
  teamsConfirmed: TeamEntry[];
  teamsAdjustingH: string;
  teamsAdjusting: TeamEntry[];
  teamsNote: string;
};

const ja: Copy = {
  back: "← RIZEHOPE JAPAN 2027 大会ページ",
  org: "RIOT BASKETBALL ACADEMY",
  kicker: "RIZEHOPE JAPAN 2027 / SPONSORSHIP",
  heroTitle: "世界の子どもたちが、柴田の町に集まる日。",
  heroLead: "2027年2月27日・28日、宮城県柴田町。U12の国際交流大会「RIZEHOPE JAPAN 2027」は、試合の場であると同時に、地域と世界が出会う2日間のお祭りです。その舞台を一緒につくってくださる協賛パートナーを募集しています。",
  meta: ["2027年2月27日（土）・28日（日）", "柴田町総合体育館（宮城県柴田町）", "協賛の申込・相談締切：2027年1月12日（火）"],
  ctaApply: "協賛・地域連携を相談する（無料）",
  ctaEvent: "大会ページを見る",
  heroCaption: "RBAの国際交流の場に集まった各チームの選手たち（過去の交流プログラムの実績写真）",
  overviewH: "大会概要",
  overviewLead: "国内のU12チームと、東北の小学6年生を中心とした個人参加が同じコートに立ち、海外の子どもたちを迎える交流大会です。",
  facts: [
    { label: "日程", value: "2027年2月27日（土）・28日（日）" },
    { label: "会場", value: "柴田町総合体育館（宮城県柴田町）" },
    { label: "主催", value: "Riot Basketball Academy（RBA／2020年創設・仙台拠点）" },
    { label: "形式", value: "国内U12チーム（最大10チーム枠）と、東北の小学6年生を中心とした個人参加（UNITED個人参加・定員12名）が同じコートに立つ交流大会" },
    { label: "国際性", value: "モンゴル・韓国・フィリピンからの参加が具体化し、台湾・ベトナムにも招待を広げています（個別チームの確定状況は申込締切の2027年1月12日に確定）" },
    { label: "参加選手見込み", value: "約43名（2026年12月27日時点の運営費積算の前提）" },
    { label: "主催者実績", value: "指導選手4,000名以上（公式サイト実績ページ掲載値）。2026年12月には沖縄で日本・台湾・韓国の選手が集まる国際ユースキャンプを開催済み" },
  ],
  nonprofitH: "非営利の取り組みです",
  nonprofit: "RBAのプログラムは、青少年の育成と国際交流を目的とした非営利の取り組みです。参加費は施設費・指導・運営の実費相当に抑えています。協賛は「広告枠の販売」ではなく、この交流の場そのものを支える支援としてお願いするものです。掲出・呼称などの対価の範囲は、書面合意で定めます。",
  festivalH: "試合だけじゃない、町のお祭り。",
  festivalLead: "コートの上の挑戦に、セレモニー、出店、地域のパフォーマンスが重なります。選手と家族と地域の皆さまが同じ2日間を楽しむ、フェスティバルとして大会をつくります。",
  festivalCards: [
    { title: "開会・閉会セレモニーと表彰", body: "全チーム紹介・入場セレモニーから、全チームの挑戦を称える閉会セレモニーと表彰まで。子どもたちが主役の演出を計画しています。協賛パートナーは開会式・表彰式でMCからご紹介します。" },
    { title: "フェスティバルマーケット・出店", body: "地元の飲食・物販、スポーツ用品、記念グッズの出店を計画しています。出店のご相談は1日5,000円から。会場のにぎわいが、そのまま大会の風景になります。" },
    { title: "観戦と家族の時間", body: "ご家族や地域の皆さまが、子どもたちの挑戦を間近で見守る2日間。協賛パートナーののぼりやバナーは、その声援の風景の中でご覧いただきます。観覧条件は施設・安全体制の確認後にご案内します。" },
    { title: "地域のパフォーマンス", body: "開会式や試合間の休憩に、地域のチア・ダンスなどの出演を計画。地域の子どもたちにも発表の舞台を用意し、町ぐるみの交流の場にします。" },
  ],
  festivalNote: "演出・出店・出演の内容は、子どもの休息と安全を優先し、施設の許可と実施条件の確認後に決定します。",
  kidsCaption: "日本の体育館でRBAのプログラムに集まった小学生選手たち（実績写真）",
  townH: "会場は、柴田町。",
  townBody: "柴田町総合体育館のある宮城県柴田町は、白石川沿いの桜並木で知られる町です。世界の子どもたちがこの町に集い、地域の家族が見守る——RIZEHOPEは、町の皆さまと一緒につくるお祭りです。協賛パートナーののぼりとバナーは、その会場の風景の一部になります。",
  townCaption: "大会会場のある柴田町・船岡の町並み（白石川沿いの桜並木）",
  fundsH: "協賛金の使い道",
  fundsLead: "協賛金は、大会運営費（2027年2月27–28日・2日間）に充てます。運営費の積算は標準ケースで¥466,200（2026年12月27日積算）。内訳をすべて公開します。",
  legendBasis: "【根拠あり】公開料金表・制度単価に基づく",
  legendEstimate: "【概算】実績単価がなく見積り",
  funds: [
    { item: "会場費", amount: "¥237,600", basis: "一部 根拠あり", note: "柴田町総合体育館のアリーナ全面2日間・大会本部室・放送設備・電光得点表示・暖房。アリーナ使用料と本部室は指定管理者の実料金に基づく。暖房・設備の一部は条例上限ベースの概算を含む（実額により変動）" },
    { item: "審判・オフィシャル", amount: "¥40,000", basis: "概算", note: "審判4名×2日間の謝金" },
    { item: "当日運営スタッフ", amount: "¥64,000", basis: "概算", note: "受付・記録・テーブルオフィシャル・設営撤収 4名×2日間。海外チームの通訳・移動のサポートもこの運営体制で担う" },
    { item: "備品・消耗品", amount: "¥30,000", basis: "概算", note: "ボール・ビブス・スコアシート・テーピング・救急用品" },
    { item: "表彰", amount: "¥20,000", basis: "概算", note: "賞状・トロフィー／メダル等" },
    { item: "参加者保険", amount: "¥22,400", basis: "制度単価", note: "スポーツ安全保険（¥800／人）— 国内選手・個人参加者・スタッフ・審判の主催者負担分" },
    { item: "印刷物", amount: "¥20,000", basis: "概算", note: "大会プログラム・掲示物・名札" },
    { item: "通信・雑費", amount: "¥10,000", basis: "概算", note: "大会運営に伴う通信・雑費" },
    { item: "予備費（5%）", amount: "¥22,200", basis: "—", note: "運営費の5%" },
  ],
  fundsTotalLabel: "合計（標準ケース）",
  fundsRange: "冷暖房の請求条件等により、¥302,400〜約¥642,000の幅があります。",
  whyH1: "参加費だけでは、賄えない構造です",
  why1: "国内チームの参加費は1チーム¥66,000に抑えていますが、選手1人あたりの運営費は約¥10,800かかり、国内の参加費だけでは大会運営費を賄えません。協賛金がその差を埋めることで、参加費を実費水準に保ったまま、海外の子どもたちを宮城に迎える大会が成立します。",
  whyH2: "協賛の目標と、実施報告",
  why2: "協賛の目標合計は、標準ケースの運営費をまかなう約¥550,000です（例：Main Partner 1社＋Official Partner 1社＋Community Partner 1社）。大会終了後、協賛各社には写真付きの実施報告をお渡しします。",
  tiersH: "協賛プラン",
  tiersLead: "Main／Official／Community Partner、プログラム広告、出店は大会公式ページの公開価格です。冠名パートナーと現物協賛は2026年12月に新設した枠（案）です。掲出の確定範囲は書面合意で定めます。",
  featured: {
    name: "冠名パートナー",
    price: "¥500,000",
    tag: "案｜冠名権＋最上位掲出",
    benefits: [
      "大会名への社名冠（例：「○○ presents RIZEHOPE JAPAN 2027」）",
      "すべての特典の最上位掲出（大会ページ冒頭の大バナー、会場のぼり、大会Tシャツ、プログラム表紙）",
      "開会式・表彰式でのご紹介",
      "写真付き実施報告",
    ],
  },
  tiers: [
    {
      name: "Main Partner",
      price: "¥300,000",
      tag: "公式ページ公開価格",
      benefits: [
        "大会ページ冒頭に大バナー（最上位位置）",
        "会場のぼり4本",
        "大会Tシャツ背面に大ロゴ",
        "プログラム表紙ロゴ＋広告1ページ",
        "開会式・表彰式でのMC紹介（MVP表彰との連動も協議可能）",
        "Instagramでの協賛発表投稿＋大会報告投稿での紹介",
        "写真付き実施報告",
      ],
    },
    {
      name: "Official Partner",
      price: "¥150,000",
      tag: "公式ページ公開価格",
      benefits: [
        "大会ページにロゴバナー",
        "会場のぼり2本",
        "大会Tシャツ背面のロゴ列",
        "プログラム内面広告",
        "表彰式でのMC紹介",
        "大会告知・報告のSNS投稿での紹介",
        "写真付き実施報告",
      ],
    },
    {
      name: "Community Partner",
      price: "¥100,000",
      tag: "公式ページ公開価格",
      benefits: [
        "パートナーページへの社名掲載",
        "会場内のパートナー一覧ボードに社名掲出",
        "大会Tシャツに社名（テキスト）列",
        "プログラムへの社名掲載",
        "写真付き実施報告",
      ],
    },
  ],
  smallTiers: [
    { name: "プログラム広告", price: "¥10,000／¥30,000／¥50,000", body: "当日配布の大会プログラムへの広告掲載のみの単独協賛も可能です。サイズ区分は書面で確認します（企業パートナーページ公開価格）。" },
    { name: "出店（ベンダー）", price: "¥5,000／日・¥10,000／2日", body: "会場での物販・PR。対象売上の10%とする形も選べます（併徴はありません）。区画・電源・搬入・安全条件を書面で確認してからご案内します。" },
    { name: "現物協賛", price: "応相談", body: "食事・参加賞・土産等の現物提供による協賛（案）。提供内容に応じてCommunity Partner相当の掲出を目安に、書面で定めます。" },
  ],
  benefitsH: "特典の内容",
  benefitsLead: "協賛パートナーの名前は、お祭りの会場と、その記録の中に残ります。",
  benefits: [
    { title: "ホームページ", body: "大会ページおよびパートナーページにロゴバナーを掲出。Main Partnerは大会ページ冒頭の最上位位置に大バナー、Official Partnerはロゴバナー、Community Partnerはパートナーページへの社名掲載です。協賛発表時には大会ページ内でもご紹介します。" },
    { title: "会場のぼり", body: "Main Partner 4本／Official Partner 2本を会場入口・アリーナ内に設置します（製作費は協賛金に含む設計）。Community Partnerは会場内のパートナー一覧ボードに社名を掲出します。" },
    { title: "大会Tシャツ", body: "参加選手・スタッフが着用する大会Tシャツにロゴを印刷。Main Partnerは背面中央に大ロゴ、Official Partnerは背面のロゴ列、Community Partnerは社名（テキスト）列です。" },
    { title: "大会プログラム", body: "当日配布の冊子に、表紙ロゴ・広告・社名を掲載。Main Partnerは表紙ロゴ＋広告1ページ、Official Partnerは内面広告、Community Partnerは社名掲載です。広告のみの単独協賛も可能です。" },
    { title: "SNS", body: "RBA公式Instagram（フォロワー約9,100）でご紹介します。Main Partnerは協賛発表投稿＋大会報告投稿、Official Partnerは大会告知・報告のいずれかでの紹介です。" },
    { title: "MC紹介・実施報告", body: "開会式・表彰式でMCが社名を紹介します（Main PartnerはMVP表彰との連動も協議可能）。大会終了後は全ティア共通で、写真付き実施報告レポートを送付します。" },
  ],
  stepsH: "申込の流れ",
  steps: [
    { title: "無料相談", body: "フォームからご相談ください。送信のみで契約・請求は発生しません。まずは15分程度、大会の内容をご説明する機会をお願いしています。" },
    { title: "書面合意", body: "掲出・呼称の範囲、金額、税区分、取消条件を確認し、書面で合意します。" },
    { title: "個別の請求・決済", body: "合意の後に、個別に請求・決済をご案内します。このページから直接お支払いいただくことはありません。" },
    { title: "掲出と実施報告", body: "大会での掲出・紹介を行い、終了後に写真付きの実施報告をお渡しします。" },
  ],
  deadlineDate: "締切目安：2027年1月12日（火）",
  deadlineBody: "協賛の申込・相談の締切目安は2027年1月12日（火）です。ロゴ掲出物の製作日程のためで、大会の参加申込締切と同日です。締切後のご相談も、掲出物の製作が間に合う範囲で個別に対応します。",
  closedNote: "オンラインでの新規受付は終了しました。協賛についてはRBAへ直接お問い合わせください。",
  mailLabel: "メールでのお問い合わせ",
  notes: [
    "来場者数・メディアリーチ・海外チームの参加数は保証しません。",
    "掲出・呼称などの権利範囲は、書面合意で確定します。",
    "税区分・契約内容・取消条件は、合意のうえで進めます。",
  ],
  conceptH: "地域と世界が、同じコートに立つ。",
  conceptLead: "RIZEHOPE JAPAN 2027は、U12の国際交流バスケットボール大会です。国内のU12チームと、所属チームのまま参加する個人参加（RBA UNITED）、そして海外から迎える子どもたちが、柴田町総合体育館の同じコートに立ちます。目指すのは、勝敗だけでは測れない経験です。いつもと違う仲間、違う相手、違う土地でプレーすることが、子どもを育てます。",
  conceptCards: [
    { title: "育成が、中心です", body: "RBAのプログラムは、青少年の育成と国際交流を目的とした非営利の取り組みです。RIZEHOPEも同じ前提で、参加費は実費相当に抑えています。大会の主役は、子どもたち一人ひとりの成長です。" },
    { title: "チームと個人が、同じコートに", body: "国内U12チーム（最大10チーム枠）と、東北の小学6年生を中心としたUNITED個人参加（定員12名）が同じコートに立つ形式です。海外の子どもたちも、この輪の中に迎えます。" },
    { title: "単発で終わらせない", body: "RIZEHOPEは、東北で開く国際育成大会として、毎年育てていく大会です。第1回となる2027年大会の実績をもとに、第2回以降の形を決めていきます。" },
  ],
  unitedH: "RBA UNITEDについて",
  unitedBody: "RBA UNITEDは、学校やクラブの所属を変えずに参加できる、RBAの個人参加型プログラムです。希望する選手が個人で申し込み、その大会のためだけに編成されるUNITEDの選手として、国内大会から海外の国際大会まで出場します。RIZEHOPE JAPAN 2027は、そのUNITEDが海外のチームを日本に招く「呼ぶ側」の大会です。",
  unitedPoints: ["移籍なし", "選抜なし", "希望者は全員参加", "目的は育成"],
  unitedWindow: "UNITEDへの相談・申込の窓口は、代表の西尾優人が一貫して担当します。",
  unitedLink: "RBA UNITEDの詳細を見る",
  teamsH: "出場チーム",
  teamsLead: "出場チームは、正式な申込と主催者の承認を経て確定します。現在の確定状況は次のとおりです（2026年12月30日時点）。最終的な出場チームは、申込締切の2027年1月12日に確定します。",
  teamsConfirmedH: "出場が確定しているチーム",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "国内U12チーム" },
    { name: "浪岡南ミニバスケットボールクラブ", note: "国内U12チーム（青森・浪岡）" },
    { name: "RBA UNITED（個人参加）", note: "東北の小学5・6年生で編成する個人参加チーム（定員12名）。参加確定者が出ており、残りの枠は2027年1月12日まで受付中です" },
  ],
  teamsAdjustingH: "参加予定・調整中のチーム",
  teamsAdjusting: [
    { name: "モンゴル（INJ – Center for Nomadic Knowledge）", note: "チーム参加に向けて調整中" },
    { name: "韓国からの個人参加（RBA UNITED）", note: "参加に向けて調整中" },
    { name: "Passion Sports（フィリピン）", note: "チーム参加に向けて調整中" },
    { name: "鶴岡バスケのひろば（山形）", note: "参加を再検討中" },
  ],
  teamsNote: "「調整中」のチームは、正式な申込・承認が完了するまで出場は確定しません。このほか、台湾・ベトナムを含む海外チームへの招待も広げています。確定状況は申込締切後に更新します。",
};

const en: Copy = {
  back: "← RIZEHOPE JAPAN 2027 event page",
  org: "RIOT BASKETBALL ACADEMY",
  kicker: "RIZEHOPE JAPAN 2027 / SPONSORSHIP",
  heroTitle: "The days the world's children gather in Shibata.",
  heroLead: "On 27–28 February 2027 in Shibata Town, Miyagi, the U12 international exchange tournament RIZEHOPE JAPAN 2027 is both a basketball event and a two-day festival where the town meets the world. We are inviting sponsor partners to help us build that stage.",
  meta: ["Sat 27 – Sun 28 February 2027", "Shibata Town General Gymnasium, Miyagi", "Sponsorship enquiries close: Tuesday 12 January 2027"],
  ctaApply: "Discuss sponsorship (free)",
  ctaEvent: "See the event page",
  heroCaption: "Players from many teams gathered at an RBA international exchange programme (archive photo).",
  overviewH: "About the event",
  overviewLead: "Japanese U12 teams and individual players — mainly sixth-graders from across Tohoku — share one court and welcome children from overseas.",
  facts: [
    { label: "Dates", value: "Saturday 27 and Sunday 28 February 2027" },
    { label: "Venue", value: "Shibata Town General Gymnasium, Shibata Town, Miyagi" },
    { label: "Organiser", value: "Riot Basketball Academy (RBA — founded 2020, based in Sendai)" },
    { label: "Format", value: "An exchange tournament where domestic U12 teams (up to 10 team places) and individual players (UNITED individual entry, mainly Tohoku sixth-graders, capacity 12) stand on the same court" },
    { label: "International", value: "Participation from Mongolia, South Korea and the Philippines is taking shape, and invitations are being extended to Taiwan and Vietnam (each team's status is confirmed at the 12 January 2027 application deadline)" },
    { label: "Players", value: "Around 43 players expected (the premise of the operating-cost estimate dated 27 December 2026)" },
    { label: "Track record", value: "More than 4,000 players coached (figure published on the official results page). In December 2026 RBA hosted an international youth camp in Okinawa with players from Japan, Taiwan and South Korea" },
  ],
  nonprofitH: "A non-profit programme",
  nonprofit: "RBA's programmes are non-profit activities for youth development and international exchange, and participation fees are kept at actual-cost level for facilities, coaching and operations. Sponsorship is not the sale of advertising space — it is support for the exchange itself. The scope of placements and naming is fixed in a written agreement.",
  festivalH: "More than games — a town festival.",
  festivalLead: "Ceremonies, market stalls and local performances layer onto the competition. Players, families and local residents share the same two days: this event is built as a festival.",
  festivalCards: [
    { title: "Opening & closing ceremonies and awards", body: "From team introductions and an entrance ceremony to a closing ceremony and awards that honour every team's challenge. Sponsor partners are introduced by the MC at the opening and awards ceremonies." },
    { title: "Festival market & vendor stalls", body: "Local food and goods, sporting goods and event merchandise stalls are planned. Vendor enquiries start from JPY 5,000 per day — the bustle of the market becomes part of the event's scenery." },
    { title: "Spectators and family time", body: "Two days when families and local residents watch the children's challenge up close. Sponsor nobori flags and banners are seen inside that cheering scenery. Spectator conditions will be announced after venue and safety confirmation." },
    { title: "Local performances", body: "Local cheer, dance and other performances are planned for the opening ceremony and game breaks — a stage for local children too, making this a whole-town exchange." },
  ],
  festivalNote: "Presentations, stalls and performances are decided after venue permission and operating conditions are confirmed, with children's rest and safety first.",
  kidsCaption: "Elementary-school players gathered at an RBA programme in a Japanese gymnasium (archive photo).",
  townH: "The venue town: Shibata.",
  townBody: "Shibata Town in Miyagi, home of the Shibata Town General Gymnasium, is known for the cherry-blossom avenue along the Shiroishi River. Children from around the world gather in this town while local families watch over them — RIZEHOPE is a festival made together with the town. Sponsor nobori flags and banners become part of that venue scenery.",
  townCaption: "Shibata Town / Funaoka, home of the venue (cherry blossoms along the Shiroishi River).",
  fundsH: "How sponsorship funds are used",
  fundsLead: "Sponsorship funds go to the event operating budget for the two days of 27–28 February 2027. The standard-case estimate is JPY 466,200 (estimated 27 December 2026). Every line is published here.",
  legendBasis: "[Documented] Based on published rate tables / official unit prices",
  legendEstimate: "[Estimate] No actual unit price available; estimated",
  funds: [
    { item: "Venue", amount: "JPY 237,600", basis: "Partly documented", note: "Full arena for two days at Shibata Town General Gymnasium, event HQ room, broadcast equipment, electronic scoreboard and heating. Arena and HQ room fees follow the facility manager's actual rates; part of the heating/equipment cost uses ordinance-cap estimates (varies with actual charges)" },
    { item: "Referees & officials", amount: "JPY 40,000", basis: "Estimate", note: "Honoraria for 4 referees × 2 days" },
    { item: "Event-day staff", amount: "JPY 64,000", basis: "Estimate", note: "Reception, scoring, table officials, set-up and teardown: 4 staff × 2 days. Interpretation and travel support for overseas teams is carried by this same operations team" },
    { item: "Equipment & consumables", amount: "JPY 30,000", basis: "Estimate", note: "Balls, bibs, score sheets, taping and first-aid supplies" },
    { item: "Awards", amount: "JPY 20,000", basis: "Estimate", note: "Certificates, trophies / medals and similar" },
    { item: "Participant insurance", amount: "JPY 22,400", basis: "Official unit price", note: "Sports Safety Insurance (JPY 800 per person) — the organiser-borne portion for domestic players, individual entrants, staff and referees" },
    { item: "Printing", amount: "JPY 20,000", basis: "Estimate", note: "Event programme, signage and name badges" },
    { item: "Communications & sundries", amount: "JPY 10,000", basis: "Estimate", note: "Communications and miscellaneous operating costs" },
    { item: "Contingency (5%)", amount: "JPY 22,200", basis: "—", note: "5% of the operating budget" },
  ],
  fundsTotalLabel: "Total (standard case)",
  fundsRange: "Depending on heating/cooling billing conditions and similar factors, the total ranges from JPY 302,400 to about JPY 642,000.",
  whyH1: "Fees alone cannot carry the event",
  why1: "The domestic team fee is held at JPY 66,000 per team, but operating cost per player is about JPY 10,800, so domestic participation fees alone cannot cover the operating budget. Sponsorship fills that gap, which is what lets the event welcome children from overseas to Miyagi while keeping fees at actual-cost level.",
  whyH2: "Sponsorship target and the report",
  why2: "The sponsorship target is about JPY 550,000 — enough to cover the standard-case operating budget (for example, one Main Partner, one Official Partner and one Community Partner). After the event, every sponsor receives a photo report.",
  tiersH: "Sponsorship plans",
  tiersLead: "Main / Official / Community Partner, programme advertising and vendor places are the prices already published on the official event page. The Title Partner and in-kind sponsorship are new frames created in December 2026 (proposal). Final placement scope is fixed in a written agreement.",
  featured: {
    name: "Title Partner",
    price: "JPY 500,000",
    tag: "Proposal | Naming rights + top placement",
    benefits: [
      "Your company name in the event title (e.g. “○○ presents RIZEHOPE JAPAN 2027”)",
      "Top placement across every benefit (large banner at the head of the event page, venue nobori, event T-shirt, programme cover)",
      "Introduction at the opening and awards ceremonies",
      "Photo report after the event",
    ],
  },
  tiers: [
    {
      name: "Main Partner",
      price: "JPY 300,000",
      tag: "Published price (official event page)",
      benefits: [
        "Large banner at the head of the event page (top position)",
        "4 venue nobori flags",
        "Large logo on the back of the event T-shirt",
        "Programme cover logo + one full-page advertisement",
        "MC introduction at the opening and awards ceremonies (linkage with the MVP award can be discussed)",
        "Sponsor announcement post + event report post on Instagram",
        "Photo report after the event",
      ],
    },
    {
      name: "Official Partner",
      price: "JPY 150,000",
      tag: "Published price (official event page)",
      benefits: [
        "Logo banner on the event page",
        "2 venue nobori flags",
        "Logo row on the back of the event T-shirt",
        "Inside-page programme advertisement",
        "MC introduction at the awards ceremony",
        "Mention in an event announcement or report post on social media",
        "Photo report after the event",
      ],
    },
    {
      name: "Community Partner",
      price: "JPY 100,000",
      tag: "Published price (official event page)",
      benefits: [
        "Company name listed on the partners page",
        "Company name on the partner board inside the venue",
        "Company name (text) row on the event T-shirt",
        "Company name listed in the programme",
        "Photo report after the event",
      ],
    },
  ],
  smallTiers: [
    { name: "Programme advertising", price: "JPY 10,000 / 30,000 / 50,000", body: "Advertising-only sponsorship in the printed event programme is also available. Size categories are confirmed in writing (prices published on the corporate partners page)." },
    { name: "Vendor stall", price: "JPY 5,000 / day · JPY 10,000 / 2 days", body: "On-site sales and PR at the venue. A 10%-of-eligible-sales arrangement can be chosen instead (never both). Plot, power, load-in and safety conditions are confirmed in writing first." },
    { name: "In-kind sponsorship", price: "By consultation", body: "Sponsorship through goods and services — meals, participation gifts, local products (proposal). Placement roughly equivalent to Community Partner is the guide, fixed in writing according to what is provided." },
  ],
  benefitsH: "What partners receive",
  benefitsLead: "A partner's name stays in the scenery of the festival — and in its record.",
  benefits: [
    { title: "Homepage", body: "Logo banners on the event page and the partners page. Main Partner takes the large banner at the head of the event page, Official Partner a logo banner, and Community Partner a name listing on the partners page. Partners are also introduced on the event page when announced." },
    { title: "Venue nobori flags", body: "Main Partner 4 flags / Official Partner 2 flags at the venue entrance and inside the arena (production cost is designed into the sponsorship). Community Partner names appear on the partner board inside the venue." },
    { title: "Event T-shirt", body: "Logos printed on the T-shirts worn by participating players and staff. Main Partner: large logo at the centre of the back. Official Partner: the back logo row. Community Partner: the name (text) row." },
    { title: "Event programme", body: "Cover logo, advertisements and name listings in the printed programme handed out on the day. Main Partner: cover logo + one full page. Official Partner: inside-page advertisement. Community Partner: name listing. Advertising-only sponsorship is also available." },
    { title: "Social media", body: "Introductions on RBA's official Instagram (about 9,100 followers). Main Partner: a sponsor announcement post plus the event report post. Official Partner: a mention in an event announcement or report post." },
    { title: "MC introduction & report", body: "The MC introduces partner names at the opening and awards ceremonies (for Main Partner, linkage with the MVP award can be discussed). After the event, every tier receives a photo report." },
  ],
  stepsH: "How to apply",
  steps: [
    { title: "Free consultation", body: "Send the enquiry form. Submitting it creates no contract and no charge. We first ask for about 15 minutes to explain the event." },
    { title: "Written agreement", body: "Placement and naming scope, amount, tax treatment and cancellation terms are confirmed and agreed in writing." },
    { title: "Individual invoice & payment", body: "Only after agreement do we send individual invoice and payment instructions. Nothing is paid from this page directly." },
    { title: "Placement & report", body: "Your name is placed and introduced at the event, and a photo report is delivered afterwards." },
  ],
  deadlineDate: "Target deadline: Tuesday 12 January 2027",
  deadlineBody: "The target deadline for sponsorship applications and enquiries is Tuesday 12 January 2027 — set by the production schedule for logo placements, and the same day as the event's application deadline. Enquiries after the deadline are handled individually where production timing allows.",
  closedNote: "New online applications have closed. For sponsorship, please contact RBA directly.",
  mailLabel: "Enquire by email",
  notes: [
    "Attendance numbers, media reach and the number of participating overseas teams are not guaranteed.",
    "The scope of placement and naming rights is fixed in a written agreement.",
    "Tax treatment, contract terms and cancellation conditions are settled by agreement.",
  ],
  conceptH: "Where the region and the world share one court.",
  conceptLead: "RIZEHOPE JAPAN 2027 is a U12 international exchange basketball tournament. Domestic U12 teams, individual players joining through RBA UNITED while keeping their own school or club team, and children welcomed from overseas all stand on the same court at Shibata Town Gymnasium. What we aim for cannot be measured by wins and losses alone: playing with unfamiliar teammates, against unfamiliar opponents, in an unfamiliar place is what grows a child.",
  conceptCards: [
    { title: "Development comes first", body: "RBA's programmes are a non-profit effort for youth development and international exchange, with participation fees kept at actual-cost level. RIZEHOPE runs on the same basis — the stars of the event are the growth of each and every child." },
    { title: "Teams and individuals, one court", body: "Domestic U12 teams (up to 10 team places) share the court with UNITED individual entries (12 places, centred on Tohoku sixth-graders). Children from overseas are welcomed into the same circle." },
    { title: "Not a one-off", body: "RIZEHOPE is being grown as an annual international development tournament in Tohoku. What the first edition in 2027 achieves will shape the editions that follow." },
  ],
  unitedH: "About RBA UNITED",
  unitedBody: "RBA UNITED is RBA's individual-entry programme: players take part without changing their school or club affiliation. There is no transfer and no selection. Players who wish to join apply individually and play — as a UNITED squad formed for that event only — in events from domestic tournaments to international competitions overseas. RIZEHOPE JAPAN 2027 is the “hosting side” of UNITED: the event where UNITED invites the world's teams to Japan.",
  unitedPoints: ["No transfer", "No selection", "Open to everyone who wishes to play", "Purpose: development"],
  unitedWindow: "Enquiries and applications for UNITED are handled consistently by RBA representative Masato Nishio.",
  unitedLink: "See more about RBA UNITED",
  teamsH: "Participating teams",
  teamsLead: "Teams are confirmed through formal application and organiser approval. The current status, as of 30 December 2026, is below. The final field will be set at the application deadline, 12 January 2027.",
  teamsConfirmedH: "Confirmed teams",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "Domestic U12 team" },
    { name: "Namioka Minami Mini Basketball Club", note: "Domestic U12 team (Namioka, Aomori)" },
    { name: "RBA UNITED (individual entries)", note: "An individual-entry team of Tohoku fifth- and sixth-graders (12 places). Confirmed participants are already in place; remaining places are open until 12 January 2027" },
  ],
  teamsAdjustingH: "Expected / in discussion",
  teamsAdjusting: [
    { name: "Mongolia (INJ – Center for Nomadic Knowledge)", note: "Team participation in discussion" },
    { name: "Individual entry from Korea (RBA UNITED)", note: "Participation in discussion" },
    { name: "Passion Sports (Philippines)", note: "Team participation in discussion" },
    { name: "Tsuruoka Basket no Hiroba (Yamagata)", note: "Reconsidering participation" },
  ],
  teamsNote: "Teams listed as “in discussion” are not confirmed until formal application and approval are complete. Invitations are also being extended to overseas teams including Taiwan and Vietnam. The confirmed list will be updated after the application deadline.",
};

const zhTw: Copy = {
  back: "← RIZEHOPE JAPAN 2027 大會頁面",
  org: "RIOT BASKETBALL ACADEMY",
  kicker: "RIZEHOPE JAPAN 2027 / SPONSORSHIP",
  heroTitle: "全世界的孩子，齊聚柴田小鎮的日子。",
  heroLead: "2027年2月27日・28日，宮城縣柴田町。U12國際交流大會「RIZEHOPE JAPAN 2027」既是比賽的舞台，也是地域與世界相遇的兩天節慶。我們誠邀贊助夥伴，與我們一起打造這個舞台。",
  meta: ["2027年2月27日（六）・28日（日）", "柴田町綜合體育館（宮城縣柴田町）", "贊助申請・洽詢截止：2027年1月12日（二）"],
  ctaApply: "洽詢贊助・地域合作（免費）",
  ctaEvent: "查看大會頁面",
  heroCaption: "齊聚於RBA國際交流活動的各隊選手（過往交流項目實績照片）",
  overviewH: "大會概要",
  overviewLead: "日本國內U12球隊，以及以東北地區小學六年級生為主的個人參加選手，站在同一個球場上，迎接來自海外的孩子們。",
  facts: [
    { label: "日期", value: "2027年2月27日（六）・28日（日）" },
    { label: "場館", value: "柴田町綜合體育館（宮城縣柴田町）" },
    { label: "主辦", value: "Riot Basketball Academy（RBA／2020年創立・以仙台為據點）" },
    { label: "形式", value: "國內U12球隊（最多10隊名額）與以東北小學六年級生為主的個人參加（UNITED個人參加・名額12名）同場競技的交流大會" },
    { label: "國際性", value: "來自蒙古、韓國、菲律賓的參加正在具體化，並已向台灣、越南發出邀請（各隊確定狀況將於申請截止日2027年1月12日確定）" },
    { label: "預計選手", value: "約43名（2026年12月27日時點營運費估算之前提）" },
    { label: "主辦實績", value: "指導選手4,000名以上（官方網站實績頁面刊載值）。2026年12月已於沖繩舉辦日本、台灣、韓國選手齊聚的國際青少年訓練營" },
  ],
  nonprofitH: "非營利的活動",
  nonprofit: "RBA的項目是以青少年培育與國際交流為目的的非營利活動，參加費控制在設施費、指導與營運的實費相當水準。贊助不是「廣告版位的販售」，而是對這個交流場域本身的支持。刊登、稱呼等對價範圍，將以書面協議定之。",
  festivalH: "不只是比賽，是小鎮的節慶。",
  festivalLead: "在球場上的挑戰之外，還有典禮、攤位與地域表演。選手、家人與地域居民共享同樣的兩天——我們把這場大會做成一場節慶。",
  festivalCards: [
    { title: "開幕・閉幕典禮與頒獎", body: "從全隊介紹・進場典禮，到表彰每一支球隊挑戰的閉幕典禮與頒獎。我們規劃以孩子為主角的呈現，贊助夥伴將由MC在開幕式與頒獎典禮上介紹。" },
    { title: "節慶市集・攤位", body: "規劃在地餐飲・物產、體育用品與紀念商品的攤位進駐。攤位洽詢自每日5,000日圓起，會場的熱鬧本身就是大會的風景。" },
    { title: "觀賽與家人時光", body: "家人與地域居民近距離守護孩子們挑戰的兩天。贊助夥伴的直旗與橫幅，將在這片加油聲的風景中被看見。觀賽條件將於場館與安全體制確認後公告。" },
    { title: "地域表演", body: "規劃在開幕式與比賽間歇，安排在地啦啦隊・舞蹈等演出。為地域的孩子們也準備發表的舞台，讓這裡成為全鎮共同的交流場域。" },
  ],
  festivalNote: "演出、攤位與表演內容，將以孩子的休息與安全為優先，於場館許可與實施條件確認後決定。",
  kidsCaption: "在日本體育館齊聚於RBA項目中的小學生選手（實績照片）",
  townH: "場館所在，柴田町。",
  townBody: "設有柴田町綜合體育館的宮城縣柴田町，是以白石川沿岸櫻花大道聞名的小鎮。世界的孩子們齊聚此地，地域的家人守護在旁——RIZEHOPE是與小鎮居民共同打造的節慶。贊助夥伴的直旗與橫幅，將成為會場風景的一部分。",
  townCaption: "大會場館所在的柴田町・船岡街景（白石川沿岸的櫻花大道）",
  fundsH: "贊助金的用途",
  fundsLead: "贊助金將用於大會營運費（2027年2月27–28日・2天）。營運費估算之標準情境為¥466,200（2026年12月27日估算），明細全數公開如下。",
  legendBasis: "【有依據】依公開收費表・制度單價",
  legendEstimate: "【估算】無實際單價，以估計列計",
  funds: [
    { item: "場館費", amount: "¥237,600", basis: "部分有依據", note: "柴田町綜合體育館主場館全面2天・大會本部室・廣播設備・電子計分顯示・暖房。主場館使用費與本部室依指定管理者之實際收費。暖房・設備之一部分含條例上限基準之估算（依實際金額變動）" },
    { item: "裁判・工作人員", amount: "¥40,000", basis: "估算", note: "裁判4名×2天之謝金" },
    { item: "當日營運人員", amount: "¥64,000", basis: "估算", note: "接待・紀錄・紀錄台工作・場佈撤場 4名×2天。海外球隊的口譯・移動支援亦由此營運體制負責" },
    { item: "器材・消耗品", amount: "¥30,000", basis: "估算", note: "球、背心、紀錄表、貼紮、急救用品" },
    { item: "頒獎", amount: "¥20,000", basis: "估算", note: "獎狀・獎盃／獎牌等" },
    { item: "參加者保險", amount: "¥22,400", basis: "制度單價", note: "體育安全保險（¥800／人）— 國內選手・個人參加者・工作人員・裁判由主辦方負擔之部分" },
    { item: "印刷品", amount: "¥20,000", basis: "估算", note: "大會手冊・告示物・名牌" },
    { item: "通訊・雜費", amount: "¥10,000", basis: "估算", note: "大會營運相關之通訊・雜費" },
    { item: "預備費（5%）", amount: "¥22,200", basis: "—", note: "營運費的5%" },
  ],
  fundsTotalLabel: "合計（標準情境）",
  fundsRange: "依冷暖房請求條件等因素，總額介於¥302,400至約¥642,000之間。",
  whyH1: "僅靠參加費，無法支撐大會",
  why1: "國內球隊參加費控制在每隊¥66,000，但每位選手的營運成本約¥10,800，僅靠國內參加費無法支撐大會營運費。贊助金補足其差額，才能在維持實費水準參加費的同時，把海外的孩子們迎接到宮城。",
  whyH2: "贊助目標與成果報告",
  why2: "贊助目標合計約¥550,000，以支應標準情境的營運費（例：Main Partner 1家＋Official Partner 1家＋Community Partner 1家）。大會結束後，將向各贊助企業致送附照片的成果報告。",
  tiersH: "贊助方案",
  tiersLead: "Main／Official／Community Partner、節目冊廣告、攤位為大會官方頁面之公開價格。冠名夥伴與實物贊助為2026年12月新設之方案（提案）。刊登的確定範圍以書面協議定之。",
  featured: {
    name: "冠名合作夥伴",
    price: "¥500,000",
    tag: "提案｜冠名權＋最高位刊登",
    benefits: [
      "企業名稱冠名於大會名稱（例：「○○ presents RIZEHOPE JAPAN 2027」）",
      "所有權益之最高位刊登（大會頁面頂部大橫幅、會場直旗、大會T恤、手冊封面）",
      "於開幕式・頒獎典禮上介紹",
      "附照片的成果報告",
    ],
  },
  tiers: [
    {
      name: "Main Partner",
      price: "¥300,000",
      tag: "官方頁面公開價格",
      benefits: [
        "大會頁面頂部大橫幅（最高位置）",
        "會場直旗4支",
        "大會T恤背面大標誌",
        "手冊封面標誌＋廣告1頁",
        "開幕式・頒獎典禮MC介紹（可協議與MVP頒獎連動）",
        "Instagram贊助發表貼文＋大會報告貼文介紹",
        "附照片的成果報告",
      ],
    },
    {
      name: "Official Partner",
      price: "¥150,000",
      tag: "官方頁面公開價格",
      benefits: [
        "大會頁面標誌橫幅",
        "會場直旗2支",
        "大會T恤背面標誌列",
        "手冊內頁廣告",
        "頒獎典禮MC介紹",
        "大會宣傳・報告社群貼文介紹",
        "附照片的成果報告",
      ],
    },
    {
      name: "Community Partner",
      price: "¥100,000",
      tag: "官方頁面公開價格",
      benefits: [
        "夥伴頁面刊載企業名稱",
        "會場內夥伴一覽板刊載企業名稱",
        "大會T恤企業名稱（文字）列",
        "手冊刊載企業名稱",
        "附照片的成果報告",
      ],
    },
  ],
  smallTiers: [
    { name: "節目冊廣告", price: "¥10,000／¥30,000／¥50,000", body: "亦可僅以當日發放的大會手冊廣告作為單獨贊助。尺寸區分以書面確認（企業夥伴頁面公開價格）。" },
    { name: "攤位（攤商）", price: "¥5,000／日・¥10,000／2日", body: "於會場進行販售・宣傳。亦可選擇以対象銷售額10%之方式（二者不併收）。攤位區位・電源・進場・安全條件以書面確認後再行告知。" },
    { name: "實物贊助", price: "另行洽談", body: "以餐食・參加獎品・土產等實物提供之贊助（提案）。依提供內容，以Community Partner相當之刊登為參考，以書面定之。" },
  ],
  benefitsH: "權益內容",
  benefitsLead: "贊助夥伴的名字，將留在節慶會場的風景與紀錄之中。",
  benefits: [
    { title: "官方網站", body: "於大會頁面與夥伴頁面刊登標誌橫幅。Main Partner為大會頁面頂部最高位置的大橫幅，Official Partner為標誌橫幅，Community Partner為夥伴頁面的名稱刊載。贊助發表時亦將於大會頁面內介紹。" },
    { title: "會場直旗", body: "Main Partner 4支／Official Partner 2支，設置於會場入口・場館內（製作費包含於贊助金之設計）。Community Partner於會場內夥伴一覽板刊載名稱。" },
    { title: "大會T恤", body: "於參加選手・工作人員穿著的大會T恤上印刷標誌。Main Partner為背面中央大標誌，Official Partner為背面標誌列，Community Partner為名稱（文字）列。" },
    { title: "大會手冊", body: "於當日發放的冊子刊載封面標誌・廣告・企業名稱。Main Partner為封面標誌＋廣告1頁，Official Partner為內頁廣告，Community Partner為名稱刊載。亦可僅贊助廣告。" },
    { title: "社群媒體", body: "於RBA官方Instagram（追蹤者約9,100）介紹。Main Partner為贊助發表貼文＋大會報告貼文，Official Partner為大會宣傳或報告貼文其中之一的介紹。" },
    { title: "MC介紹・成果報告", body: "於開幕式・頒獎典禮由MC介紹企業名稱（Main Partner可協議與MVP頒獎連動）。大會結束後，所有方案均致送附照片的成果報告。" },
  ],
  stepsH: "申請流程",
  steps: [
    { title: "免費洽詢", body: "請透過表單洽詢。僅送出表單不會產生契約或請求。我們首先希望有約15分鐘的時間向您說明大會內容。" },
    { title: "書面協議", body: "確認刊登・稱呼範圍、金額、稅務區分與取消條件，並以書面達成協議。" },
    { title: "個別請求・付款", body: "協議後，再個別告知請求與付款方式。本頁面不會直接進行付款。" },
    { title: "刊登與成果報告", body: "於大會中進行刊登・介紹，結束後致送附照片的成果報告。" },
  ],
  deadlineDate: "截止目標：2027年1月12日（二）",
  deadlineBody: "贊助申請・洽詢的截止目標為2027年1月12日（二），係因標誌刊登物的製作時程，與大會參加申請截止日相同。截止後的洽詢，將於製作時程可及的範圍內個別対応。",
  closedNote: "線上新申請已結束。關於贊助，請直接聯絡RBA。",
  mailLabel: "以電子郵件洽詢",
  notes: [
    "不保證來場人數、媒體觸及或海外球隊參加數量。",
    "刊登・稱呼等權利範圍，以書面協議確定。",
    "稅務區分、契約內容與取消條件，於協議後推進。",
  ],
  conceptH: "地域與世界，站在同一座球場。",
  conceptLead: "RIZEHOPE JAPAN 2027 是 U12 國際交流籃球大會。日本國內 U12 球隊、以原所屬球隊身分參加的個人參加者（RBA UNITED），以及來自海外的孩子們，將站在柴田町綜合體育館的同一座球場上。我們追求的不只是勝負——與平時不同的夥伴、不同的對手、在不同的土地上打球，這些經驗本身就能讓孩子成長。",
  conceptCards: [
    { title: "育成為中心", body: "RBA 的計畫是以青少年育成與國際交流為目的的非營利活動，參加費控制在實費水準。RIZEHOPE 也以相同前提舉辦，主角是每一位孩子的成長。" },
    { title: "球隊與個人，同一座球場", body: "日本國內 U12 球隊（最多 10 隊名額）與以東北小學六年級為主的 UNITED 個人參加（名額 12 名）站在同一座球場上。海外的孩子們也將加入這個圈子。" },
    { title: "不是一次性的活動", body: "RIZEHOPE 將作為在東北舉辦的國際育成大會，逐年持續成長。以 2027 年第一屆的成果為基礎，決定第二屆以後的形貌。" },
  ],
  unitedH: "關於 RBA UNITED",
  unitedBody: "RBA UNITED 是 RBA 的個人參加型計畫，參加者無需變更學校或俱樂部的所屬。沒有移籍，也沒有選拔。希望參加的選手以個人身分申請，作為僅為該大會組成的 UNITED 選手，從日本國內大會到海外的國際大會皆可出場。RIZEHOPE JAPAN 2027 正是 UNITED 將世界球隊邀請到日本的「邀請方」大會。",
  unitedPoints: ["無需移籍", "沒有選拔", "希望者皆可參加", "目的是育成"],
  unitedWindow: "UNITED 的洽詢與申請窗口，由代表西尾優人統一負責。",
  unitedLink: "查看 RBA UNITED 詳情",
  teamsH: "參賽球隊",
  teamsLead: "參賽球隊須經正式申請與主辦單位核准後確定。目前的確定狀況如下（截至 2026 年 12 月 30 日）。最終參賽球隊將於申請截止日 2027 年 1 月 12 日確定。",
  teamsConfirmedH: "已確定參賽的球隊",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "日本國內 U12 球隊" },
    { name: "浪岡南迷你籃球俱樂部", note: "日本國內 U12 球隊（青森・浪岡）" },
    { name: "RBA UNITED（個人參加）", note: "由東北小學五、六年級組成的個人參加球隊（名額 12 名）。已有確定參加者，其餘名額受理至 2027 年 1 月 12 日" },
  ],
  teamsAdjustingH: "預定參加・協調中的球隊",
  teamsAdjusting: [
    { name: "蒙古（INJ – Center for Nomadic Knowledge）", note: "球隊參加協調中" },
    { name: "來自韓國的個人參加（RBA UNITED）", note: "參加協調中" },
    { name: "Passion Sports（菲律賓）", note: "球隊參加協調中" },
    { name: "鶴岡籃球廣場（山形）", note: "重新考慮參加中" },
  ],
  teamsNote: "「協調中」的球隊，在正式申請與核准完成前，參賽尚未確定。此外，也正向包含台灣、越南在內的海外球隊擴大邀請。確定狀況將於申請截止後更新。",
};

const zhCn: Copy = {
  back: "← RIZEHOPE JAPAN 2027 大会页面",
  org: "RIOT BASKETBALL ACADEMY",
  kicker: "RIZEHOPE JAPAN 2027 / SPONSORSHIP",
  heroTitle: "全世界的孩子，齐聚柴田小镇的日子。",
  heroLead: "2027年2月27日・28日，宫城县柴田町。U12国际交流大会「RIZEHOPE JAPAN 2027」既是比赛的舞台，也是地区与世界相遇的两天节日。我们诚邀赞助伙伴，与我们一起打造这个舞台。",
  meta: ["2027年2月27日（六）・28日（日）", "柴田町综合体育馆（宫城县柴田町）", "赞助申请・咨询截止：2027年1月12日（二）"],
  ctaApply: "咨询赞助・地区合作（免费）",
  ctaEvent: "查看大会页面",
  heroCaption: "齐聚于RBA国际交流活动的各队选手（过往交流项目实绩照片）",
  overviewH: "大会概要",
  overviewLead: "日本国内U12球队，以及以东北地区小学六年级学生为主的个人参加选手，站在同一个球场上，迎接来自海外的孩子们。",
  facts: [
    { label: "日期", value: "2027年2月27日（六）・28日（日）" },
    { label: "场馆", value: "柴田町综合体育馆（宫城县柴田町）" },
    { label: "主办", value: "Riot Basketball Academy（RBA／2020年创立・以仙台为据点）" },
    { label: "形式", value: "国内U12球队（最多10队名额）与以东北小学六年级学生为主的个人参加（UNITED个人参加・名额12名）同场竞技的交流大会" },
    { label: "国际性", value: "来自蒙古、韩国、菲律宾的参加正在具体化，并已向台湾、越南发出邀请（各队确定情况将于申请截止日2027年1月12日确定）" },
    { label: "预计选手", value: "约43名（2026年12月27日时点运营费估算的前提）" },
    { label: "主办实绩", value: "指导选手4,000名以上（官方网站实绩页面刊载值）。2026年12月已在冲绳举办日本、台湾、韩国选手齐聚的国际青少年训练营" },
  ],
  nonprofitH: "非营利的活动",
  nonprofit: "RBA的项目是以青少年培养与国际交流为目的的非营利活动，参加费控制在设施费、指导与运营的实际费用相当水平。赞助不是「广告位的销售」，而是对这个交流场所本身的支持。刊登、称呼等对价范围，将以书面协议确定。",
  festivalH: "不只是比赛，是小镇的节日。",
  festivalLead: "在球场上的挑战之外，还有典礼、摊位与地区表演。选手、家人与地区居民共享同样的两天——我们把这场大会做成一场节日。",
  festivalCards: [
    { title: "开幕・闭幕典礼与颁奖", body: "从全队介绍・进场典礼，到表彰每一支球队挑战的闭幕典礼与颁奖。我们规划以孩子为主角的呈现，赞助伙伴将由MC在开幕式与颁奖典礼上介绍。" },
    { title: "节日市集・摊位", body: "规划本地餐饮・物产、体育用品与纪念商品的摊位进驻。摊位咨询自每日5,000日元起，会场的热闹本身就是大会的风景。" },
    { title: "观赛与家人时光", body: "家人与地区居民近距离守护孩子们挑战的两天。赞助伙伴的直旗与横幅，将在这片加油声的风景中被看见。观赛条件将于场馆与安全体制确认后公布。" },
    { title: "地区表演", body: "规划在开幕式与比赛间歇，安排本地啦啦队・舞蹈等演出。为地区的孩子们也准备发表的舞台，让这里成为全镇共同的交流场所。" },
  ],
  festivalNote: "演出、摊位与表演内容，将以孩子的休息与安全为优先，于场馆许可与实施条件确认后决定。",
  kidsCaption: "在日本体育馆齐聚于RBA项目中的小学生选手（实绩照片）",
  townH: "场馆所在，柴田町。",
  townBody: "设有柴田町综合体育馆的宫城县柴田町，是以白石川沿岸樱花大道闻名的小镇。世界的孩子们齐聚此地，地区的家人守护在旁——RIZEHOPE是与小镇居民共同打造的节日。赞助伙伴的直旗与横幅，将成为会场风景的一部分。",
  townCaption: "大会场馆所在的柴田町・船冈街景（白石川沿岸的樱花大道）",
  fundsH: "赞助金的用途",
  fundsLead: "赞助金将用于大会运营费（2027年2月27–28日・2天）。运营费估算的标准情景为¥466,200（2026年12月27日估算），明细全数公开如下。",
  legendBasis: "【有依据】依公开收费表・制度单价",
  legendEstimate: "【估算】无实际单价，以估计列计",
  funds: [
    { item: "场馆费", amount: "¥237,600", basis: "部分有依据", note: "柴田町综合体育馆主场馆全面2天・大会本部室・广播设备・电子计分显示・暖房。主场馆使用费与本部室依指定管理者的实际收费。暖房・设备的一部分含条例上限基准的估算（依实际金额变动）" },
    { item: "裁判・工作人员", amount: "¥40,000", basis: "估算", note: "裁判4名×2天的谢金" },
    { item: "当日运营人员", amount: "¥64,000", basis: "估算", note: "接待・记录・记录台工作・场布撤场 4名×2天。海外球队的口译・移动支援亦由此运营体制负责" },
    { item: "器材・消耗品", amount: "¥30,000", basis: "估算", note: "球、背心、记录表、贴扎、急救用品" },
    { item: "颁奖", amount: "¥20,000", basis: "估算", note: "奖状・奖杯／奖牌等" },
    { item: "参加者保险", amount: "¥22,400", basis: "制度单价", note: "体育安全保险（¥800／人）— 国内选手・个人参加者・工作人员・裁判由主办方负担的部分" },
    { item: "印刷品", amount: "¥20,000", basis: "估算", note: "大会手册・告示物・名牌" },
    { item: "通讯・杂费", amount: "¥10,000", basis: "估算", note: "大会运营相关的通讯・杂费" },
    { item: "预备费（5%）", amount: "¥22,200", basis: "—", note: "运营费的5%" },
  ],
  fundsTotalLabel: "合计（标准情景）",
  fundsRange: "依冷暖房请求条件等因素，总额介于¥302,400至约¥642,000之间。",
  whyH1: "仅靠参加费，无法支撑大会",
  why1: "国内球队参加费控制在每队¥66,000，但每位选手的运营成本约¥10,800，仅靠国内参加费无法支撑大会运营费。赞助金补足其差额，才能在维持实际费用水平参加费的同时，把海外的孩子们迎接到宫城。",
  whyH2: "赞助目标与成果报告",
  why2: "赞助目标合计约¥550,000，以支应标准情景的运营费（例：Main Partner 1家＋Official Partner 1家＋Community Partner 1家）。大会结束后，将向各赞助企业致送附照片的成果报告。",
  tiersH: "赞助方案",
  tiersLead: "Main／Official／Community Partner、节目册广告、摊位为大会官方页面的公开价格。冠名伙伴与实物赞助为2026年12月新设的方案（提案）。刊登的确定范围以书面协议确定。",
  featured: {
    name: "冠名合作伙伴",
    price: "¥500,000",
    tag: "提案｜冠名权＋最高位刊登",
    benefits: [
      "企业名称冠名于大会名称（例：「○○ presents RIZEHOPE JAPAN 2027」）",
      "所有权益的最高位刊登（大会页面顶部大横幅、会场直旗、大会T恤、手册封面）",
      "于开幕式・颁奖典礼上介绍",
      "附照片的成果报告",
    ],
  },
  tiers: [
    {
      name: "Main Partner",
      price: "¥300,000",
      tag: "官方页面公开价格",
      benefits: [
        "大会页面顶部大横幅（最高位置）",
        "会场直旗4支",
        "大会T恤背面大标志",
        "手册封面标志＋广告1页",
        "开幕式・颁奖典礼MC介绍（可协议与MVP颁奖联动）",
        "Instagram赞助发表帖文＋大会报告帖文介绍",
        "附照片的成果报告",
      ],
    },
    {
      name: "Official Partner",
      price: "¥150,000",
      tag: "官方页面公开价格",
      benefits: [
        "大会页面标志横幅",
        "会场直旗2支",
        "大会T恤背面标志列",
        "手册内页广告",
        "颁奖典礼MC介绍",
        "大会宣传・报告社交帖文介绍",
        "附照片的成果报告",
      ],
    },
    {
      name: "Community Partner",
      price: "¥100,000",
      tag: "官方页面公开价格",
      benefits: [
        "伙伴页面刊载企业名称",
        "会场内伙伴一览板刊载企业名称",
        "大会T恤企业名称（文字）列",
        "手册刊载企业名称",
        "附照片的成果报告",
      ],
    },
  ],
  smallTiers: [
    { name: "节目册广告", price: "¥10,000／¥30,000／¥50,000", body: "亦可仅以当日发放的大会手册广告作为单独赞助。尺寸区分以书面确认（企业伙伴页面公开价格）。" },
    { name: "摊位（摊商）", price: "¥5,000／日・¥10,000／2日", body: "于会场进行销售・宣传。亦可选择以对象销售额10%的方式（二者不并收）。摊位区位・电源・进场・安全条件以书面确认后再行告知。" },
    { name: "实物赞助", price: "另行商谈", body: "以餐食・参加奖品・土产等实物提供的赞助（提案）。依提供内容，以Community Partner相当的刊登为参考，以书面确定。" },
  ],
  benefitsH: "权益内容",
  benefitsLead: "赞助伙伴的名字，将留在节日会场的风景与记录之中。",
  benefits: [
    { title: "官方网站", body: "于大会页面与伙伴页面刊登标志横幅。Main Partner为大会页面顶部最高位置的大横幅，Official Partner为标志横幅，Community Partner为伙伴页面的名称刊载。赞助发表时亦将于大会页面内介绍。" },
    { title: "会场直旗", body: "Main Partner 4支／Official Partner 2支，设置于会场入口・场馆内（制作费包含于赞助金的设计）。Community Partner于会场内伙伴一览板刊载名称。" },
    { title: "大会T恤", body: "于参加选手・工作人员穿着的大会T恤上印刷标志。Main Partner为背面中央大标志，Official Partner为背面标志列，Community Partner为名称（文字）列。" },
    { title: "大会手册", body: "于当日发放的册子刊载封面标志・广告・企业名称。Main Partner为封面标志＋广告1页，Official Partner为内页广告，Community Partner为名称刊载。亦可仅赞助广告。" },
    { title: "社交媒体", body: "于RBA官方Instagram（关注者约9,100）介绍。Main Partner为赞助发表帖文＋大会报告帖文，Official Partner为大会宣传或报告帖文其中之一的介绍。" },
    { title: "MC介绍・成果报告", body: "于开幕式・颁奖典礼由MC介绍企业名称（Main Partner可协议与MVP颁奖联动）。大会结束后，所有方案均致送附照片的成果报告。" },
  ],
  stepsH: "申请流程",
  steps: [
    { title: "免费咨询", body: "请通过表单咨询。仅送出表单不会产生合同或请求。我们首先希望有约15分钟的时间向您说明大会内容。" },
    { title: "书面协议", body: "确认刊登・称呼范围、金额、税务区分与取消条件，并以书面达成协议。" },
    { title: "个别请求・付款", body: "协议后，再个别告知请求与付款方式。本页面不会直接进行付款。" },
    { title: "刊登与成果报告", body: "于大会中进行刊登・介绍，结束后致送附照片的成果报告。" },
  ],
  deadlineDate: "截止目标：2027年1月12日（二）",
  deadlineBody: "赞助申请・咨询的截止目标为2027年1月12日（二），系因标志刊登物的制作时程，与大会参加申请截止日相同。截止后的咨询，将于制作时程可及的范围内个别对应。",
  closedNote: "线上新申请已结束。关于赞助，请直接联系RBA。",
  mailLabel: "以电子邮件咨询",
  notes: [
    "不保证来场人数、媒体触及或海外球队参加数量。",
    "刊登・称呼等权利范围，以书面协议确定。",
    "税务区分、合同内容与取消条件，于协议后推进。",
  ],
  conceptH: "地域与世界，站在同一座球场。",
  conceptLead: "RIZEHOPE JAPAN 2027 是 U12 国际交流篮球大会。日本国内 U12 球队、以原所属球队身份参加的个人参加者（RBA UNITED），以及来自海外的孩子们，将站在柴田町综合体育馆的同一座球场上。我们追求的不只是胜负——与平时不同的伙伴、不同的对手、在不同的土地上打球，这些经验本身就能让孩子成长。",
  conceptCards: [
    { title: "以育成为中心", body: "RBA 的项目是以青少年育成与国际交流为目的的非营利活动，参加费控制在实费水平。RIZEHOPE 也以相同前提举办，主角是每一位孩子的成长。" },
    { title: "球队与个人，同一座球场", body: "日本国内 U12 球队（最多 10 队名额）与以东北小学六年级为主的 UNITED 个人参加（名额 12 名）站在同一座球场上。海外的孩子们也将加入这个圈子。" },
    { title: "不是一次性的活动", body: "RIZEHOPE 将作为在东北举办的国际育成大会，逐年持续成长。以 2027 年第一届的成果为基础，决定第二届以后的形态。" },
  ],
  unitedH: "关于 RBA UNITED",
  unitedBody: "RBA UNITED 是 RBA 的个人参加型项目，参加者无需变更学校或俱乐部的所属。没有转会，也没有选拔。希望参加的选手以个人身份申请，作为仅为该大会组建的 UNITED 选手，从日本国内大会到海外的国际大会均可出场。RIZEHOPE JAPAN 2027 正是 UNITED 将世界球队邀请到日本的“邀请方”大会。",
  unitedPoints: ["无需转会", "没有选拔", "希望者均可参加", "目的是育成"],
  unitedWindow: "UNITED 的咨询与申请窗口，由代表西尾优人统一负责。",
  unitedLink: "查看 RBA UNITED 详情",
  teamsH: "参赛球队",
  teamsLead: "参赛球队须经正式申请与主办方批准后确定。目前的确定状况如下（截至 2026 年 12 月 30 日）。最终参赛球队将于申请截止日 2027 年 1 月 12 日确定。",
  teamsConfirmedH: "已确定参赛的球队",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "日本国内 U12 球队" },
    { name: "浪冈南迷你篮球俱乐部", note: "日本国内 U12 球队（青森・浪冈）" },
    { name: "RBA UNITED（个人参加）", note: "由东北小学五、六年级组成的个人参加球队（名额 12 名）。已有确定参加者，其余名额受理至 2027 年 1 月 12 日" },
  ],
  teamsAdjustingH: "预定参加・协调中的球队",
  teamsAdjusting: [
    { name: "蒙古（INJ – Center for Nomadic Knowledge）", note: "球队参加协调中" },
    { name: "来自韩国的个人参加（RBA UNITED）", note: "参加协调中" },
    { name: "Passion Sports（菲律宾）", note: "球队参加协调中" },
    { name: "鹤冈篮球广场（山形）", note: "重新考虑参加中" },
  ],
  teamsNote: "“协调中”的球队，在正式申请与批准完成前，参赛尚未确定。此外，也正向包括台湾、越南在内的海外球队扩大邀请。确定状况将于申请截止后更新。",
};

const ko: Copy = {
  back: "← RIZEHOPE JAPAN 2027 대회 페이지",
  org: "RIOT BASKETBALL ACADEMY",
  kicker: "RIZEHOPE JAPAN 2027 / SPONSORSHIP",
  heroTitle: "전 세계 아이들이 시바타 마을에 모이는 날.",
  heroLead: "2027년 2월 27일・28일, 미야기현 시바타초. U12 국제 교류 대회 「RIZEHOPE JAPAN 2027」은 경기의 장인 동시에 지역과 세계가 만나는 이틀간의 축제입니다. 그 무대를 함께 만들어 주실 후원 파트너를 모집합니다.",
  meta: ["2027년 2월 27일(토)・28일(일)", "시바타초 종합체육관(미야기현 시바타초)", "후원 신청・상담 마감: 2027년 1월 12일(화)"],
  ctaApply: "후원・지역 연계 상담하기(무료)",
  ctaEvent: "대회 페이지 보기",
  heroCaption: "RBA 국제 교류의 장에 모인 각 팀 선수들(과거 교류 프로그램 실적 사진)",
  overviewH: "대회 개요",
  overviewLead: "일본 국내 U12 팀과 도호쿠의 초등학교 6학년을 중심으로 한 개인 참가 선수가 같은 코트에 서서, 해외에서 온 아이들을 맞이하는 교류 대회입니다.",
  facts: [
    { label: "일정", value: "2027년 2월 27일(토)・28일(일)" },
    { label: "장소", value: "시바타초 종합체육관(미야기현 시바타초)" },
    { label: "주최", value: "Riot Basketball Academy(RBA／2020년 창설・센다이 거점)" },
    { label: "형식", value: "국내 U12 팀(최대 10팀)과 도호쿠 초등학교 6학년 중심의 개인 참가(UNITED 개인 참가・정원 12명)가 같은 코트에 서는 교류 대회" },
    { label: "국제성", value: "몽골・한국・필리핀의 참가가 구체화되고 있으며, 대만・베트남에도 초청을 넓히고 있습니다(각 팀의 확정 상황은 신청 마감일 2027년 1월 12일에 확정)" },
    { label: "예상 선수", value: "약 43명(2026년 12월 27일 시점 운영비 산출의 전제)" },
    { label: "주최 실적", value: "지도 선수 4,000명 이상(공식 사이트 실적 페이지 게재 수치). 2026년 12월에는 오키나와에서 일본・대만・한국 선수가 모이는 국제 유스 캠프를 개최했습니다" },
  ],
  nonprofitH: "비영리 활동입니다",
  nonprofit: "RBA의 프로그램은 청소년 육성과 국제 교류를 목적으로 하는 비영리 활동이며, 참가비는 시설비・지도・운영의 실비 수준으로 억제하고 있습니다. 후원은 「광고 지면의 판매」가 아니라, 이 교류의 장 자체를 지탱하는 지원입니다. 게재・호칭 등 대가의 범위는 서면 합의로 정합니다.",
  festivalH: "경기만이 아닌, 마을의 축제.",
  festivalLead: "코트 위의 도전에 세리머니, 출점, 지역 퍼포먼스가 겹쳐집니다. 선수와 가족, 지역 주민이 같은 이틀을 즐기는 축제로 대회를 만듭니다.",
  festivalCards: [
    { title: "개회・폐회 세리머니와 시상", body: "전 팀 소개・입장 세리머니부터 모든 팀의 도전을 기리는 폐회 세리머니와 시상까지. 아이들이 주인공인 연출을 계획하고 있습니다. 후원 파트너는 개회식・시상식에서 MC가 소개합니다." },
    { title: "페스티벌 마켓・출점", body: "지역 음식・물산, 스포츠 용품, 기념 굿즈의 출점을 계획하고 있습니다. 출점 상담은 1일 5,000엔부터. 회장의 활기가 그대로 대회의 풍경이 됩니다." },
    { title: "관람과 가족의 시간", body: "가족과 지역 주민이 아이들의 도전을 가까이에서 지켜보는 이틀. 후원 파트너의 노보리와 배너는 그 응원의 풍경 속에서 보이게 됩니다. 관람 조건은 시설・안전 체제 확인 후 안내합니다." },
    { title: "지역 퍼포먼스", body: "개회식과 경기 사이 휴식 시간에 지역 치어・댄스 등의 출연을 계획. 지역 아이들에게도 발표의 무대를 마련해 마을 전체의 교류의 장으로 만듭니다." },
  ],
  festivalNote: "연출・출점・출연 내용은 아이들의 휴식과 안전을 우선하여, 시설 허가와 실시 조건 확인 후 결정합니다.",
  kidsCaption: "일본 체육관에서 RBA 프로그램에 모인 초등학생 선수들(실적 사진)",
  townH: "회장은, 시바타초.",
  townBody: "시바타초 종합체육관이 있는 미야기현 시바타초은 시로이시강 연안의 벚꽃 가로수로 알려진 마을입니다. 전 세계 아이들이 이 마을에 모이고 지역 가족이 지켜보는 —— RIZEHOPE는 마을 분들과 함께 만드는 축제입니다. 후원 파트너의 노보리와 배너는 그 회장의 풍경의 일부가 됩니다.",
  townCaption: "대회 회장이 있는 시바타초・후나오카의 거리 풍경(시로이시강 연안의 벚꽃 가로수)",
  fundsH: "후원금의 사용처",
  fundsLead: "후원금은 대회 운영비(2027년 2월 27–28일・2일간)에 충당합니다. 운영비 산출은 표준 케이스 ¥466,200(2026년 12월 27일 산출). 내역을 모두 공개합니다.",
  legendBasis: "【근거 있음】공개 요금표・제도 단가에 근거",
  legendEstimate: "【추산】실적 단가가 없어 견적",
  funds: [
    { item: "회장비", amount: "¥237,600", basis: "일부 근거 있음", note: "시바타초 종합체육관 아레나 전면 2일간・대회 본부실・방송 설비・전광 득점 표시・난방. 아레나 사용료와 본부실은 지정 관리자의 실제 요금에 근거. 난방・설비 일부는 조례 상한 기준의 추산을 포함(실제 금액에 따라 변동)" },
    { item: "심판・오피셜", amount: "¥40,000", basis: "추산", note: "심판 4명×2일간의 사례금" },
    { item: "당일 운영 스태프", amount: "¥64,000", basis: "추산", note: "접수・기록・테이블 오피셜・설치 철수 4명×2일간. 해외 팀의 통역・이동 지원도 이 운영 체제로 담당" },
    { item: "비품・소모품", amount: "¥30,000", basis: "추산", note: "볼・빕스・스코어 시트・테이핑・구급 용품" },
    { item: "시상", amount: "¥20,000", basis: "추산", note: "상장・트로피／메달 등" },
    { item: "참가자 보험", amount: "¥22,400", basis: "제도 단가", note: "스포츠 안전 보험(¥800／인) — 국내 선수・개인 참가자・스태프・심판의 주최자 부담분" },
    { item: "인쇄물", amount: "¥20,000", basis: "추산", note: "대회 프로그램・게시물・명찰" },
    { item: "통신・잡비", amount: "¥10,000", basis: "추산", note: "대회 운영에 따른 통신・잡비" },
    { item: "예비비(5%)", amount: "¥22,200", basis: "—", note: "운영비의 5%" },
  ],
  fundsTotalLabel: "합계(표준 케이스)",
  fundsRange: "냉난방 청구 조건 등에 따라 ¥302,400〜약 ¥642,000의 폭이 있습니다.",
  whyH1: "참가비만으로는 충당할 수 없는 구조입니다",
  why1: "국내 팀 참가비는 1팀 ¥66,000으로 억제하고 있지만, 선수 1인당 운영비는 약 ¥10,800이 들어, 국내 참가비만으로는 대회 운영비를 충당할 수 없습니다. 후원금이 그 차이를 메움으로써, 참가비를 실비 수준으로 유지한 채 해외 아이들을 미야기에 맞이하는 대회가 성립합니다.",
  whyH2: "후원 목표와 실시 보고",
  why2: "후원 목표 합계는 표준 케이스의 운영비를 충당하는 약 ¥550,000입니다(예: Main Partner 1사＋Official Partner 1사＋Community Partner 1사). 대회 종료 후, 후원 각사에 사진이 포함된 실시 보고를 드립니다.",
  tiersH: "후원 플랜",
  tiersLead: "Main／Official／Community Partner, 프로그램 광고, 출점은 대회 공식 페이지의 공개 가격입니다. 타이틀 파트너와 현물 후원은 2026년 12월에 신설한枠(안)입니다. 게재의 확정 범위는 서면 합의로 정합니다.",
  featured: {
    name: "타이틀 파트너",
    price: "¥500,000",
    tag: "안｜타이틀 권리＋최상위 게재",
    benefits: [
      "대회명에 기업명을 타이틀로 표기(예: 「○○ presents RIZEHOPE JAPAN 2027」)",
      "모든 특전의 최상위 게재(대회 페이지 상단의 대형 배너, 회장 노보리, 대회 T셔츠, 프로그램 표지)",
      "개회식・시상식에서의 소개",
      "사진 포함 실시 보고",
    ],
  },
  tiers: [
    {
      name: "Main Partner",
      price: "¥300,000",
      tag: "공식 페이지 공개 가격",
      benefits: [
        "대회 페이지 상단에 대형 배너(최상위 위치)",
        "회장 노보리 4개",
        "대회 T셔츠 뒷면에 대형 로고",
        "프로그램 표지 로고＋광고 1페이지",
        "개회식・시상식 MC 소개(MVP 시상과의 연동도 협의 가능)",
        "Instagram 후원 발표 게시물＋대회 보고 게시물 소개",
        "사진 포함 실시 보고",
      ],
    },
    {
      name: "Official Partner",
      price: "¥150,000",
      tag: "공식 페이지 공개 가격",
      benefits: [
        "대회 페이지에 로고 배너",
        "회장 노보리 2개",
        "대회 T셔츠 뒷면 로고 열",
        "프로그램 내지 광고",
        "시상식 MC 소개",
        "대회 공지・보고 SNS 게시물 소개",
        "사진 포함 실시 보고",
      ],
    },
    {
      name: "Community Partner",
      price: "¥100,000",
      tag: "공식 페이지 공개 가격",
      benefits: [
        "파트너 페이지에 기업명 게재",
        "회장 내 파트너 일람 보드에 기업명 게재",
        "대회 T셔츠에 기업명(텍스트) 열",
        "프로그램에 기업명 게재",
        "사진 포함 실시 보고",
      ],
    },
  ],
  smallTiers: [
    { name: "프로그램 광고", price: "¥10,000／¥30,000／¥50,000", body: "당일 배포되는 대회 프로그램 광고만의 단독 후원도 가능합니다. 사이즈 구분은 서면으로 확인합니다(기업 파트너 페이지 공개 가격)." },
    { name: "출점(벤더)", price: "¥5,000／일・¥10,000／2일", body: "회장에서의 물품 판매・PR. 대상 매출의 10%로 하는 방식도 선택할 수 있습니다(병행 징수 없음). 구역・전원・반입・안전 조건을 서면으로 확인한 후 안내합니다." },
    { name: "현물 후원", price: "상담 후 결정", body: "식사・참가상・기념품 등 현물 제공에 의한 후원(안). 제공 내용에 따라 Community Partner에 준하는 게재를 기준으로 서면으로 정합니다." },
  ],
  benefitsH: "특전 내용",
  benefitsLead: "후원 파트너의 이름은 축제 회장의 풍경과 그 기록 속에 남습니다.",
  benefits: [
    { title: "홈페이지", body: "대회 페이지와 파트너 페이지에 로고 배너를 게재. Main Partner는 대회 페이지 상단의 최상위 위치에 대형 배너, Official Partner는 로고 배너, Community Partner는 파트너 페이지의 기업명 게재입니다. 후원 발표 시에는 대회 페이지 안에서도 소개합니다." },
    { title: "회장 노보리", body: "Main Partner 4개／Official Partner 2개를 회장 입구・아레나 안에 설치합니다(제작비는 후원금에 포함하는 설계). Community Partner는 회장 내 파트너 일람 보드에 기업명을 게재합니다." },
    { title: "대회 T셔츠", body: "참가 선수・스태프가 착용하는 대회 T셔츠에 로고를 인쇄. Main Partner는 뒷면 중앙에 대형 로고, Official Partner는 뒷면 로고 열, Community Partner는 기업명(텍스트) 열입니다." },
    { title: "대회 프로그램", body: "당일 배포 책자에 표지 로고・광고・기업명을 게재. Main Partner는 표지 로고＋광고 1페이지, Official Partner는 내지 광고, Community Partner는 기업명 게재입니다. 광고만의 단독 후원도 가능합니다." },
    { title: "SNS", body: "RBA 공식 Instagram(팔로워 약 9,100)에서 소개합니다. Main Partner는 후원 발표 게시물＋대회 보고 게시물, Official Partner는 대회 공지・보고 중 어느 하나의 게시물 소개입니다." },
    { title: "MC 소개・실시 보고", body: "개회식・시상식에서 MC가 기업명을 소개합니다(Main Partner는 MVP 시상과의 연동도 협의 가능). 대회 종료 후에는 전 티어 공통으로 사진 포함 실시 보고를 보내 드립니다." },
  ],
  stepsH: "신청 흐름",
  steps: [
    { title: "무료 상담", body: "폼으로 상담해 주세요. 전송만으로 계약・청구는 발생하지 않습니다. 먼저 15분 정도 대회 내용을 설명할 기회를 부탁드리고 있습니다." },
    { title: "서면 합의", body: "게재・호칭 범위, 금액, 세금 구분, 취소 조건을 확인하고 서면으로 합의합니다." },
    { title: "개별 청구・결제", body: "합의 후에 개별적으로 청구・결제를 안내합니다. 이 페이지에서 직접 결제하는 일은 없습니다." },
    { title: "게재와 실시 보고", body: "대회에서 게재・소개를 진행하고, 종료 후 사진 포함 실시 보고를 드립니다." },
  ],
  deadlineDate: "마감 목표: 2027년 1월 12일(화)",
  deadlineBody: "후원 신청・상담의 마감 목표는 2027년 1월 12일(화)입니다. 로고 게재물 제작 일정 때문이며, 대회 참가 신청 마감과 같은 날입니다. 마감 후 상담도 게재물 제작이 가능한 범위에서 개별 대응합니다.",
  closedNote: "온라인 신규 접수는 종료되었습니다. 후원에 대해서는 RBA에 직접 문의해 주세요.",
  mailLabel: "이메일 문의",
  notes: [
    "내장자 수・미디어 도달・해외 팀 참가 수는 보장하지 않습니다.",
    "게재・호칭 등의 권리 범위는 서면 합의로 확정합니다.",
    "세금 구분・계약 내용・취소 조건은 합의 후 진행합니다.",
  ],
  conceptH: "지역과 세계가, 같은 코트에 서다.",
  conceptLead: "RIZEHOPE JAPAN 2027은 U12 국제 교류 농구 대회입니다. 일본 국내 U12 팀과, 소속 팀 그대로 참가하는 개인 참가(RBA UNITED), 그리고 해외에서 맞이하는 아이들이 시바타초 종합체육관의 같은 코트에 섭니다. 목표는 승패만으로 잴 수 없는 경험입니다. 평소와 다른 동료, 다른 상대, 다른 땅에서 뛰는 경험 그 자체가 아이를 성장시킵니다.",
  conceptCards: [
    { title: "육성이 중심입니다", body: "RBA의 프로그램은 청소년 육성과 국제 교류를 목적으로 한 비영리 활동으로, 참가비는 실비 수준으로 억제하고 있습니다. RIZEHOPE도 같은 전제로 운영하며, 대회의 주인공은 아이들 한 사람 한 사람의 성장입니다." },
    { title: "팀과 개인이, 같은 코트에", body: "일본 국내 U12 팀(최대 10팀)과 도호쿠 초등학교 6학년을 중심으로 한 UNITED 개인 참가(정원 12명)가 같은 코트에 서는 형식입니다. 해외 아이들도 이 울타리 안으로 맞이합니다." },
    { title: "한 번으로 끝내지 않습니다", body: "RIZEHOPE는 도호쿠에서 여는 국제 육성 대회로서 매년 키워 가는 대회입니다. 제1회인 2027년 대회의 실적을 바탕으로 제2회 이후의 모습을 정해 갑니다." },
  ],
  unitedH: "RBA UNITED 소개",
  unitedBody: "RBA UNITED는 학교나 클럽 소속을 바꾸지 않고 참가할 수 있는 RBA의 개인 참가형 프로그램입니다. 이적도, 선발도 필요 없습니다. 참가를 희망하는 선수가 개인으로 신청하고, 그 대회만을 위해 편성되는 UNITED 선수로서 국내 대회부터 해외 국제 대회까지 출전합니다. RIZEHOPE JAPAN 2027은 그 UNITED가 세계의 팀을 일본으로 초대하는 '초대하는 측'의 대회입니다.",
  unitedPoints: ["이적 없음", "선발 없음", "희망자 전원 참가", "목적은 육성"],
  unitedWindow: "UNITED 상담・신청 창구는 대표 니시오 마사토가 일관되게 담당합니다.",
  unitedLink: "RBA UNITED 자세히 보기",
  teamsH: "출전 팀",
  teamsLead: "출전 팀은 정식 신청과 주최자 승인을 거쳐 확정됩니다. 현재 확정 상황은 다음과 같습니다(2026년 12월 30일 기준). 최종 출전 팀은 신청 마감일인 2027년 1월 12일에 확정됩니다.",
  teamsConfirmedH: "출전이 확정된 팀",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "일본 국내 U12 팀" },
    { name: "나미오카미나미 미니 농구 클럽", note: "일본 국내 U12 팀(아오모리・나미오카)" },
    { name: "RBA UNITED(개인 참가)", note: "도호쿠 초등학교 5・6학년으로 편성하는 개인 참가 팀(정원 12명). 참가 확정자가 나와 있으며, 남은 자리는 2027년 1월 12일까지 접수 중입니다" },
  ],
  teamsAdjustingH: "참가 예정・조정 중인 팀",
  teamsAdjusting: [
    { name: "몽골(INJ – Center for Nomadic Knowledge)", note: "팀 참가를 향해 조정 중" },
    { name: "한국에서 온 개인 참가(RBA UNITED)", note: "참가를 향해 조정 중" },
    { name: "Passion Sports(필리핀)", note: "팀 참가를 향해 조정 중" },
    { name: "쓰루오카 바스케노히로바(야마가타)", note: "참가를 재검토 중" },
  ],
  teamsNote: "'조정 중'인 팀은 정식 신청・승인이 완료될 때까지 출전이 확정되지 않습니다. 이 외에도 대만・베트남을 포함한 해외 팀으로 초대를 넓히고 있습니다. 확정 상황은 신청 마감 후 갱신합니다.",
};

const mn: Copy = {
  back: "← RIZEHOPE JAPAN 2027 тэмцээний хуудас",
  org: "RIOT BASKETBALL ACADEMY",
  kicker: "RIZEHOPE JAPAN 2027 / SPONSORSHIP",
  heroTitle: "Дэлхийн хүүхдүүд Шибата хотноо цуглах өдөр.",
  heroLead: "2027 оны 2-р сарын 27・28-нд Мияги мужийн Шибата хотноо болох U12 олон улсын солилцооны тэмцээн 「RIZEHOPE JAPAN 2027」 нь тэмцээний талбар төдийгүй, бүс нутаг ба дэлхий уулзах хоёр өдрийн баяр юм. Тэр тайзыг хамтдаа бүтээх ивээн тэтгэгч түншүүдийг урьж байна.",
  meta: ["2027 оны 2-р сарын 27(Бямба)・28(Ням)", "Шибата хотын нэгдсэн биеийн тамирын ордон(Мияги, Шибата)", "Ивээн тэтгэлгийн өргөдөл・зөвлөгөөний эцсийн хугацаа: 2027 оны 1-р сарын 12(Мягмар)"],
  ctaApply: "Ивээн тэтгэлэг・бүс нутгийн хамтын ажиллагааны зөвлөгөө(үнэгүй)",
  ctaEvent: "Тэмцээний хуудсыг үзэх",
  heroCaption: "RBA-гийн олон улсын солилцооны талбарт цугласан багуудын тамирчид(өмнөх солилцооны хөтөлбөрийн бодит зураг)",
  overviewH: "Тэмцээний танилцуулга",
  overviewLead: "Японы дотоодын U12 багууд болон Тохоку бүсийн 6-р ангийн сурагчдыг голлосон хувийн оролцогчид нэг талбайд зогсож, гадаадаас ирсэн хүүхдүүдийг угтах солилцооны тэмцээн юм.",
  facts: [
    { label: "Хугацаа", value: "2027 оны 2-р сарын 27(Бямба)・28(Ням)" },
    { label: "Байр", value: "Шибата хотын нэгдсэн биеийн тамирын ордон(Мияги муж, Шибата хот)" },
    { label: "Зохион байгуулагч", value: "Riot Basketball Academy(RBA／2020 онд байгуулагдсан・Сэндайд төвтэй)" },
    { label: "Хэлбэр", value: "Дотоодын U12 багууд(дээд тал нь 10 баг) болон Тохоку бүсийн 6-р ангийн сурагчдыг голлосон хувийн оролцоо(UNITED хувийн оролцоо・12 хүн) нэг талбайд зогсох солилцооны тэмцээн" },
    { label: "Олон улсын шинж", value: "Монгол, Солонгос, Филиппинээс оролцох нь тодорхой болж байгаа бөгөөд Тайвань, Вьетнамд ч урилга өргөжүүлж байна(баг бүрийн эцсийн байдал 2027 оны 1-р сарын 12-ны өргөдлийн эцсийн хугацаанд баталгаажна)" },
    { label: "Тамирчдын тоо", value: "Ойролцоогоор 43 тамирчин(2026 оны 12-р сарын 27-ны үйл ажиллагааны зардлын тооцооны урьдчилсан нөхцөл)" },
    { label: "Зохион байгуулагчийн туршлага", value: "4,000 гаруй тамирчин дасгалжуулсан(албан ёсны сайтын амжилтын хуудсанд нийтэлсэн тоо). 2026 оны 12-р сард Окинавад Япон, Тайвань, Солонгосын тамирчид цугласан олон улсын залуучуудын кемпийг зохион байгуулсан" },
  ],
  nonprofitH: "Ашгийн бус үйл ажиллагаа",
  nonprofit: "RBA-гийн хөтөлбөрүүд нь залуучуудын хөгжил, олон улсын солилцоог зорилготой ашгийн бус үйл ажиллагаа бөгөөд оролцооны төлбөрийг байр, дасгалжуулалт, үйл ажиллагааны бодит зардлын түвшинд барьдаг. Ивээн тэтгэлэг нь 「зар сурталчилгааны талбайн худалдаа」 биш, энэхүү солилцооны талбарыг өөрөө дэмжих дэмжлэг юм. Байршуулалт, нэршлийн хүрээг бичгээр тохиролцож тогтооно.",
  festivalH: "Зөвхөн тэмцээн биш — хотын баяр.",
  festivalLead: "Талбай дээрх сорилт дээр ёслол, худалдааны лангуу, бүс нутгийн үзүүлбэрүүд давхарлана. Тамирчид, гэр бүлүүд, бүс нутгийн оршин суугчид ижил хоёр өдрийг хуваалцдаг — бид энэ тэмцээнийг баяр болгон бүтээдэг.",
  festivalCards: [
    { title: "Нээлт・хаалтын ёслол ба шагнал гардуулалт", body: "Бүх багийн танилцуулга・оролтын ёслолоос эхлээд баг бүрийн сорилтыг үнэлэх хаалтын ёслол, шагнал гардуулалт хүртэл. Хүүхдүүд гол дүрд байх танилцуулгыг төлөвлөж байна. Ивээн тэтгэгч түншүүдийг нээлтийн болон шагнал гардуулах ёслолд MC танилцуулна." },
    { title: "Баярын зах・худалдааны лангуу", body: "Бүс нутгийн хоол・бүтээгдэхүүн, спортын хэрэгсэл, дурсгалын барааны лангууг төлөвлөж байна. Лангууны зөвлөгөө өдрийн 5,000 иенээс — байрны хөл хөдөлгөөн нь тэмцээний дүр төрх болно." },
    { title: "Үзэгчид ба гэр бүлийн цаг", body: "Гэр бүлүүд болон бүс нутгийн оршин суугчид хүүхдүүдийн сорилтыг ойроос харж дэмжих хоёр өдөр. Ивээн тэтгэгч түншүүдийн нобори далбаа, баннер нь тэр дэмжлэгийн дүр төрх дунд харагдана. Үзэх нөхцөлийг байр, аюулгүй байдлын тогтолцоо баталгаажсаны дараа мэдэгдэнэ." },
    { title: "Бүс нутгийн үзүүлбэр", body: "Нээлтийн ёслол болон тоглолтын завсарлагаар бүс нутгийн чир・бүжгийн үзүүлбэрийг төлөвлөж байна. Бүс нутгийн хүүхдүүдэд ч танилцуулгын тайз бэлдэж, хот даяарх солилцооны талбар болгоно." },
  ],
  festivalNote: "Танилцуулга, лангуу, үзүүлбэрийн агуулгыг хүүхдүүдийн амралт, аюулгүй байдлыг нэн тэргүүнд тавьж, байрны зөвшөөрөл болон хэрэгжүүлэх нөхцөл баталгаажсаны дараа шийдвэрлэнэ.",
  kidsCaption: "Японы биеийн тамирын ордонд RBA-гийн хөтөлбөрт цугласан бага ангийн тамирчид(бодит зураг)",
  townH: "Байр нь Шибата хот.",
  townBody: "Шибата хотын нэгдсэн биеийн тамирын ордон байрлах Мияги мужийн Шибата хот нь Широиши голын эрэг дагуух интоорын цэцгийн гудамжаар алдартай хот юм. Дэлхийн хүүхдүүд энэ хотод цуглаж, бүс нутгийн гэр бүлүүд харж дэмжинэ —— RIZEHOPE бол хотын оршин суугчидтай хамт бүтээдэг баяр юм. Ивээн тэтгэгч түншүүдийн нобори далбаа, баннер нь тэр байрны дүр төрхийн нэг хэсэг болно.",
  townCaption: "Тэмцээний байр байрлах Шибата хот・Фунаокагийн гудамж(Широиши голын эрэг дагуух интоорын цэцгийн гудамж)",
  fundsH: "Ивээн тэтгэлгийн хөрөнгийн зарцуулалт",
  fundsLead: "Ивээн тэтгэлгийн хөрөнгийг тэмцээний үйл ажиллагааны зардалд(2027 оны 2-р сарын 27–28・2 өдөр) зарцуулна. Үйл ажиллагааны зардлын тооцоо нь стандарт тохиолдолд ¥466,200(2026 оны 12-р сарын 27-нд тооцоолсон). Бүх задаргааг нийтэлж байна.",
  legendBasis: "【Үндэслэлтэй】Нийтэлсэн үнийн жагсаалт・албан ёсны нэгж үнэд үндэслэсэн",
  legendEstimate: "【Тооцоолол】Бодит нэгж үнэ байхгүй тул тооцоолсон",
  funds: [
    { item: "Байрны зардал", amount: "¥237,600", basis: "Хэсэгчлэн үндэслэлтэй", note: "Шибата хотын нэгдсэн биеийн тамирын ордны арена бүтэн 2 өдөр・тэмцээний төв өрөө・нэвтрүүлгийн төхөөрөмж・цахилгаан онооны дэлгэц・халаалт. Арена болон төв өрөөний төлбөр нь томилогдсон менежерийн бодит үнэд үндэслэнэ. Халаалт・төхөөрөмжийн нэг хэсэг нь журмын дээд хязгаарт суурилсан тооцоог агуулна(бодит дүнгээс хамаарч өөрчлөгдөнө)" },
    { item: "Шүүгч・албан хаагчид", amount: "¥40,000", basis: "Тооцоолол", note: "Шүүгч 4 хүн×2 өдрийн хөлс" },
    { item: "Тэмцээний өдрийн ажилтнууд", amount: "¥64,000", basis: "Тооцоолол", note: "Хүлээн авалт・оноо бүртгэл・ширээний албан хаагчид・бэлтгэл цэвэрлэгээ 4 хүн×2 өдөр. Гадаад багуудын орчуулга・шилжилтийн дэмжлэгийг мөн энэ үйл ажиллагааны баг хариуцна" },
    { item: "Тоног төхөөрөмж・хэрэглээний зүйлс", amount: "¥30,000", basis: "Тооцоолол", note: "Бөмбөг・өмсгөл・онооны хуудас・тейп・анхны тусламжийн хэрэгсэл" },
    { item: "Шагнал", amount: "¥20,000", basis: "Тооцоолол", note: "Өргөмжлөл・цом／медаль гэх мэт" },
    { item: "Оролцогчдын даатгал", amount: "¥22,400", basis: "Албан ёсны нэгж үнэ", note: "Спортын аюулгүй байдлын даатгал(¥800／хүн) — дотоодын тамирчид・хувийн оролцогчид・ажилтнууд・шүүгчдийн зохион байгуулагчийн хариуцах хэсэг" },
    { item: "Хэвлэл", amount: "¥20,000", basis: "Тооцоолол", note: "Тэмцээний хөтөлбөр・зарлал・нэрийн тэмдэг" },
    { item: "Харилцаа холбоо・бусад", amount: "¥10,000", basis: "Тооцоолол", note: "Тэмцээний үйл ажиллагаатай холбоотой харилцаа холбоо・бусад зардал" },
    { item: "Нөөц сан(5%)", amount: "¥22,200", basis: "—", note: "Үйл ажиллагааны зардлын 5%" },
  ],
  fundsTotalLabel: "Нийт(стандарт тохиолдол)",
  fundsRange: "Халаалт/хөргөлтийн тооцооны нөхцөл зэргээс хамаарч ¥302,400〜ойролцоогоор ¥642,000 хооронд хэлбэлзэнэ.",
  whyH1: "Оролцооны төлбөр дангаараа хангалтгүй бүтэц",
  why1: "Дотоодын багийн оролцооны төлбөрийг 1 баг ¥66,000-д барьж байгаа ч, тамирчин нэг бүрийн үйл ажиллагааны зардал ойролцоогоор ¥10,800 болж, дотоодын оролцооны төлбөр дангаараа тэмцээний үйл ажиллагааны зардлыг хангаж чадахгүй. Ивээн тэтгэлгийн хөрөнгө тэр зөрүүг нөхөж, оролцооны төлбөрийг бодит зардлын түвшинд барьсан хэвээр гадаадын хүүхдүүдийг Миягид угтах тэмцээн боломжтой болдог.",
  whyH2: "Ивээн тэтгэлгийн зорилт ба тайлан",
  why2: "Ивээн тэтгэлгийн нийт зорилт нь стандарт тохиолдлын үйл ажиллагааны зардлыг хангах ойролцоогоор ¥550,000 юм(жишээ нь: Main Partner 1 компани＋Official Partner 1 компани＋Community Partner 1 компани). Тэмцээний дараа ивээн тэтгэгч компани бүрд зурагтай хэрэгжилтийн тайланг хүргэнэ.",
  tiersH: "Ивээн тэтгэлгийн төлөвлөгөө",
  tiersLead: "Main／Official／Community Partner, хөтөлбөрийн зар сурталчилгаа, лангуу нь тэмцээний албан ёсны хуудсанд нийтэлсэн үнэ юм. Нэрэмжит түнш болон эд материалын ивээн тэтгэлэг нь 2026 оны 12-р сард шинээр бий болсон хүрээ(санал) юм. Байршуулалтын эцсийн хүрээг бичгээр тохиролцож тогтооно.",
  featured: {
    name: "Нэрэмжит түнш",
    price: "¥500,000",
    tag: "Санал｜Нэрэмжит эрх＋хамгийн дээд байршуулалт",
    benefits: [
      "Тэмцээний нэрэнд компанийн нэрийг тэмцээний нэрэнд оруулах(жишээ нь: 「○○ presents RIZEHOPE JAPAN 2027」)",
      "Бүх эрхийн хамгийн дээд байршуулалт(тэмцээний хуудасны дээд талын том баннер, байрны нобори, тэмцээний футболк, хөтөлбөрийн нүүр)",
      "Нээлтийн болон шагнал гардуулах ёслолд танилцуулах",
      "Зурагтай хэрэгжилтийн тайлан",
    ],
  },
  tiers: [
    {
      name: "Main Partner",
      price: "¥300,000",
      tag: "Албан ёсны хуудасны нийтэлсэн үнэ",
      benefits: [
        "Тэмцээний хуудасны дээд талд том баннер(хамгийн дээд байрлал)",
        "Байрны нобори далбаа 4 ширхэг",
        "Тэмцээний футболкны ард том лого",
        "Хөтөлбөрийн нүүрэн дээрх лого＋зар сурталчилгаа 1 хуудас",
        "Нээлтийн болон шагнал гардуулах ёслолд MC-ийн танилцуулга(MVP шагналтай холбох талаар ярилцаж болно)",
        "Instagram-д ивээн тэтгэлгийн зарлал нийтлэл＋тэмцээний тайлан нийтлэлд танилцуулах",
        "Зурагтай хэрэгжилтийн тайлан",
      ],
    },
    {
      name: "Official Partner",
      price: "¥150,000",
      tag: "Албан ёсны хуудасны нийтэлсэн үнэ",
      benefits: [
        "Тэмцээний хуудсанд лого баннер",
        "Байрны нобори далбаа 2 ширхэг",
        "Тэмцээний футболкны арын лого эгнээ",
        "Хөтөлбөрийн дотор хуудасны зар сурталчилгаа",
        "Шагнал гардуулах ёслолд MC-ийн танилцуулга",
        "Тэмцээний зарлал・тайлангийн SNS нийтлэлд танилцуулах",
        "Зурагтай хэрэгжилтийн тайлан",
      ],
    },
    {
      name: "Community Partner",
      price: "¥100,000",
      tag: "Албан ёсны хуудасны нийтэлсэн үнэ",
      benefits: [
        "Түншийн хуудсанд компанийн нэр байршуулах",
        "Байр доторх түншийн жагсаалтын самбарт компанийн нэр байршуулах",
        "Тэмцээний футболк дээр компанийн нэр(текст) эгнээ",
        "Хөтөлбөрт компанийн нэр байршуулах",
        "Зурагтай хэрэгжилтийн тайлан",
      ],
    },
  ],
  smallTiers: [
    { name: "Хөтөлбөрийн зар сурталчилгаа", price: "¥10,000／¥30,000／¥50,000", body: "Тэмцээний өдөр тараагдах хөтөлбөрт зөвхөн зар сурталчилгаа байршуулах дангаар ивээн тэтгэлэг мөн боломжтой. Хэмжээний ангиллыг бичгээр баталгаажуулна(компанийн түншийн хуудсанд нийтэлсэн үнэ)." },
    { name: "Лангуу(худалдагч)", price: "¥5,000／өдөр・¥10,000／2 өдөр", body: "Байранд бараа борлуулалт・PR хийх. Тохирох борлуулалтын 10%-ийг сонгох хэлбэр ч боломжтой(давхар ногдуулахгүй). Талбай・цахилгаан・ачаа оруулалт・аюулгүй байдлын нөхцөлийг бичгээр баталгаажуулсны дараа мэдэгдэнэ." },
    { name: "Эд материалын ивээн тэтгэлэг", price: "Зөвлөлдөнө", body: "Хоол・оролцооны бэлэг・нутгийн бүтээгдэхүүн зэрэг эд материалын хангамжаар ивээн тэтгэх(санал). Хангамжийн агуулгаас хамаарч Community Partner-тэй дүйцэх байршуулалтыг жишиг болгон бичгээр тогтооно." },
  ],
  benefitsH: "Эрхийн агуулга",
  benefitsLead: "Ивээн тэтгэгч түншийн нэр баярын байрны дүр төрх болон түүний тэмдэглэлд үлдэнэ.",
  benefits: [
    { title: "Нүүр хуудас", body: "Тэмцээний хуудас болон түншийн хуудсанд лого баннер байршуулна. Main Partner нь тэмцээний хуудасны дээд талын хамгийн дээд байрлалд том баннер, Official Partner нь лого баннер, Community Partner нь түншийн хуудсанд нэр байршуулалт юм. Ивээн тэтгэлэг зарлагдах үед тэмцээний хуудасны дотор ч танилцуулна." },
    { title: "Байрны нобори далбаа", body: "Main Partner 4 ширхэг／Official Partner 2 ширхэгийг байрны үүд・арена дотор суурилуулна(үйлдвэрлэлийн зардал нь ивээн тэтгэлгийн хөрөнгөд багтах зохиомжтой). Community Partner нь байр доторх түншийн жагсаалтын самбарт нэрээ байршуулна." },
    { title: "Тэмцээний футболк", body: "Оролцогч тамирчид・ажилтнуудын өмсөх тэмцээний футболк дээр лого хэвлэнэ. Main Partner нь ар талын голд том лого, Official Partner нь арын лого эгнээ, Community Partner нь нэр(текст) эгнээ юм." },
    { title: "Тэмцээний хөтөлбөр", body: "Тэмцээний өдөр тараагдах номонд нүүрэн дээрх лого・зар сурталчилгаа・компанийн нэрийг байршуулна. Main Partner нь нүүрэн дээрх лого＋зар сурталчилгаа 1 хуудас, Official Partner нь дотор хуудасны зар сурталчилгаа, Community Partner нь нэр байршуулалт юм. Зөвхөн зар сурталчилгааны дангаар ивээн тэтгэлэг мөн боломжтой." },
    { title: "SNS", body: "RBA-гийн албан ёсны Instagram(дагагч ойролцоогоор 9,100)-д танилцуулна. Main Partner нь ивээн тэтгэлгийн зарлал нийтлэл＋тэмцээний тайлан нийтлэл, Official Partner нь тэмцээний зарлал・тайлангийн аль нэг нийтлэлд танилцуулга юм." },
    { title: "MC танилцуулга・тайлан", body: "Нээлтийн болон шагнал гардуулах ёслолд MC компанийн нэрийг танилцуулна(Main Partner нь MVP шагналтай холбох талаар ярилцаж болно). Тэмцээний дараа бүх шатанд зурагтай хэрэгжилтийн тайланг илгээнэ." },
  ],
  stepsH: "Өргөдлийн урсгал",
  steps: [
    { title: "Үнэгүй зөвлөгөө", body: "Маягтаар зөвлөгөө авна уу. Зөвхөн илгээх нь гэрээ・нэхэмжлэл үүсгэхгүй. Эхлээд 15 орчим минутаар тэмцээний агуулгыг тайлбарлах боломжийг хүсч байна." },
    { title: "Бичгээр тохиролцоо", body: "Байршуулалт・нэршлийн хүрээ, дүн, татварын ангилал, цуцлах нөхцөлийг баталгаажуулж бичгээр тохиролцоно." },
    { title: "Тусдаа нэхэмжлэл・төлбөр", body: "Тохиролцооны дараа тус тусдаа нэхэмжлэл・төлбөрийг мэдэгдэнэ. Энэ хуудаснаас шууд төлбөр хийх зүйл байхгүй." },
    { title: "Байршуулалт ба тайлан", body: "Тэмцээнд байршуулалт・танилцуулга хийж, дууссаны дараа зурагтай хэрэгжилтийн тайланг хүргэнэ." },
  ],
  deadlineDate: "Эцсийн хугацааны зорилт: 2027 оны 1-р сарын 12(Мягмар)",
  deadlineBody: "Ивээн тэтгэлгийн өргөдөл・зөвлөгөөний эцсийн хугацааны зорилт нь 2027 оны 1-р сарын 12(Мягмар) юм. Лого байршуулалтын үйлдвэрлэлийн хуваарьтай холбоотой бөгөөд тэмцээний оролцооны өргөдлийн эцсийн хугацаатай ижил өдөр юм. Эцсийн хугацааны дараах зөвлөгөөг ч үйлдвэрлэлийн хуваарь амжих хүрээнд тус тусдаа хариуцна.",
  closedNote: "Онлайн шинэ өргөдөл дууссан. Ивээн тэтгэлгийн талаар RBA-тай шууд холбогдоно уу.",
  mailLabel: "Имэйлээр асуух",
  notes: [
    "Үзэгчдийн тоо・медиа хүрээ・гадаад багуудын оролцооны тоог баталгаажуулахгүй.",
    "Байршуулалт・нэршил зэрэг эрхийн хүрээг бичгээр тохиролцож тогтооно.",
    "Татварын ангилал・гэрээний агуулга・цуцлах нөхцөлийг тохиролцооны үндсэн дээр урагшлуулна.",
  ],
  conceptH: "Бүс нутаг ба дэлхий нэг талбайд.",
  conceptLead: "RIZEHOPE JAPAN 2027 нь U12 олон улсын солилцооны сагсан бөмбөгийн тэмцээн юм. Японы дотоодын U12 баг, өөрийн сургууль・клубтаа харьяалагдсан хэвээрээ оролцдог хувийн оролцогчид (RBA UNITED), мөн гадаадаас ирэх хүүхдүүд Шибата хотын нэгдсэн гимназиумын нэг талбайд зогсоно. Зорилго нь зөвхөн ялалт・ялагдлаар хэмжигдэхгүй туршлага юм. Өөр хамтрагчид, өөр өрсөлдөгчид, өөр газарт тоглох туршлага өөрөө хүүхдийг өсгөдөг.",
  conceptCards: [
    { title: "Хөгжил нь төвд", body: "RBA-ийн хөтөлбөр нь залуучуудын хөгжил・олон улсын солилцоог зорилготой ашгийн бус үйл ажиллагаа бөгөөд оролцооны төлбөрийг бодит зардалд барьдаг. RIZEHOPE ч мөн адил үндсэн зарчмаар явагдаж, тэмцээний гол дүр нь хүүхэд бүрийн өсөлт юм." },
    { title: "Баг ба хувь хүн нэг талбайд", body: "Японы дотоодын U12 баг (дээд тал нь 10 багийн байр) болон Тохоку бүсийн 6-р ангийн сурагчдыг төв болгосон UNITED хувийн оролцоо (12 байр) нэг талбайд зогсдог хэлбэр юм. Гадаадын хүүхдүүдийг ч мөн энэ хүрээнд угтдаг." },
    { title: "Нэг удаагийнх биш", body: "RIZEHOPE нь Тохоку бүсэд нээгддэг олон улсын хөгжлийн тэмцээн болон жил бүр өсгөж явах тэмцээн юм. 2027 оны анхны тэмцээний үр дүнд үндэслэн хоёр дахь удаагийн хэлбэрийг шийднэ." },
  ],
  unitedH: "RBA UNITED-ийн тухай",
  unitedBody: "RBA UNITED нь сургууль・клубын харьяаллаа өөрчлөхгүйгээр оролцох боломжтой RBA-ийн хувийн оролцооны хөтөлбөр юм. Шилжилт ч, шалгаруулалт ч хэрэггүй. Оролцохыг хүссэн тоглогч хувьдаа өргөдөл гаргаж, зөвхөн тэр тэмцээнд зориулан бүрдүүлсэн UNITED-ийн тоглогчийн хувиар дотоодын тэмцээнээс гадаадын олон улсын тэмцээн хүртэл оролцоно. RIZEHOPE JAPAN 2027 нь тэр UNITED дэлхийн багуудыг Японд урьдаг 'урих тал'-ын тэмцээн юм.",
  unitedPoints: ["Шилжилтгүй", "Шалгаруулалтгүй", "Хүссэн хүн бүр оролцоно", "Зорилго нь хөгжил"],
  unitedWindow: "UNITED-ийн зөвлөгөө・өргөдлийн цонхыг төлөөлөгч Нишио Масато тогтмол хариуцдаг.",
  unitedLink: "RBA UNITED-ийн дэлгэрэнгүйг үзэх",
  teamsH: "Оролцох багууд",
  teamsLead: "Оролцох багууд нь албан ёсны өргөдөл болон зохион байгуулагчийн зөвшөөрлөөр баталгааждаг. Одоогийн баталгаажсан байдал дараах байдалтай байна (2026 оны 12-р сарын 30-ны байдлаар). Эцсийн оролцох багууд өргөдлийн эцсийн хугацаа болох 2027 оны 1-р сарын 12-нд баталгаажна.",
  teamsConfirmedH: "Оролцоо нь баталгаажсан багууд",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "Японы дотоодын U12 баг" },
    { name: "Намиока Минами мини сагсан бөмбөгийн клуб", note: "Японы дотоодын U12 баг (Аомори, Намиока)" },
    { name: "RBA UNITED (хувийн оролцоо)", note: "Тохоку бүсийн 5・6-р ангийн сурагчдаас бүрдэх хувийн оролцооны баг (12 байр). Баталгаажсан оролцогчид байгаа бөгөөд үлдсэн байрыг 2027 оны 1-р сарын 12 хүртэл хүлээн авч байна" },
  ],
  teamsAdjustingH: "Оролцохоор төлөвлөсөн・тохиролцож буй багууд",
  teamsAdjusting: [
    { name: "Монгол (INJ – Center for Nomadic Knowledge)", note: "Багийн оролцоог тохиролцож байна" },
    { name: "Солонгосоос ирэх хувийн оролцоо (RBA UNITED)", note: "Оролцоог тохиролцож байна" },
    { name: "Passion Sports (Филиппин)", note: "Багийн оролцоог тохиролцож байна" },
    { name: "Цүрүока Баскет-но-Хироба (Ямагата)", note: "Оролцоог дахин хэлэлцэж байна" },
  ],
  teamsNote: "'Тохиролцож буй' багууд нь албан ёсны өргөдөл・зөвшөөрөл дуусах хүртэл оролцоо нь баталгаажаагүй. Үүнээс гадна Тайвань・Вьетнамыг оролцуулсан гадаад багуудад урилгыг өргөтгөж байна. Баталгаажсан байдлыг өргөдлийн эцсийн хугацааны дараа шинэчилнэ.",
};

const copy: Record<RizehopeSponsorLocale, Copy> = {
  ja,
  en,
  "zh-tw": zhTw,
  "zh-cn": zhCn,
  ko,
  mn,
};

const eventPaths: Record<RizehopeSponsorLocale, string> = {
  ja: "/ja/international/rizehope-japan-2027",
  en: "/international/rizehope-japan-2027",
  "zh-tw": "/zh-tw/international/rizehope-japan-2027",
  "zh-cn": "/zh-cn/international/rizehope-japan-2027",
  ko: "/ko/international/rizehope-japan-2027",
  mn: "/mn/international/rizehope-japan-2027",
};

const unitedPaths: Record<RizehopeSponsorLocale, string> = {
  ja: "/ja/united",
  en: "/united",
  "zh-tw": "/zh-tw/united",
  "zh-cn": "/zh-cn/united",
  ko: "/ko/united",
  mn: "/united",
};

export function RizehopeSponsors({ locale, open }: { locale: RizehopeSponsorLocale; open: boolean }) {
  const c = copy[locale];
  const eventPath = eventPaths[locale];
  return (
    <div className={styles.page} lang={rizehopeSponsorLang[locale]}>
      <header className={styles.hero}>
        <div className={styles.inner}>
          <a className={styles.ctaGhost} href={eventPath} style={{ minHeight: 40, padding: "8px 16px", fontSize: 13 }}>{c.back}</a>
          <div className={styles.heroTop} style={{ marginTop: 30 }}>
            <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={54} height={76} style={{ objectFit: "contain", height: 64, width: "auto" }} />
            <div>
              <p className={styles.heroOrg}>{c.org}</p>
              <p className={styles.heroEvent}>RIZEHOPE JAPAN 2027</p>
            </div>
          </div>
          <p className={styles.kicker}>{c.kicker}</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>{c.heroTitle}</h1>
          <p className={styles.heroLead}>{c.heroLead}</p>
          <div className={styles.metaRow}>{c.meta.map((m) => <span key={m}>{m}</span>)}</div>
          <div className={styles.actions}>
            {open
              ? <a className={styles.ctaPrimary} href={sponsorForm} target="_blank" rel="noopener noreferrer">{c.ctaApply}</a>
              : <a className={styles.ctaPrimary} href={contactMail}>{c.mailLabel}</a>}
            <a className={styles.ctaGhost} href={eventPath}>{c.ctaEvent}</a>
          </div>
          {!open && <p className={styles.small} style={{ color: "inherit" }}>{c.closedNote}</p>}
        </div>
      </header>

      <div className={styles.photoBand}>
        <figure>
          <Image className={styles.photoHero} src="/media/rizehope/arena-bench.jpg" alt={c.heroCaption} width={1206} height={908} priority />
          <figcaption>{c.heroCaption}</figcaption>
        </figure>
        <div className={styles.gallery}>
          <figure>
            <Image src="/media/rizehope/team-huddle.jpg" alt={c.kidsCaption} width={1206} height={908} />
          </figure>
          <figure>
            <Image src="/media/rizehope/team-lineup.jpg" alt={c.kidsCaption} width={1206} height={908} />
          </figure>
          <figure>
            <Image src="/media/rizehope/player-intro.jpg" alt={c.kidsCaption} width={1206} height={904} />
          </figure>
        </div>
      </div>

      <section className={styles.band}>
        <div className={styles.inner}>
          <p className={styles.kicker}>01 / OVERVIEW</p>
          <h2 className={styles.serif}>{c.overviewH}</h2>
          <p className={styles.lead}>{c.overviewLead}</p>
          <dl className={styles.facts}>
            {c.facts.map((f) => (
              <div className={styles.fact} key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          <div className={styles.nonprofit}>
            <h3>{c.nonprofitH}</h3>
            <p>{c.nonprofit}</p>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandWhite}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>02 / FESTIVAL</p>
          <h2 className={styles.serif}>{c.festivalH}</h2>
          <p className={styles.lead}>{c.festivalLead}</p>
          <div className={styles.festGrid}>
            {c.festivalCards.map((card, i) => (
              <article className={styles.festCard} key={card.title}>
                <span className={`${styles.no} ${styles.serif}`}>0{i + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.small}>{c.festivalNote}</p>
          <div className={styles.split}>
            <figure>
              <Image className={styles.photoWide} src="/media/rizehope/festival-dance.jpg" alt={c.kidsCaption} width={1206} height={904} />
              <figcaption>{c.kidsCaption}</figcaption>
            </figure>
            <div>
              <h3 className={styles.serif}>{c.townH}</h3>
              <p>{c.townBody}</p>
              <figure style={{ marginTop: 22 }}>
                <Image src="/media/united-miyagi/shibata-funaoka.webp" alt={c.townCaption} width={720} height={540} style={{ width: "100%", height: "auto", display: "block" }} />
                <figcaption>{c.townCaption}</figcaption>
              </figure>
            </div>
          </div>
          <figure className={styles.wideFigure}>
            <Image className={styles.photoWide} src="/media/rizehope/spotlight-girls.jpg" alt={c.kidsCaption} width={1206} height={904} />
          </figure>
        </div>
      </section>

      <section className={styles.band} id="concept">
        <div className={styles.inner}>
          <p className={styles.kicker}>03 / CONCEPT · UNITED · TEAMS</p>
          <h2 className={styles.serif}>{c.conceptH}</h2>
          <p className={styles.lead}>{c.conceptLead}</p>
          <div className={styles.festGrid}>
            {c.conceptCards.map((card, i) => (
              <article className={styles.festCard} key={card.title}>
                <span className={`${styles.no} ${styles.serif}`}>0{i + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
          <div className={styles.nonprofit}>
            <h3>{c.unitedH}</h3>
            <p>{c.unitedBody}</p>
            <div className={styles.points}>{c.unitedPoints.map((p) => <span key={p}>{p}</span>)}</div>
            <p>{c.unitedWindow}</p>
            <p style={{ marginTop: 14 }}><a className={styles.textLink} href={unitedPaths[locale]}>{c.unitedLink} →</a></p>
          </div>
          <h3 className={`${styles.subH} ${styles.serif}`} id="teams">{c.teamsH}</h3>
          <p className={styles.lead}>{c.teamsLead}</p>
          <h4 className={styles.groupH}>{c.teamsConfirmedH}</h4>
          <ul className={styles.teamList}>
            {c.teamsConfirmed.map((t) => (
              <li key={t.name}><span className={styles.teamName}>{t.name}</span><span className={styles.teamNote}>{t.note}</span></li>
            ))}
          </ul>
          <h4 className={styles.groupH}>{c.teamsAdjustingH}</h4>
          <ul className={styles.teamList}>
            {c.teamsAdjusting.map((t) => (
              <li key={t.name}><span className={styles.teamName}>{t.name}</span><span className={styles.teamNote}>{t.note}</span></li>
            ))}
          </ul>
          <p className={styles.small}>{c.teamsNote}</p>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandDark}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>04 / USE OF FUNDS</p>
          <div className={styles.fundsHead}>
            <h2 className={styles.serif} style={{ margin: 0 }}>{c.fundsH}</h2>
            <span className={`${styles.fundsTotal} ${styles.serif}`}>¥466,200</span>
          </div>
          <p className={styles.lead} style={{ marginTop: 14 }}>{c.fundsLead}</p>
          <div className={styles.legend}><span>{c.legendBasis}</span><span>{c.legendEstimate}</span></div>
          <div className={styles.fundsTable}>
            {c.funds.map((row) => (
              <div className={styles.fundRow} key={row.item}>
                <span className={styles.item}>{row.item}</span>
                <span className={styles.note}>{row.note}</span>
                <span className={styles.basis}>{row.basis}</span>
                <span className={`${styles.amount} ${styles.serif}`}>{row.amount}</span>
              </div>
            ))}
            <div className={styles.fundTotalRow}>
              <span className={styles.label}>{c.fundsTotalLabel}</span>
              <span className={`${styles.amount} ${styles.serif}`}>¥466,200</span>
            </div>
          </div>
          <p className={styles.small}>{c.fundsRange}</p>
          <div className={styles.whyGrid}>
            <article className={styles.whyCard}><h3>{c.whyH1}</h3><p>{c.why1}</p></article>
            <article className={styles.whyCard}><h3>{c.whyH2}</h3><p>{c.why2}</p></article>
          </div>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.inner}>
          <p className={styles.kicker}>05 / PLANS</p>
          <h2 className={styles.serif}>{c.tiersH}</h2>
          <p className={styles.lead}>{c.tiersLead}</p>
          <article className={styles.tierFeatured}>
            <div>
              <span className={styles.tag}>{c.featured.tag}</span>
              <h3 className={`${styles.name} ${styles.serif}`}>{c.featured.name}</h3>
              <p className={`${styles.price} ${styles.serif}`}>{c.featured.price}</p>
            </div>
            <ul className={styles.benefits}>{c.featured.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </article>
          <div className={styles.tierGrid}>
            {c.tiers.map((tier) => (
              <article className={styles.tierCard} key={tier.name}>
                <span className={styles.tag}>{tier.tag}</span>
                <h3 className={styles.name}>{tier.name}</h3>
                <p className={`${styles.price} ${styles.serif}`}>{tier.price}</p>
                <ul className={styles.benefits}>{tier.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className={styles.smallGrid}>
            {c.smallTiers.map((tier) => (
              <article className={styles.smallCard} key={tier.name}>
                <h3>{tier.name}</h3>
                <p className={styles.price}>{tier.price}</p>
                <p>{tier.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandWhite}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>06 / BENEFITS</p>
          <h2 className={styles.serif}>{c.benefitsH}</h2>
          <p className={styles.lead}>{c.benefitsLead}</p>
          <div className={styles.benefitGrid}>
            {c.benefits.map((b, i) => (
              <article className={styles.benefit} key={b.title}>
                <span className={`${styles.no} ${styles.serif}`}>0{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandDark}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>07 / HOW TO APPLY</p>
          <h2 className={styles.serif}>{c.stepsH}</h2>
          <div className={styles.steps}>
            {c.steps.map((s, i) => (
              <article className={styles.step} key={s.title}>
                <span className={`${styles.no} ${styles.serif}`}>0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div className={styles.deadline}>
            <span className={`${styles.date} ${styles.serif}`}>{c.deadlineDate}</span>
            <p>{c.deadlineBody}</p>
          </div>
          <div className={styles.actions}>
            {open
              ? <a className={styles.ctaPrimary} href={sponsorForm} target="_blank" rel="noopener noreferrer">{c.ctaApply}</a>
              : <a className={styles.ctaPrimary} href={contactMail}>{c.mailLabel}</a>}
            <a className={styles.ctaGhost} href={vendorForm} target="_blank" rel="noopener noreferrer">{{ ja: "出店・販売を相談する（無料）", en: "Discuss a vendor stall (free)", "zh-tw": "洽詢攤位・販售（免費）", "zh-cn": "咨询摊位・销售（免费）", ko: "출점・판매 상담하기(무료)", mn: "Лангуу・худалдааны зөвлөгөө(үнэгүй)" }[locale]}</a>
          </div>
          <div className={styles.notes}>
            <ul>{c.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </div>
      </section>
    </div>
  );
}
