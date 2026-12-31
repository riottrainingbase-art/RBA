// Named activity records for /ja/regions.
// Source: internal evidence audit (2026-12-31). Only entries whose naming basis
// is confirmed in delivery records / official announcements are listed here.
// Entries flagged needs-consent or do-not-name in the audit are NOT included.
// School venues and other participant-only information are never listed.
export type NamedRecord = {
  id: string;
  prefecture: string;
  place: string;
  name: string;
  kind: string;
  period: string;
  note?: string;
};

export const namedRecords: NamedRecord[] = [
  {
    id: "sendai-rtb",
    prefecture: "宮城県",
    place: "仙台市",
    name: "RTB（Riot Training Base）／RBA本拠地",
    kind: "拠点（継続）",
    period: "2020年–",
    note: "RBAの本拠地。スクール、クリニック、キャンプを継続して実施しています。",
  },
  {
    id: "sendai-gream",
    prefecture: "宮城県",
    place: "仙台市",
    name: "GREAM SENDAI",
    kind: "育成プログラム",
    period: "2026年12月（体験会）",
    note: "RBAのU15育成プログラム。2026年12月に体験会を実施しました。",
  },
  {
    id: "kakuda-nexus",
    prefecture: "宮城県",
    place: "角田市",
    name: "広瀬NEXUSスポーツ少年団",
    kind: "クリニック実施",
    period: "2026年8月22–23日",
    note: "角田市で開かれたAnybase 2day'sで、クリニックを担当しました（チームの所在地は仙台市青葉区）。",
  },
  {
    id: "shizugawa-camp",
    prefecture: "宮城県",
    place: "南三陸町",
    name: "志津川育成キャンプ",
    kind: "キャンプ実施",
    period: "2026年11月7–8日",
    note: "南三陸町・志津川で開催した育成キャンプ。",
  },
  {
    id: "miyako-clinic",
    prefecture: "岩手県",
    place: "宮古市",
    name: "宮古 1DAY CLINIC",
    kind: "クリニック実施",
    period: "2026年10月31日",
    note: "千徳地区体育館で開催した1DAYクリニック。",
  },
  {
    id: "akita-gream",
    prefecture: "秋田県",
    place: "大仙市・仙北市・美郷町",
    name: "DSM GREAM AKITA",
    kind: "地域プログラム（継続）",
    period: "2026年–",
    note: "RBAの地域プログラム（男子U15）。大仙市・仙北市・美郷町を中心に活動しています。",
  },
  {
    id: "chiba-backbone",
    prefecture: "千葉県",
    place: "千葉県内",
    name: "BACKBONE 3x3 Chiba",
    kind: "大会参画（指導・監修）",
    period: "2026年10月25日",
    note: "HBC Wolvesが主催する3x3大会。RBAは指導・監修として参画しました。",
  },
  {
    id: "tatsuno-camp",
    prefecture: "兵庫県",
    place: "たつの市",
    name: "たつの育成キャンプ",
    kind: "キャンプ実施",
    period: "2026年11月",
    note: "たつの市で開催した育成キャンプ。",
  },
  {
    id: "kanzaki-hbc",
    prefecture: "佐賀県",
    place: "神埼市",
    name: "HBC Wolves",
    kind: "連携（継続）",
    period: "継続",
    note: "神埼市を拠点に活動する育成クラブ。RBAと継続して連携しています。",
  },
  {
    id: "saga-winter",
    prefecture: "佐賀県",
    place: "佐賀市",
    name: "佐賀 WINTER CLINIC",
    kind: "クリニック実施",
    period: "2026年12月28–29日",
    note: "佐賀市で開催したWINTER CLINIC。",
  },
  {
    id: "saga-camp",
    prefecture: "佐賀県",
    place: "佐賀県内",
    name: "佐賀 × 福岡 2DAYS DEVELOPMENT CAMP（佐賀開催分）",
    kind: "キャンプ実施",
    period: "2026年10月3–4日",
    note: "佐賀と福岡・大川で開催した2DAYS DEVELOPMENT CAMPの佐賀開催分。",
  },
  {
    id: "fukuoka-fivestars",
    prefecture: "福岡県",
    place: "福岡市",
    name: "Five Stars Academy（ホームコート）",
    kind: "クリニック実施",
    period: "2026年12月27日",
    note: "Five Stars Academyのホームコートでクリニックを実施しました。",
  },
  {
    id: "okawa-camp",
    prefecture: "福岡県",
    place: "大川市",
    name: "佐賀 × 福岡 2DAYS DEVELOPMENT CAMP（大川開催分）",
    kind: "キャンプ実施",
    period: "2026年10月3–4日",
    note: "佐賀と福岡・大川で開催した2DAYS DEVELOPMENT CAMPの大川開催分。",
  },
  {
    id: "kagoshima-bastet",
    prefecture: "鹿児島県",
    place: "鹿児島市",
    name: "BASTET × RBA",
    kind: "クリニック実施（共催）",
    period: "2026年11月29日",
    note: "BASTETとの共催で開催したクリニック。会場は錦江湾高校体育館。",
  },
  {
    id: "tomigusuku-clinic",
    prefecture: "沖縄県",
    place: "豊見城市",
    name: "沖縄クリニック（豊見城）",
    kind: "クリニック実施",
    period: "2026年11月14日",
    note: "豊見城市で開催したクリニック。",
  },
  {
    id: "nago-unify",
    prefecture: "沖縄県",
    place: "名護市",
    name: "UNIFY OKINAWA",
    kind: "クリニック実施（共催）",
    period: "2026年12月21日",
    note: "UNIFY OKINAWAとの共催で、名護市・久志体育館で開催したクリニック。",
  },
  {
    id: "itoman-camp",
    prefecture: "沖縄県",
    place: "糸満市",
    name: "沖縄国際ユースキャンプ2026",
    kind: "キャンプ実施（共催）",
    period: "2026年12月22–24日",
    note: "SPARTANS Taiwanとの共催で開催した国際ユースキャンプ。",
  },
  {
    id: "okinawa-gream",
    prefecture: "沖縄県",
    place: "沖縄県内",
    name: "GREAM OKINAWA",
    kind: "地域プログラム（継続）",
    period: "2026年–",
    note: "RBAのU15育成チームプロジェクト。活動地は行事ごとに変わるため、市区町村単位の地点は置いていません。",
  },
];
