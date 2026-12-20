/**
 * RBA UNITED（日本語ページ）— 本番公開ページにのみ存在していた実質セクションの移植。
 * 申込カード・FAQ・2027年スケジュール・選手登録と正式参加までの流れ。
 * 価格・日程は本番ページと各企画ページで検証済みの値のみを使い、
 * 監査で確定した修正（RIZEHOPEのCTA文言と条件表記、神戸U14の1/8・価格表記、
 * OPEN NOWの自己矛盾の解消）を反映している。
 */

const serif = "'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',serif";
const gold = "#B39A62";
const ink = "#121110";

const applyCards = [
  {
    title: "志津川キャンプ",
    meta: "2/6–7｜南三陸町",
    body: "個人 33,000円（税込）／チーム 66,000円（税込）。小4〜中3対象の育成・国際交流キャンプです。",
    cta: "申込・お支払いへ →",
    href: "/ja/events/shizugawa-united-2027/payment?programme=shizugawa",
    detail: "/ja/events/shizugawa-united-2027",
  },
  {
    title: "UNITED KOBE U14",
    meta: "1/6–7（1/8は追加交流を調整中）｜神戸",
    body: "個人 一般2日 15,400円／1日 8,800円（税込）。グアムU14との国際交流です。",
    cta: "参加希望を送る →",
    href: "https://form.jotform.com/263188088558069",
    detail: "/ja/united/kobe-u14",
  },
  {
    title: "RIZEHOPE JAPAN 2027",
    meta: "2027年2月27〜28日｜柴田町総合体育館",
    body: "総額 個人 24,800円／チーム 66,000円（税込）。対象：小学6年生のみ個人参加可（チーム参加は小6を含むU12チーム）。",
    cta: "参加希望を登録する（無料）→",
    href: "https://form.jotform.com/263243952545057",
    detail: "/ja/international/rizehope-japan-2027",
  },
  {
    title: "UNITED KANTO × 深圳",
    meta: "2027年2月11〜16日｜深圳",
    body: "個人参加の希望を受け付けています。条件が整った方へ順にご案内します。",
    cta: "個人参加の希望を送る →",
    href: "https://form.jotform.com/263237260217048",
    detail: "/ja/united/shenzhen-2027",
  },
  {
    title: "FUKUOKA U13",
    meta: "2027年3月26〜28日｜福岡",
    body: "個人参加の希望を受け付けています。フィリピンU13との国際交流です。",
    cta: "参加希望を送る →",
    href: "/ja/my-homecourt/fukuoka-u13-2027",
    detail: "/ja/my-homecourt/fukuoka-u13-2027",
  },
] as const;

const faqs = [
  {
    q: "今のチームを辞めないといけませんか？",
    a: "いいえ。UNITEDは今の所属チームのまま参加する仕組みです。移籍や退団は必要ありません。",
  },
  {
    q: "誰でも参加できますか？選抜はありますか？",
    a: "選抜ではありません。対象学年などの参加条件を満たし、保護者の同意と申込・お支払いが確認できた方から、先着順で参加が確定します。",
  },
  {
    q: "個人で申し込めますか？",
    a: "企画ごとに個人参加の可否が決まっています。個人参加ができる企画は、このページの申込カードから直接申し込めます。",
  },
  {
    q: "申込後に参加が確定するのはいつですか？",
    a: "企画の条件・保護者の同意・お支払いの確認がそろった時点で確定します。条件が整わない場合は、その旨をご連絡します。",
  },
] as const;

const schedule = [
  { name: "UNITED KANSAI × GUAM", date: "2027年1月5〜10日", status: "開催予定", note: "U14男子。グアムU14の来日に合わせた神戸での国際交流。" },
  { name: "UNITED KOBE U14（神戸交流）", date: "2027年1月6〜8日", status: "開催予定", note: "1/6 ウォーミングアップ／1/7 2試合／1/8 交流試合（1/8は追加交流を調整中）。" },
  { name: "UNITED PENANG（ペナン交流）", date: "2027年1月13〜17日", status: "開催予定", note: "ペナンでの国際交流。対象は調整中です。" },
  { name: "UNITED IWATE（宮古）", date: "2027年1月23日", status: "調整中", note: "宮古市でのクリニック交流。詳細は調整中です。" },
  { name: "志津川キャンプ（宮城）", date: "2027年2月6〜7日", status: "開催予定", note: "小4〜中3対象の育成・国際交流キャンプ。" },
  { name: "UNITED KANTO × 深圳", date: "2027年2月11〜16日", status: "開催予定", note: "2/12 チーム練習・2/13 公式戦（A・B）・2/14 交流戦・2/15 市内観光・予備日。" },
  { name: "BACKBONE 2027 ROUND1（神崎）", date: "2027年2月21日", status: "開催予定", note: "3x3大会。" },
  { name: "RIZEHOPE JAPAN 2027（柴田）", date: "2027年2月27〜28日", status: "開催予定", note: "小学6年生の個人参加・U12チーム参加の国際交流大会。" },
  { name: "FUKUOKA U13", date: "2027年3月26〜28日", status: "開催予定", note: "U13。福岡での国際交流。" },
  { name: "UNITED KANZAKI CAMP（神崎）", date: "2027年3月27〜28日", status: "開催予定", note: "春の育成キャンプ。" },
  { name: "UNITED KANSAI × 仁川 IYIBS", date: "—", status: "中止", note: "仁川での国際交流は中止となりました。" },
  { name: "UNITED ITALY（ヴォルテッラ）", date: "—", status: "中止", note: "イタリア・ヴォルテッラ遠征は中止となりました。" },
] as const;

const joinSteps = ["企画を選ぶ", "条件を確認する", "申込する", "保護者の同意", "お支払い", "参加確定"] as const;

export function UnitedLiveSections() {
  return (
    <>
      <section style={{ borderTop: `1px solid ${gold}`, padding: "64px 0 8px" }} aria-labelledby="united-apply-title">
        <p style={{ color: gold, fontSize: 11, letterSpacing: ".28em", margin: 0 }}>APPLY</p>
        <h2 id="united-apply-title" style={{ fontFamily: serif, fontSize: "clamp(26px,4vw,38px)", fontWeight: 500, letterSpacing: ".04em", margin: "14px 0 0" }}>大会の申込・お支払い</h2>
        <p style={{ color: "#55524c", lineHeight: 2, marginTop: 18, maxWidth: 760 }}>各企画は内容を確認してから申し込めます。申込リンクはRBA公式の決済ページ・申込フォームへ進みます。</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14, marginTop: 30 }}>
          {applyCards.map((card) => (
            <article key={card.title} style={{ border: "1px solid #d8d2c4", background: "#fff", padding: 22, display: "grid", gap: 10, alignContent: "start" }}>
              <h3 style={{ fontFamily: serif, fontSize: 19, fontWeight: 600, margin: 0 }}>{card.title}</h3>
              <p style={{ color: gold, fontSize: 12, letterSpacing: ".08em", margin: 0 }}>{card.meta}</p>
              <p style={{ color: "#55524c", fontSize: 14, lineHeight: 1.9, margin: 0 }}>{card.body}</p>
              <a href={card.href} style={{ color: ink, fontWeight: 700, fontSize: 14, textDecoration: "underline", textUnderlineOffset: 4 }}>{card.cta}</a>
              <a href={card.detail} style={{ color: "#55524c", fontSize: 13, textDecoration: "underline", textUnderlineOffset: 4 }}>詳細を見る</a>
            </article>
          ))}
        </div>
      </section>

      <section style={{ borderTop: `1px solid ${gold}`, padding: "64px 0 8px" }} aria-labelledby="united-faq-title">
        <p style={{ color: gold, fontSize: 11, letterSpacing: ".28em", margin: 0 }}>FAQ</p>
        <h2 id="united-faq-title" style={{ fontFamily: serif, fontSize: "clamp(26px,4vw,38px)", fontWeight: 500, letterSpacing: ".04em", margin: "14px 0 0" }}>参加について・よくある質問</h2>
        <div style={{ display: "grid", gap: 0, marginTop: 26, borderTop: "1px solid #d8d2c4" }}>
          {faqs.map((item) => (
            <article key={item.q} style={{ borderBottom: "1px solid #d8d2c4", padding: "20px 0" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 8px" }}>Q. {item.q}</h3>
              <p style={{ color: "#55524c", lineHeight: 1.95, margin: 0 }}>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ borderTop: `1px solid ${gold}`, padding: "64px 0 8px" }} aria-labelledby="united-schedule-title">
        <p style={{ color: gold, fontSize: 11, letterSpacing: ".28em", margin: 0 }}>2027 SCHEDULE</p>
        <h2 id="united-schedule-title" style={{ fontFamily: serif, fontSize: "clamp(26px,4vw,38px)", fontWeight: 500, letterSpacing: ".04em", margin: "14px 0 0" }}>2027年 開催予定プログラム</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14, marginTop: 30 }}>
          {schedule.map((item) => (
            <article key={item.name} style={{ border: "1px solid #d8d2c4", background: "#fff", padding: 20, display: "grid", gap: 8, alignContent: "start" }}>
              <p style={{ color: item.status === "中止" ? "#8a8578" : gold, fontSize: 12, letterSpacing: ".08em", margin: 0 }}>{item.date}｜{item.status}</p>
              <h3 style={{ fontFamily: serif, fontSize: 17, fontWeight: 600, margin: 0 }}>{item.name}</h3>
              <p style={{ color: "#55524c", fontSize: 13.5, lineHeight: 1.85, margin: 0 }}>{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ borderTop: `1px solid ${gold}`, padding: "64px 0 8px" }} aria-labelledby="united-players-title">
        <p style={{ color: gold, fontSize: 11, letterSpacing: ".28em", margin: 0 }}>PLAYERS</p>
        <h2 id="united-players-title" style={{ fontFamily: serif, fontSize: "clamp(26px,4vw,38px)", fontWeight: 500, letterSpacing: ".04em", margin: "14px 0 0" }}>選手紹介・選手登録</h2>
        <p style={{ color: "#55524c", lineHeight: 2, marginTop: 18, maxWidth: 760 }}>UNITEDの大会・遠征に参加した選手は、RBAの選手記録として登録されます。登録は参加申込とあわせて行われ、追加の手続きは不要です。選手紹介は、参加が確定した選手から順に掲載します。</p>
        <h3 style={{ fontFamily: serif, fontSize: 21, fontWeight: 600, margin: "34px 0 0" }}>正式参加までの流れ</h3>
        <ol style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, margin: "20px 0 0", padding: 0, listStyle: "none" }}>
          {joinSteps.map((step, index) => (
            <li key={step} style={{ border: "1px solid #d8d2c4", background: "#fff", padding: "16px 14px" }}>
              <span style={{ color: gold, fontSize: 12, letterSpacing: ".15em" }}>STEP {index + 1}</span>
              <p style={{ fontWeight: 700, margin: "8px 0 0", fontSize: 14.5 }}>{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
