import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND } from "./ikusei-media";
import { competitionBySlug, TIER_LABEL_JA } from "./ikusei-competitions";

/*
 * Levels desk — 育つ現場「年代別レベル」 (Japanese edition).
 * Governing doc: ~/workspace/proactivity/rba-media-domestic-2027-01-01/LEVEL_MAP.md
 * Numbers' sources of truth: the pack's desks — prefecture survey (U12),
 * DATA_POSITION_01 (registration), WORLD_BENCHMARKS.md (FIBA results /
 * rankings, NCAA, NBA), UNIVERSITY_DESK.md (university layer).
 * Every figure below is copied from those sources with its flag
 * （単一出典／二次集計） intact. Nothing is added at this layer.
 * Staging only — not yet promoted to production.
 */

export type LevelBlock = readonly ["h" | "p", string];

export interface LevelNumber {
  label: string;
  value: string;
  note: string;
}

export interface LevelReading {
  href: string;
  cat: string;
  title: string;
  summary: string;
}

export interface Level {
  slug: string;
  key: string;
  cat: string;
  title: string;
  oneLine: string;
  positionLine: string;
  lead: readonly string[];
  structure: readonly LevelBlock[];
  numbers: readonly LevelNumber[];
  numbersNote?: string;
  benchmarkIntro: readonly string[];
  benchmarkRows: readonly LevelNumber[];
  benchmarkNote?: string;
  competitionSlugs: readonly string[];
  reading: readonly LevelReading[];
  sources: readonly string[];
}

export const LEVELS: readonly Level[] = [
  {
    slug: "u12",
    key: "u12",
    cat: "U12／ミニ",
    title: "U12（ミニ）——入口は一番広い。でも、数字はほとんど公表されていない",
    oneLine: "入口は一番広い。でも、数字はほとんど公表されていない。",
    positionLine: "登録の土台は58万人。その最下層の実数は、47県中42県で公表されていない。",
    lead: [
      "日本の育成は、ここから始まります。学校区単位のミニバスケットボールチームが入口で、JBA登録選手約58万人の土台の最下層です。",
      "ところが、この年代の数字は驚くほど表に出ていません。育つ現場が47都道府県の協会サイトを全数調査したところ、登録チーム数・選手数を公表していたのは5県だけでした。入口の広さが日本の強みだと言われます。その広さを、実は測れていないのです。",
    ],
    structure: [
      ["h", "路は1本。ただし運営の形は県ごとに違う"],
      ["p", "U12の路は、事実上1本です。地域のミニバスチームに入り、地区大会、県大会を経て、全国ミニバスケットボール大会（第58回は2027年3月）へつながります。学校の部活動ではないため、運営はスポーツ少年団や地域の指導者・保護者に支えられています。"],
      ["p", "県大会の規模は男女各24〜32チームが標準です。近年は県大会とは別に、年間を通じたU12リーグを公式に持つ県が約30県まで広がりました。設計は県ごとに違います。宮城は県内8地区リーグ、東京はA〜Dの実力別4レベル制、三重は実力別3層リーグ、兵庫は前後期リーグにU10リーグと育成センター（DC）を連動させています。「ミニバス」と一括りにされる年代の中身は、県によって別物です。"],
      ["h", "地域移行の波は、まだここに届いていない"],
      ["p", "中学校の部活動の地域移行が進む一方で、U12については、地域移行・クラブ移行への公式な言及が47県すべてで確認できませんでした（2027年1月1日調査）。確認できた「移行」は、旧ミニバス連盟から県協会U12部会への組織の一元化（沖縄、兵庫）だけです。小学生の受け皿をどう設計するかは、協会の公開情報の上では、まだ言語化されていない空白です。"],
      ["h", "上の年代への接続"],
      ["p", "U12の出口は、中学校の部活動と地域クラブのどちらへ進むか、というU15の入口の選択に直結します。県によってはU10／U8の裾野施策（未登録でも参加できる大会）を持つ県もあります。入口の設計が、そのまま次の年代の土台の厚さを決めます。"],
    ],
    numbers: [
      { label: "JBA登録選手総数", value: "約58万人（2024年度）", note: "JBA公式資料（2025年3月1日時点）。U12はこの土台の最下層" },
      { label: "登録チーム数・選手数を公表している県", value: "47県中 5県のみ", note: "育つ現場の47都道府県調査（2027年1月1日）。残り42県は協会サイトで公表なし" },
      { label: "神奈川県（公表値で最大）", value: "541チーム／11,501人", note: "2024年度、U12部会全体会資料。前年度（537チーム／11,146人）も併記" },
      { label: "静岡県", value: "213チーム／4,390人", note: "2025年度、U12部会総会資料。毎年公表する全国随一の透明度" },
      { label: "新潟県", value: "166チーム（選手数は公表なし）", note: "2025年度・4月上旬加盟数。前年度256チームから大幅減（時点値の留保つき）" },
      { label: "島根県／愛知県", value: "89チーム／112チーム・2,381人", note: "島根は大会要項の地区別登録数の合計。愛知は協会公表値の二次転載経由" },
      { label: "U12リーグを公式に公表している県", value: "約30県", note: "同調査。リーグ参加を県大会の条件にする県（岐阜）もある" },
      { label: "地域移行・クラブ移行への公式言及", value: "0／47県", note: "同調査。U12の受け皿問題は、まだ言語化されていない" },
      { label: "全国ミニ県予選の配信告知（バスケットボールLIVE）", value: "0／47県", note: "同調査。本大会は全144試合が配信された（第57回）。県予選の映像化は地元TV・協会独自配信が先行" },
    ],
    benchmarkIntro: [
      "U12には、FIBAの国際大会も世界ランキングも存在しません。FIBAの年代別大会はU16から始まります。つまりこの年代の日本の「相対位置」は、勝敗では測れません。",
      "測れるのは、入口の広さと、組織のされ方です。ドイツは連盟（DBB）の会員統計を年齢区分で公表していて、18歳以下が全体の約59%を占めることが分かります。日本は、登録総数は公表されても、年代別の内訳は公の形では手に入りません。「測り方の差」そのものが、この年代の現在地です。",
    ],
    benchmarkRows: [
      { label: "国際大会・ランキング", value: "存在しない", note: "FIBAの年代別大会はU16が最下位カテゴリー。U12単独の国際指標は構造的にない" },
      { label: "登録・会員総数", value: "日本 約58万人（年代別内訳は公表なし）", note: "ドイツ DBB会員 288,444人、うち18歳以下 169,590人（DOSB『Bestandserhebung 2025』。年代合算は編集部合算）" },
      { label: "入口の組織", value: "学校区単位のミニバスチーム（少年団・地域クラブ）", note: "ドイツは地域クラブ（フェライン）が入口。台湾は小学校の体育班・学校リーグが入口（世界デスク台湾編）" },
      { label: "ミニの規則", value: "JBAのミニバス規則（2015年の改革で現行形）", note: "ドイツもDBBがミニ規則を連盟規則として持つ。年代の区切りと規則の設計は各国連盟の公表事項" },
    ],
    benchmarkNote: "この年代の物差しは「結果」ではなく「設計」です。だから育つ現場は、47都道府県の設計の違いを先に地図にしました。",
    competitionSlugs: ["national-mini"],
    reading: [
      {
        href: "/ja/media/competitions/national-mini",
        cat: "大会インデックス",
        title: "第58回マクドナルド全国ミニバスケットボール大会",
        summary: "U12の頂点。県予選の配信がない空白も含めて、大会の位置を記録しています。",
      },
      {
        href: "/ja/media/guide-transition",
        cat: "保護者への解説 ③",
        title: "地域移行——2026年から、部活はどう変わるのか",
        summary: "U12の先にある中学校の変化を、決まっていることと未定のことに分けて書きました。",
      },
      {
        href: "/ja/media/position-01",
        cat: "データ記事",
        title: "現在地①——日本の育成を、世界の物差しで測る",
        summary: "58万人の土台と、その内訳が測れていない現実を書いた連載の第1回です。",
      },
    ],
    sources: [
      "JBA登録選手数 約580,000人（2024年度）：日本バスケットボール協会 公式資料（2025年3月1日時点）",
      "47都道府県の登録公表・リーグ・配信の状況：育つ現場「47都道府県協会 ミニバス（U12）公開データ調査」（2027年1月1日、各県協会公式サイト。出典URLは調査CSVに事実ごとに記録）",
      "ドイツDBB会員数・年齢区分：DOSB『Bestandserhebung 2025』（世界デスク・ドイツ編の出典表を再掲。18歳以下は年齢区分表からの編集部合算）",
      "FIBAの年代別大会カテゴリー（U16が最下位）：FIBA公式の大会体系（WORLD_BENCHMARKS.md §1の注記）",
    ],
  },
  {
    slug: "u15",
    key: "u15",
    cat: "U15／中学・クラブ",
    title: "U15（中学・クラブ）——3つの路が、初めて並走する",
    oneLine: "3つの路が、初めて並走する。",
    positionLine: "アジアでは、男子が4〜5位、女子が表彰台の常連。同じ年代で、男女の現在地が違う。",
    lead: [
      "U15は、日本の育成の構造がいちばん露わになる年代です。中学校の部活動、地域クラブ、Bリーグのユース。3つの路が初めて並走し、子どもは（実際には家庭が）その入口を選ぶことになります。",
      "頂点の大会も3つあり、性質がそれぞれ違います。そして地域移行の真っただ中にあるのも、この年代です。",
    ],
    structure: [
      ["h", "3つの路と、3つの頂点"],
      ["p", "部活動は学校の中にあり、地域クラブは学校の外にあり、B.LEAGUEユースはプロクラブの下にあります。BユースのU15チームは51チーム（B.LEAGUE発表、2025年9月）。専門のコーチがつく環境は、全国にこれだけしかありません。"],
      ["p", "大会の頂点は、京王 Jr.ウインターカップ（全国U15選手権。部活・クラブ・Bユースが同じ土俵に立つ）、全中（全国中学校大会。学校の大会）、B.LEAGUE U15 CHAMPIONSHIP（Bユースのみ）の3つです。「U15日本一」が3つの意味を持つこと自体が、この年代の構造を表しています。"],
      ["h", "地域移行の最前線"],
      ["p", "部活動の地域移行は、この年代の路の本数を変えようとしています。受け皿となる地域クラブの設計は自治体ごとに割れていて、移行の速度も質も、住む場所で違います。U12で言語化されていなかった受け皿問題は、U15では現実の設計問題になっています。"],
      ["h", "上の年代への接続"],
      ["p", "U15の出口は、高校の部活、高校と提携するクラブ、BユースU18への昇格です。どの路から来たかで、次の入口の見え方が変わります。インタビュー第1回で公立中学校の部活顧問に聞くのも、この年代の判断と制約を知るためです。"],
    ],
    numbers: [
      { label: "B.LEAGUE U15ユースチーム", value: "51チーム", note: "B.LEAGUE発表（2025年9月）" },
      { label: "FIBA U16アジアカップ2025（男子）", value: "4位", note: "FIBA公式最終順位。優勝はオーストラリア（4連覇）。3位決定戦でニュージーランドに92–93" },
      { label: "FIBA U16アジアカップ2023（男子）", value: "5位", note: "FIBA公式最終順位。U17ワールドカップ出場権（上位4）を逃した" },
      { label: "FIBA U16女子アジアカップ2025", value: "3位＋大会MVP（竹内みや）", note: "FIBA公式最終順位。優勝はオーストラリア（4連覇）" },
      { label: "FIBA U16女子アジアカップ2023", value: "2位", note: "大会サマリー表経由（二次資料）" },
      { label: "FIBA U17女子ワールドカップ", value: "2024年 6位／2022年 8位", note: "FIBA公式レビュー。優勝はいずれも米国" },
      { label: "FIBA U17ワールドカップ（男子）", value: "2014年・2022年とも14位／2024年は不出場", note: "FIBA公式の大会プレビューおよび最終順位" },
      { label: "U15登録の年代別内訳（全国）", value: "公表なし", note: "JBA登録統計に、年代と所属形態を掛け合わせた公表内訳はない（現在地①で明記した空白）" },
    ],
    benchmarkIntro: [
      "この年代の到達点は、FIBA U16アジアカップとU17ワールドカップで測れます。並べると、男女で現在地がはっきり違います。男子はアジア4〜5位で、オーストラリアの4連覇という壁の外側にいます。女子はアジア2〜3位の表彰台常連で、大会MVPも出しています。",
      "構造の物差しでは、ドイツのJBBL（U16の連盟リーグ、56チーム）が「学校の外に立つ頂点リーグ」、台湾のJHBL（国中リーグ）が「学校の中に立つ頂点リーグ」です。日本は3路併走で、どちらの型とも違います。",
    ],
    benchmarkRows: [
      { label: "U16アジアカップ（男子）", value: "日本 4位（2025）／5位（2023）", note: "優勝は両大会ともオーストラリア。U17W杯出場権は上位4か国" },
      { label: "U16女子アジアカップ", value: "日本 3位（2025）／2位（2023）", note: "優勝は両大会ともオーストラリア。2025年は日本人選手が大会MVP" },
      { label: "U17女子ワールドカップ", value: "日本 6位（2024）", note: "優勝は米国。2位カナダ、3位スペイン" },
      { label: "頂点リーグの置き場所", value: "日本は部活・クラブ・Bユースの3路併走", note: "ドイツJBBLはクラブ側の連盟リーグ（56チーム）。台湾JHBLは学校リーグ" },
    ],
    competitionSlugs: ["jr-winter-cup", "zenchu", "bl-u15-championship"],
    reading: [
      {
        href: "/ja/media/competitions/jr-winter-cup",
        cat: "大会インデックス／旗艦",
        title: "京王 Jr.ウインターカップ2026-27——3つの路が、同じコートに立つ週",
        summary: "部活・地域クラブ・Bユースが同じ土俵に立つ、U15日本一決定戦の予告編です。",
      },
      {
        href: "/ja/media/guide-transition",
        cat: "保護者への解説 ③",
        title: "地域移行——2026年から、部活はどう変わるのか",
        summary: "この年代の路の組み替えを、時系列で整理しました。",
      },
      {
        href: "/ja/media/interviews",
        cat: "指導者インタビュー",
        title: "指導者インタビュー——立場の違う4人に聞く",
        summary: "第1回は公立中学校の部活顧問。U15の現場の判断と制約を聞きます。",
      },
    ],
    sources: [
      "B.LEAGUEユースチーム数（U15 51）：B.LEAGUE発表（2025年9月）",
      "FIBA U16アジアカップ2025・2023（男子）最終順位：FIBA公式ニュース（2025年9月7日／2023年9月24日）",
      "FIBA U16女子アジアカップ2025最終順位：FIBA公式ニュース（2025年9月28日）。2023年は大会サマリー表経由（二次資料）",
      "FIBA U17女子ワールドカップ2024・2022順位：FIBA公式レビュー。U17ワールドカップ（男子）の日本の順位：FIBA公式の2026年大会プレビューおよび2024年最終順位",
      "ドイツJBBLのチーム数：世界デスク・ドイツ編（DBB規程等の一次資料）",
      "国際指標の正本：WORLD_BENCHMARKS.md §1（育つ現場データ層、2027年1月1日）",
    ],
  },
  {
    slug: "u18",
    key: "u18",
    cat: "U18／高校・Bユース",
    title: "U18（高校・Bユース）——13万人の学校と、655人の高速路",
    oneLine: "13万人の学校と、655人の高速路。落差が一番大きい年代。",
    positionLine: "ユース世界ランキングは、男子29位と女子6位。同じ国の中で、これだけ開いている。",
    lead: [
      "U18登録選手135,458人のうち、学校のチームに所属しているのは99.5%。Bリーグのユースやクラブ側にいる選手は655人です。日本の育成の「広い土台と細い高速路」という二重構造は、この年代で最大の落差になります。",
      "そして世界の物差しを当てると、もう一つの落差が見えます。FIBAユース世界ランキングで、男子は29位、女子は6位。同じ国の同じ年代で、これだけ開いているのです。",
    ],
    structure: [
      ["h", "学校の頂点と、選抜の頂点と、クラブの頂点"],
      ["p", "学校の頂点はウインターカップ（全国高校選手権）とインターハイです。都道府県代表決定戦から全国まで、学校の路の太さがそのまま大会の規模になります。選抜の頂点はU18日清食品リーグ（トップリーグとブロックリーグ）で、強豪校とクラブが混ざります。Bユースの頂点はB.LEAGUE U18各大会で、BユースU18は40チーム（B.LEAGUE発表、2025年9月）しかありません。"],
      ["p", "2027年3月には、NBA Rising Stars Invitationalの日本予選が新設されます。海外の大会の物差しが、国内の予選という形で持ち込まれる最初の大会です。"],
      ["h", "上の年代への接続"],
      ["p", "U18の出口は、大学（スポーツ推薦・特待が太い）、B.LEAGUE（特別指定選手・ドラフト）、そして海外の大学です。八村塁の路（明成高校→ゴンザガ大学→NBA）は、学校の路から世界の出口までつながった実例として、この年代の地図に引かれています。ただし、それは細い高速路の先の話です。13万人の中で、大学の先へ進む設計を持てる選手は限られます。"],
    ],
    numbers: [
      { label: "U18登録選手", value: "135,458人", note: "台湾SPARTANSバスケットボールアカデミーの集計（二次集計）" },
      { label: "学校所属の割合／クラブ・Bユース側", value: "99.5%／655人", note: "同上（二次集計）" },
      { label: "B.LEAGUE U18ユースチーム", value: "40チーム", note: "B.LEAGUE発表（2025年9月）" },
      { label: "FIBAユース世界ランキング（男子）", value: "29位（439.5点）", note: "FIBA公式ランキングページ（2027年1月1日確認）。1位は米国。上位はスペイン、フランス、オーストラリア、トルコ" },
      { label: "FIBAユース世界ランキング（女子）", value: "6位（658.2点）", note: "FIBA公式ランキングページ（2027年1月1日確認）。1位は米国" },
      { label: "FIBA U18アジアカップ（男子）", value: "2026年 5位／2024年 7位", note: "FIBA公式最終順位。優勝は両大会ともオーストラリア。2026年はU19W杯出場権（上位4）を1枠差で逃した" },
      { label: "FIBA U18女子アジアカップ", value: "2026年 2位／2024年 3位", note: "FIBA公式最終順位。2026年決勝は82–83の1点差。優勝はオーストラリア" },
      { label: "FIBA U19ワールドカップ", value: "男子 2023年 8位（日本の最高位）／2025年 不出場。女子 2025年 6位", note: "FIBA公式最終順位" },
      { label: "米国の高校バスケ参加者", value: "903,952人（2023-24）", note: "NFHS公式調査。学校競技の参加者数であり、JBAの登録数とは定義が違う。単純な大小比較には使わない" },
    ],
    benchmarkIntro: [
      "この年代の物差しは、FIBAユース世界ランキングが最も端的に出ます。男子29位、女子6位。女子は世界のトップ層にいます。男子は、アジアの中でもU19ワールドカップ出場権（アジア上位4）の境界線のすぐ下にいて、2022年アジア2位→2024年7位→2026年5位と、その線の周りを行き来しています。",
      "構造の側では、米国は高校（州協会の登録が公表される）とAAUの民間市場が並走し、出口は大学に一本化されています。ドイツはNBBL（U19、40チーム）・WNBL（24チーム）がクラブ側の頂点リーグです。日本の「学校99.5%」という形は、主要国の中でも際立っています。",
    ],
    benchmarkRows: [
      { label: "ユース世界ランキング", value: "男子 29位／女子 6位", note: "FIBA公式（2027年1月1日確認）。男女とも1位は米国" },
      { label: "U19ワールドカップ（男子）", value: "2023年 8位（最高位）／2025年 不出場", note: "出場権はU18アジアカップ上位4。日本はその境界線のすぐ下にいる" },
      { label: "U18女子アジアカップ", value: "2026年 2位（決勝1点差）", note: "優勝オーストラリア（3連覇）。女子はアジアの頂点に手が届く位置" },
      { label: "高校年代の参加規模", value: "日本 U18登録 135,458人（二次集計）", note: "米国 高校参加者 903,952人（NFHS、定義が異なるため参考値）" },
      { label: "頂点リーグの置き場所", value: "日本は学校（ウインターカップ等）が主軸", note: "ドイツNBBL/WNBLはクラブ側。台湾HBLは学校リーグがアリーナを埋める" },
    ],
    competitionSlugs: ["winter-cup", "winter-cup-qualifiers", "inter-high", "nissin-top-league", "nissin-block-league", "nba-rising-stars-qualifiers", "bl-u18-series"],
    reading: [
      {
        href: "/ja/media/nba-question",
        cat: "特集",
        title: "日本からNBA選手は生まれるのか——土壌と現在地のあいだ",
        summary: "この年代の先にある出口の問いを、土壌と到達点の数字で書きました。",
      },
      {
        href: "/ja/media/competitions/winter-cup",
        cat: "大会インデックス／旗艦",
        title: "SoftBank ウインターカップ2026",
        summary: "学校の路の頂点。都道府県代表決定戦からの接続も含めて記録しています。",
      },
      {
        href: "/ja/media/competitions/nba-rising-stars-qualifiers",
        cat: "大会インデックス／旗艦",
        title: "NBA Rising Stars Invitational JAPAN QUALIFIERS",
        summary: "世界の物差しが国内に持ち込まれる、2027年3月の新設大会です。",
      },
    ],
    sources: [
      "U18登録内訳（135,458人／学校99.5%／クラブ側655人）：台湾SPARTANSバスケットボールアカデミーの集計（二次集計）。RBA『日本青少年篮球发展白皮书 2027』注1経由",
      "B.LEAGUEユースチーム数（U18 40）：B.LEAGUE発表（2025年9月）",
      "FIBAユース世界ランキング（男子・女子）：FIBA公式ランキングページ（2027年1月1日確認。ページ上に更新日の表示なし）",
      "FIBA U18アジアカップ2026・2024（男女）最終順位、U19ワールドカップ2023・2025（男女）最終順位：FIBA公式ニュース",
      "米国高校バスケ参加者：NFHS『High School Athletics Participation Survey 2023-24』",
      "国際指標の正本：WORLD_BENCHMARKS.md §2（育つ現場データ層、2027年1月1日）",
    ],
  },
  {
    slug: "university",
    key: "university",
    cat: "大学",
    title: "大学——通過点になったのか、終点なのか。一番「見えない」年代",
    oneLine: "制度は通過点に動き始めた。でも、その量は測れない。",
    positionLine: "登録は全体の約2%、12,315人。インカレ女子の序盤戦には、配信すら存在しない。",
    lead: [
      "高校を卒業した選手は、どこへ行くのか。日本の大学バスケは長く「目的地」でした。4年間プレーして、卒業して、教員になるか一般企業に就職するか。プロは例外的な進路でした。",
      "その前提が、制度の側から動き始めています。特別指定選手とB.LEAGUEドラフト。在学のままプロとつながる仕組みが入りました。ただ、この年代には、他のどの年代よりも「公表されていない数字」が多いのです。",
    ],
    structure: [
      ["h", "651チームの日常と、80チームの頂点"],
      ["p", "統括は全日本大学バスケットボール連盟（JUBF）。登録チームは男子361、女子290（2025年、JUBF発表）。全国9地区の学生連盟がリーグ戦を運営し、関東のリーグ戦は2025年で第101回、関西は第100回を数えます。頂点のインカレ（全日本大学選手権）に出るのは男女各40校。登録チームのおよそ1割強だけが立つ舞台です。日常は地区リーグにあります。"],
      ["h", "入口は、特待と推薦"],
      ["p", "高校から大学への入口は、スポーツ推薦・特待生制度が太い路です。ただし制度は大学ごとに設計がまったく違い、人数も金額も、全国を束ねた統計は存在しません。強豪高校（インターハイ、ウインターカップの上位校）から強豪大学へ、という人の流れは、指導者同士のネットワークに支えられています。その実態を裏づける公表データはありません。"],
      ["h", "出口の制度が変わった"],
      ["p", "特別指定選手は、在学のまま所属校に登録を残してB.LEAGUEの公式戦に出られる制度で、利用者は2016-17シーズンの32人から2019-20シーズンの52人へ増えました（FIBA公表資料）。ただし、それより新しいシーズン総数は公表されていません。B.LEAGUEは個別の加入発表は出しますが、束ねた数字は出していないのです。"],
      ["p", "2026年にはB.LEAGUEドラフトが始まりました（第1回は2026年1月29日、第2回は2027年1月28日）。大学生は在学のまま志望届を出して指名対象になり、指名されれば交渉権はクラブに帰属します。女子にはドラフトはなく、Wリーグのアーリーエントリー（卒業見込み＋内定を前提に卒業前から登録できる制度、2016-17導入）が接続の仕組みです。"],
      ["h", "「見られる量」の非対称"],
      ["p", "インカレは2024年大会までバスケットボールLIVEで扱われていましたが、離れました。2025年大会は、男子がJ SPORTSオンデマンドで全48試合（独占・有料）、女子はUNIVAS公式YouTubeのメンバーシップ限定で16試合。2026年大会では女子は準決勝・3位決定戦・決勝の4試合のみで、グループステージと準々決勝に配信がありませんでした。高校のウインターカップが男女全118試合を配信することと比べると、大学の頂点では「見たくても見られない」試合があります。地区リーグも、関東（J SPORTSで全試合）と関西（連盟YouTubeで全試合無料）で設計が分かれ、全国を束ねる形はまだありません。"],
    ],
    numbers: [
      { label: "JBA登録「大学」区分", value: "12,315人（男子8,055／女子4,260）", note: "2024年度・JBA公式資料。登録全体（約58万人）の約2%" },
      { label: "JUBF登録チーム", value: "男子361／女子290", note: "2025年、JUBF／楽天グループ共同発表" },
      { label: "インカレ出場", value: "男女各40校", note: "JBA／JUBF発表（2025年大会）。グループステージ＋決勝トーナメント" },
      { label: "特別指定選手の利用者", value: "32人（2016-17）→52人（2019-20）", note: "FIBA公表資料。それより新しいシーズン総数は公表されていない" },
      { label: "B.LEAGUEドラフト", value: "第1回 2026年1月29日／第2回 2027年1月28日", note: "B.LEAGUE公式規程。大学生は在学のまま志望届を出せる" },
      { label: "インカレの配信（2025年）", value: "男子 全48試合（J SPORTSオンデマンド）／女子 16試合（UNIVASメンバーシップ）", note: "2024年大会までバスケットボールLIVE。2026年大会の女子は4試合のみ（連盟の配信案内に基づく報道）" },
      { label: "NCAAディビジョンIの日本人選手", value: "男子6人・女子4人（計10人）", note: "2026-27シーズン開幕時点、Denjuの集計（単一出典）。八村塁、渡邊雄太、富永啓生（ジュニアカレッジ経由）らが個別に確認できる事例" },
      { label: "特待生の人数・金額（全国）", value: "統計なし", note: "大学ごとの制度。全国を束ねた公表は存在しない" },
      { label: "大学別の卒業後進路の割合", value: "公表なし", note: "プロ／教員／一般就職を束ねた統合統計はない" },
    ],
    benchmarkIntro: [
      "大学バスケの世界の中心は、アメリカのNCAAです。ディビジョンIだけで男子356チーム・5,769人、女子354チーム・5,153人（2024-25、NCAA参加統計）。高校バスケ選手からディビジョンIに届くのは約1.1%という目安を、NCAA自身が公表しています。奨学金で集め、毎年ドラフトで入れ替わる。NCAAの大学は、徹底して「通過点」として設計されています。",
      "日本の大学は逆の設計で育ってきました。学位と卒業後の進路が前提にあり、プロ入りは例外でした。その日本に、特別指定とドラフトという「通過点」の制度が入り始めています。ただし、奨学金の全国的な仕組みも、大学スポーツの放送権市場も、日本にはまだありません。制度の輸入と、土台の不在。その両方が、この年代の現在地です。",
    ],
    benchmarkRows: [
      { label: "大学の競技者数", value: "日本 JBA「大学」区分 12,315人", note: "NCAA競技者 35,926人（2023-24、D1〜D3）。登録制度の定義が違うため、参考比較として併記" },
      { label: "トップ層（D1）の規模", value: "日本の相当区分の公表なし", note: "NCAA D1 男子356チーム・5,769人／女子354チーム・5,153人（2024-25、NCAA参加統計）" },
      { label: "高校からの到達率", value: "同一コホートの追跡値は公表なし", note: "米国は高校→D1 約1.1%（NCAA公表の目安）。日本はU18登録13.5万人と大学登録1.2万人の単純比較では1割未満だが、追跡値ではない" },
      { label: "在学中のプロ接続", value: "特別指定選手 32人→52人（2019-20が公表上の最新）", note: "NCAAに相当する「在学中プロ出場」の制度は存在しない（制度自体が別物）" },
      { label: "ドラフトのパイプライン", value: "B.LEAGUEドラフトは2026年開始", note: "2025年NBAドラフト59指名のうち国際リーグ経由は13人（CBS Sportsの集計＝二次集計）。大半は米国の大学経由" },
    ],
    benchmarkNote: "大学は通過点になったのか。制度の上では「なり始めている」。数字の上では「まだ確かめようがない」。その両方を書くことが、この年代の現在地です（現在地②『大学バスケは「通過点」になったのか』で詳しく書きました）。",
    competitionSlugs: ["incolle-archive", "bl-draft"],
    reading: [
      {
        href: "/ja/media/levels/u18",
        cat: "年代別レベル",
        title: "U18（高校・Bユース）——13万人の学校と、655人の高速路",
        summary: "大学の入口の手前にある年代。特待と推薦の主舞台は、ここの全国大会です。",
      },
      {
        href: "/ja/media/competitions/incolle-archive",
        cat: "大会インデックス／移管の記録",
        title: "インカレ（全日本大学バスケットボール選手権大会）",
        summary: "バスケットボールLIVEから移管された大会として、その経緯を記録しています。",
      },
      {
        href: "/ja/media/levels/exit",
        cat: "年代別レベル",
        title: "出口——58万人の先に、何人いるのか",
        summary: "大学の先にある段。ドラフトと特別指定が接続する先の数字です。",
      },
    ],
    sources: [
      "JBA登録選手数（「大学」区分12,315人＝男子8,055／女子4,260、2024年度）：日本バスケットボール協会 公式資料（2025年3月1日時点）",
      "JUBF登録チーム数（男子361／女子290、2025年）：楽天グループと全日本大学バスケットボール連盟の共同発表資料",
      "第77回インカレ大会概要（男女各40校）：JBA／JUBF発表（2025年）",
      "特別指定選手数の推移（32人→52人）：FIBA公表資料。それより新しい総数が公表されていないことは大学デスク調査（2027年1月1日）で確認",
      "B.LEAGUEドラフト規程（特定新人選手・志望届・抽選方式）：B.LEAGUE公式「特定新人選手選択会議（ドラフト）規程」／公式ドラフト案内",
      "インカレ配信の移管（2025年・2026年）：J SPORTS公式サイトの大学バスケ案内、大会配信案内、および連盟案内に基づく報道（2026年女子分）",
      "NCAA参加統計（2024-25：D1男子356チーム・5,769人、女子354チーム・5,153人、高校→D1約1.1%）および競技者総数35,926人（2023-24）：NCAA公式公表・集計",
      "NCAAディビジョンIの日本人選手数（男子6人・女子4人）：Denjuの集計（単一出典）",
      "大学デスク調査の正本：UNIVERSITY_DESK.md／記事稿：UNIVERSITY_01.md『現在地②——大学バスケは「通過点」になったのか』（育つ現場メディアパック、2027年1月1日）",
    ],
  },
  {
    slug: "exit",
    key: "exit",
    cat: "出口／プロ・代表・海外",
    title: "出口——58万人の先に、何人いるのか",
    oneLine: "代表は世界の上位にいる。でも、個人の到達はまだ1人単位で数える。",
    positionLine: "FIBAランキングは男子22位・女子9位。一方、NBAの開幕ロスターにいる日本人は1人。",
    lead: [
      "梯子の最後の段です。B.LEAGUE、Wリーグ、代表（AKATSUKI JAPAN）、そして海外。58万人の土台の先に、出口はいくつあり、どれだけ太いのか。",
      "世界の物差しを当てると、出口には2つの顔があります。代表チームの到達点は高い。FIBAシニア世界ランキングで男子22位（アジア・オセアニア域内2位）、女子9位。一方で、世界のトップリーグに個人で届いた人数は、まだ1人単位で数える段階です。",
    ],
    structure: [
      ["h", "プロの入口は3つ"],
      ["p", "B.LEAGUEへの入口は、ドラフト、特別指定選手（在学中の出場）、自由交渉の3つです。リーグは2026-27シーズンから PREMIER／ONE／NEXT の3層に再編されました。女子の出口はWリーグ（プレミア／フューチャー／ユナイテッドカップ）です。"],
      ["p", "天皇杯・皇后杯（全日本選手権）は、プロとアマが混ざる唯一の公式の場で、大学や高校のチームがプロと当たります。梯子の段と段が、年に一度だけ同じコートに立つ大会です。"],
      ["h", "海外という出口"],
      ["p", "NBAでプレーした日本人選手は通算4人（田臥勇太、渡邊雄太、八村塁、河村勇輝）。2025-26シーズンのNBA開幕ロスターでは、国際選手が135人・43か国と過去最多になる中で、日本人は八村塁の1人でした。最多のカナダは23人です。"],
      ["p", "なお、海外リーグでプレーする日本人選手の公式な一覧は、JBAにも各リーグにも存在しません（2027年1月1日確認）。人数を出すには個別の事例を積み上げるしかなく、現時点では数字を出しません。出口の「海外」部分は、まだ測れていない領域が残っています。"],
    ],
    numbers: [
      { label: "FIBAシニア世界ランキング（男子）", value: "22位（573.9点）", note: "FIBA公式ランキングページ（2027年1月1日確認）。アジア・オセアニア域内2位。1位は米国" },
      { label: "FIBAシニア世界ランキング（女子）", value: "9位（572.9点）", note: "FIBA公式ランキングページ（2027年1月1日確認）。域内ではオーストラリア、中国に次ぐ3位。1位は米国" },
      { label: "NBAでプレーした日本人選手（通算）", value: "4人", note: "田臥勇太（2004年、日本人初）、渡邊雄太（2018年）、八村塁（2019年ドラフト1巡目9位）、河村勇輝（2024年）。日本国籍の選手の数" },
      { label: "NBA開幕ロスターの日本人（2025-26）", value: "1人（八村塁）", note: "NBA公式発表。国際選手は135人・43か国で過去最多。最多はカナダ23人、フランス19人、オーストラリア13人" },
      { label: "2023年ワールドカップ 日本代表の平均身長", value: "192cm（出場国中最少）", note: "The Jordan Lettersの集計（単一出典）。それでいてアジア勢では最良の成績" },
      { label: "海外リーグ在籍の日本人選手数", value: "公式一覧なし", note: "JBA・各リーグとも一覧を公表していない（2027年1月1日確認）。数字は出さない" },
    ],
    benchmarkIntro: [
      "出口の相対位置は、「代表の強さ」と「個人の到達の量」で違って見えます。代表は男女とも世界の上位に入っています。男子は域内2位、女子は9位。ところが個人の到達では、NBAの国際選手135人の中で日本は1人です。同じ「世界との差」でも、測る場所で答えが変わります。",
      "身長についても、正直に書きます。年代別・国別の平均身長を公式に集計した資料は、FIBAにも存在を確認できませんでした。2023年ワールドカップの192cmは単一出典の数字であり、それ以外はロスターの個人値しかありません。レベル別の体格比較は、現時点では作れません。",
    ],
    benchmarkRows: [
      { label: "シニア世界ランキング", value: "男子 22位／女子 9位", note: "FIBA公式（2027年1月1日確認）。男女とも1位は米国" },
      { label: "NBA開幕ロスター（2025-26）", value: "日本 1人", note: "国際選手135人・43か国。カナダ23人、フランス19人、オーストラリア13人、ドイツ7人、セルビア6人" },
      { label: "NBA到達（通算）", value: "日本人選手 4人", note: "2004年の田臥勇太から2024年の河村勇輝まで。1巡目指名は八村塁のみ" },
      { label: "平均身長（2023年W杯）", value: "192cm・出場国中最少（単一出典）", note: "年代別の公式平均身長の集計は存在しない。体格のレベル別比較は作れない" },
    ],
    benchmarkNote: "出口の数字は、梯子全体の数字です。土台の58万人と、NBAの1人。この勾配をどう読むかが、現在地連載とNBA柱の主題です。",
    competitionSlugs: ["bl-premier", "bl-one", "bl-next", "bl-draft", "wl-premier", "akatsuki-men", "akatsuki-women", "tennohai-kogohai"],
    reading: [
      {
        href: "/ja/media/nba-question",
        cat: "特集",
        title: "日本からNBA選手は生まれるのか——土壌と現在地のあいだ",
        summary: "出口の最先端にある問いを、土壌と到達点の数字で書いた特集です。",
      },
      {
        href: "/ja/media/position-01",
        cat: "データ記事",
        title: "現在地①——日本の育成を、世界の物差しで測る",
        summary: "58万人から52人（特別指定）までの勾配を書いた、連載の第1回です。",
      },
      {
        href: "/ja/media/competitions",
        cat: "大会インデックス",
        title: "大会インデックス——日本の育成の公式ルート地図",
        summary: "出口の大会（B.LEAGUE、Wリーグ、代表、天皇杯・皇后杯）の位置と配信範囲です。",
      },
    ],
    sources: [
      "FIBAシニア世界ランキング（男子・女子）：FIBA公式ランキングページ（2027年1月1日確認。ページ上に更新日の表示なし）",
      "日本人NBA選手（通算4人）：朝日新聞（河村勇輝を「4人目の日本人NBA選手」と明記、2024年10月）／RealGM 国別NBA選手一覧／Basketball-Reference 日本出身選手一覧",
      "NBA開幕ロスター国際選手（2025-26、135人・43か国）：NBA公式発表（2025年10月21日）の転載で確認",
      "2023年ワールドカップ日本代表の平均身長（192cm）：The Jordan Lettersの集計（単一出典）。RBA『日本青少年篮球发展白皮书 2027』注2経由",
      "海外リーグ在籍日本人選手の公式一覧が存在しないこと：WORLD_BENCHMARKS.md §4・§7（2027年1月1日確認）",
      "国際指標の正本：WORLD_BENCHMARKS.md §4–§5（育つ現場データ層、2027年1月1日）",
    ],
  },
];

export function levelBySlug(slug: string): Level | undefined {
  return LEVELS.find((l) => l.slug === slug);
}

function Blocks({ blocks }: { blocks: readonly LevelBlock[] }) {
  return (
    <>
      {blocks.map(([kind, text], i) =>
        kind === "h" ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>,
      )}
    </>
  );
}

function NumbersTable({ rows }: { rows: readonly LevelNumber[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>指標</th>
          <th>数字</th>
          <th>出典・性質</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <td>{r.label}</td>
            <td>{r.value}</td>
            <td>{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function LevelsHome() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{MEDIA_BRAND} — LEVELS</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>年代別レベル——梯子の全体図</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>U12から、出口まで。</p>
          <p className={styles.heroLead}>
            日本の育成は、U12（ミニ）、U15（中学・クラブ）、U18（高校・Bユース）、大学、そして出口（B.LEAGUE・代表・海外）という、1本の梯子です。このページは、その全部の段に、日本の構造と数字と、世界の物差しを並べた索引です。
          </p>
          <p className={styles.heroMeta}>
            各レベルで示すのは3つだけです。日本の構造。日本の数字（出典つき）。そして世界の物差し——FIBAの国際大会の結果とランキング、各国の構造との比較です。測れない段では、「測れない」と書きます。それも現在地のうちです。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>THE LADDER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>5つの段と、それぞれの現在地</h2>
          <ul className={styles.list}>
            {LEVELS.map((l) => (
              <li key={l.slug} className={styles.item}>
                <span className={styles.itemCat}>{l.cat}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/ja/media/levels/${l.slug}`}>{l.title}</Link>
                  </h3>
                  <p className={styles.itemSummary}>{l.positionLine}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>HOW WE MEASURE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>物差しの作り方</h2>
          <p className={styles.sectionLead}>
            世界との相対位置は、2種類の物差しで測ります。到達点の物差し——FIBAの年代別国際大会の結果と世界ランキング。構造の物差し——その年代を各国がどう組織しているか（世界デスク「世界の育成事情」が供給します）。片方だけでは、位置は見えません。
          </p>
          <p className={styles.sectionLead}>
            数字は一次資料（JBA、B.LEAGUE、FIBA、各国連盟、政府統計）を正とし、単一出典・二次集計のものは、その性質を明記します。検証できない数字は入れません。公表値がない項目は「公表なし」と書きます。ランキングは変動するため、確認日を併記します。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>データ記事</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/position-01">現在地①——日本の育成を、世界の物差しで測る</Link>
                </h3>
                <p className={styles.itemSummary}>58万人の土台と655人の細さ。この索引の出発点になった連載の第1回です。</p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>大会インデックス</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/competitions">大会インデックス——日本の育成の公式ルート地図</Link>
                </h3>
                <p className={styles.itemSummary}>各レベルの頂点の大会を、進路のどこにあるかと一緒に記録するインデックスです。</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function LevelsNav({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>LEVELS</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>他の年代を読む</h2>
        <ul className={styles.list}>
          {LEVELS.filter((l) => l.slug !== current).map((l) => (
            <li key={l.slug} className={styles.item}>
              <span className={styles.itemCat}>{l.cat}</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href={`/ja/media/levels/${l.slug}`}>{l.title}</Link>
                </h3>
                <p className={styles.itemSummary}>{l.positionLine}</p>
              </div>
            </li>
          ))}
          <li className={styles.item}>
            <span className={styles.itemCat}>索引</span>
            <div>
              <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                <Link href="/ja/media/levels">年代別レベル——梯子の全体図</Link>
              </h3>
              <p className={styles.itemSummary}>U12から出口まで、5つの段の現在地を1枚に並べた索引です。</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function LevelArticle({ level: l }: { level: Level }) {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            年代別レベル / {l.cat}
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>{l.title}</h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計／単一出典）も区別しました。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          {l.lead.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>日本の構造</h2>
          <Blocks blocks={l.structure} />

          <h2>日本の数字</h2>
          <NumbersTable rows={l.numbers} />
          {l.numbersNote ? <p>{l.numbersNote}</p> : null}

          <h2>世界の物差し——相対位置</h2>
          {l.benchmarkIntro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <NumbersTable rows={l.benchmarkRows} />
          {l.benchmarkNote ? <p>{l.benchmarkNote}</p> : null}

          <h2>このレベルの大会</h2>
          <p>大会の位置と配信範囲の正本は、大会インデックスです。</p>
        </div>

        <ul className={styles.list}>
          {l.competitionSlugs.map((slug) => {
            const c = competitionBySlug(slug);
            if (!c) return null;
            return (
              <li key={slug} className={styles.item}>
                <span className={styles.itemCat}>
                  {c.category}／{TIER_LABEL_JA[c.tier]}
                </span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/ja/media/competitions/${c.slug}`}>{c.nameJa}</Link>
                  </h3>
                  <p className={styles.itemSummary}>
                    {c.periodJa}。{c.positionJa}
                  </p>
                </div>
                <span className={styles.itemState}>{c.statusJa}</span>
              </li>
            );
          })}
        </ul>

        <div className={styles.body}>
          <h2>読む順番</h2>
        </div>
        <ul className={styles.list}>
          {l.reading.map((r) => (
            <li key={r.href} className={styles.item}>
              <span className={styles.itemCat}>{r.cat}</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className={styles.itemSummary}>{r.summary}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            {l.sources.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      </div>
      <LevelsNav current={l.slug} />
    </article>
  );
}
