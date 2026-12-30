// UNITED hub sections added 2026-12-28 (release candidate feature/united-page-20261228).
// Revised 2026-12-28 (v2): UNITED positioned as RBA's flagship sales offering —
// flagship hero, international-season scale, audience value propositions, repeated
// conversion CTAs, advance payment framed as a commitment feature.
// Design: UNITED orange system — vivid orange ground, near-full-width headlines,
// white bands with black rules, black bands. Facts are limited to the public record
// (site's own published pages, incl. /ja/results) — no invented figures or prices.
const ORANGE = "#E76D30";
const INK = "#121110";

export function UnitedHero() {
  const stops: [string, string, string][] = [
    ["JAN", "神戸", "グアムU14 国際交流"],
    ["FEB", "柴田", "RIZEHOPE JAPAN 2027"],
    ["MAR", "神崎", "国際ユースカップ"],
    ["APR", "福岡", "フィリピンチーム来日"],
    ["JUN", "ケムニッツ", "ドイツの大会へ（準備中）"],
  ];
  return (
    <div style={{ background: ORANGE, color: INK }}>
      <div className="px-5 pt-10 sm:px-8 sm:pt-14">
        <p className="text-xs font-black tracking-[.25em]">RBA UNITED — FLAGSHIP PROGRAMME</p>
        <h2 id="united-2027-title" className="mt-4 text-[13.5vw] font-black leading-[1.04] sm:text-7xl lg:text-[86px]">
          移籍なしで、<br />国際大会へ。
        </h2>
        <p className="mt-5 text-lg font-black tracking-wide sm:text-2xl">アジアをまたいで、世界へ挑戦する。</p>
        <p className="mt-6 max-w-3xl text-base font-bold leading-8 sm:text-lg sm:leading-9">
          RBA UNITEDは、学校やクラブの所属を変えずに国際大会へ出られる、RBAのフラッグシップ・プログラムです。個人で申し込み、その大会のためだけに編成されるUNITEDの選手として、国内大会から海外の国際大会まで出場します。移籍も、選抜も、必要ありません。
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-7">
          所属を変えずに国際大会へ出る。そのための仕組みとしてRBAがつくったのが、UNITEDです。選手は今のチームに所属したまま挑戦し、経験を持ち帰ります。
        </p>
        <div className="mt-8 flex flex-wrap gap-3 pb-10">
          <a href="/ja/united/apply" className="inline-flex min-h-[52px] items-center justify-center px-6 py-3 text-base font-black text-white" style={{ background: INK }}>参加したい大会を選ぶ →</a>
          <a href="#united-tournaments" className="inline-flex min-h-[52px] items-center justify-center border-2 px-6 py-3 text-base font-black" style={{ borderColor: INK }}>2027シーズンを見る</a>
          <a href="/ja/contact" className="inline-flex min-h-[52px] items-center justify-center px-2 py-3 text-base font-black underline">まず相談する</a>
        </div>
      </div>
      <div className="border-t-4 px-5 py-5 sm:px-8" style={{ borderColor: INK, background: "#fff" }}>
        <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>2027 INTERNATIONAL SEASON — 確定しているシーズン</p>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stops.map(([month, place, label], i) => (
            <li key={place} className="flex items-baseline gap-3">
              <span className="text-2xl font-black" style={{ color: ORANGE }}>{month}</span>
              <span>
                <strong className="block text-lg font-black">{place}</strong>
                <span className="block text-xs font-bold leading-5">{label}{i < stops.length - 1 ? " →" : ""}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function UnitedValueProps() {
  const blocks: [string, string, string][] = [
    ["FOR PLAYERS & PARENTS — 選手・保護者へ", "所属のまま、世界と試合ができる。", "今のチームを辞める必要はありません。UNITEDは企画ごとの参加だから、学校・クラブの活動と両立しながら、国内・海外の大会に出場できます。出場機会を全員に届ける育成型の設計で、経験はそのまま自分のチームへ持ち帰れます。"],
    ["FOR TEAMS & COACHES — チーム・指導者へ", "選手を手放さずに、送り出せる。", "UNITEDは移籍の受け皿ではありません。選手は所属したまま経験を積み、大会が終わればチームに戻ります。いつもと違う相手・環境で得た経験が、そのままチームの力になります。現地での指導・引率はRBAが担います。"],
    ["FOR SPONSORS & PARTNERS — 企業・パートナーへ", "日本と海外をつなぐ、ユースの国際カレンダー。", "神戸・神崎・福岡、そしてドイツ・ケムニッツへ。2027年のUNITEDは、国境を越えるユース大会のシーズンです。その舞台を支える協賛・パートナー参加のご相談は、公式窓口で受け付けています。"],
  ];
  return (
    <section className="mt-10" aria-labelledby="united-value-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>UNITED / VALUE — 誰のためのプログラムか</p>
      <h3 id="united-value-title" className="mt-2 text-2xl font-black sm:text-3xl">三つの立場に、同じ答えを。</h3>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {blocks.map(([tag, title, body]) => (
          <article key={tag} className="border-2 bg-white p-5 sm:p-6" style={{ borderColor: INK }}>
            <p className="text-[11px] font-black tracking-[.18em]" style={{ color: ORANGE }}>{tag}</p>
            <h4 className="mt-3 text-xl font-black leading-snug">{title}</h4>
            <p className="mt-3 text-sm leading-7">{body}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-7">
        協賛・パートナー参加のご相談は
        <a href="/ja/contact" className="font-black underline">公式窓口（お問い合わせ）</a>
        へ。参加の相談も同じ窓口で受け付けています。
      </p>
    </section>
  );
}

export function UnitedSeasonProof() {
  const rows: [string, string, string][] = [
    ["2026.10", "マレーシア・ペナン", "現地の Coach Tan と Super Hoop の協力のもと、選手・指導者を対象に全7回のクリニックを実施。"],
    ["2026.10", "ドイツ・ケムニッツ", "ケムニッツのユース選手たちが来日し、交流した。橋渡しはケムニッツ出身の Loibl コーチ。"],
    ["2026.12", "台湾・台北", "SPARTANS Taiwan と育成クリニックを共催。天母会場のセッションは満員となった。"],
    ["2026.12", "沖縄", "日本・台湾・韓国の選手が集う沖縄国際ユースキャンプ2026を SPARTANS Taiwan と共催。韓国の選手1名が、所属を変えずに UNITED から個人参加した。"],
  ];
  return (
    <section className="mt-10 bg-white p-5 sm:p-8" style={{ borderTop: `4px solid ${INK}` }} aria-labelledby="united-proof-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>UNITED / PROOF — 国際交流の実績</p>
      <h3 id="united-proof-title" className="mt-2 text-2xl font-black sm:text-3xl">国際シーズンは、もう始まっている。</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7">2027年のカレンダーは、実績の上に立っています。RBAがこれまでに実施した国際交流のうち、公表済みの記録です。</p>
      <figure className="mt-6" style={{ maxWidth: 520 }}>
        <img src="/media/okinawa-camp-2026/practice.jpg" alt="RBAの国際交流キャンプで練習する選手たち" width={576} height={1024} loading="lazy" className="w-full" />
        <figcaption className="mt-2 text-xs leading-6 text-black/60">RBAの育成活動の写真です（過去の活動より）。</figcaption>
      </figure>
      <div className="mt-6">
        {rows.map(([date, place, body]) => (
          <div key={place + date} className="grid gap-1 border-t-2 py-4 sm:grid-cols-[110px_190px_1fr] sm:gap-4" style={{ borderColor: INK }}>
            <span className="text-lg font-black" style={{ color: ORANGE }}>{date}</span>
            <strong className="font-black">{place}</strong>
            <span className="text-sm leading-7">{body}</span>
          </div>
        ))}
        <div className="border-t-2" style={{ borderColor: INK }} />
      </div>
      <p className="mt-5 text-sm leading-7">
        全ての開催記録は
        <a href="/ja/results" className="font-black underline">実績ページ</a>
        で公開しています。
      </p>
    </section>
  );
}

export function UnitedCtaBand() {
  return (
    <section className="mt-10 px-5 py-8 sm:px-8 sm:py-10" style={{ background: ORANGE, color: INK }} aria-labelledby="united-cta-title">
      <p className="text-xs font-black tracking-[.25em]">UNITED / JOIN — 参加する</p>
      <h3 id="united-cta-title" className="mt-3 text-3xl font-black leading-tight sm:text-4xl">次の大会は、もう決まっている。</h3>
      <p className="mt-4 max-w-3xl text-sm font-bold leading-7">
        2027年シーズンの大会は、上のカレンダーの通り順次決まっています。確定した大会から、受付が進んでいます。参加したい大会を選び、日程と条件を確認してください。迷っている段階でも、窓口で相談できます。
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="/ja/united/apply" className="inline-flex min-h-[52px] items-center justify-center px-6 py-3 text-base font-black text-white" style={{ background: INK }}>参加したい大会を選ぶ →</a>
        <a href="/ja/contact" className="inline-flex min-h-[52px] items-center justify-center border-2 bg-white px-6 py-3 text-base font-black" style={{ borderColor: INK }}>窓口に相談する</a>
      </div>
    </section>
  );
}

export function UnitedPhilosophy() {
  return (
    <article className="mt-10" style={{ background: ORANGE, color: INK }}>
      <div className="px-5 py-8 sm:px-8 sm:py-10">
        <p className="text-xs font-black tracking-[.25em]">UNITED / PHILOSOPHY — 趣旨</p>
        <h3 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">所属は、変えなくていい。</h3>
        <p className="mt-5 max-w-3xl text-base font-bold leading-8">
          RBA UNITEDは、学校やクラブの所属を変えずに参加できる、個人参加型のチームです。移籍は必要ありません。選抜もありません。出たいと手を挙げた選手が、UNITEDの選手として大会に出ます。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-7">
          目的は、勝つことだけではありません。いつもと違う仲間、違う相手、違う土地でプレーし、その経験を自分のチームへ持ち帰ること。所属の壁を越えた経験が選手を育てる——それがUNITEDの趣旨です。育成のための仕組みであり、移籍のための受け皿ではありません。
        </p>
      </div>
      <div className="flex flex-wrap gap-x-8 gap-y-2 border-t-4 px-5 py-4 text-sm font-black sm:px-8" style={{ borderColor: INK, background: "#fff" }}>
        <span>移籍なし</span><span>選抜なし</span><span>希望者は全員参加</span><span>目的は育成</span>
      </div>
    </article>
  );
}

export function UnitedHowItPlays() {
  const steps: [string, string, string][] = [
    ["01", "個人で申し込む", "希望する大会を選び、個人で申し込みます。所属チームへの移籍手続きはありません。保護者の方が参加費・日程を確認し、決済まで進めます。"],
    ["02", "UNITEDチームを編成", "集まった選手で、その大会だけのチームを組みます。指導・引率はRBAが担い、役割と安全管理を企画ごとに明示します。"],
    ["03", "大会に出場", "国内の大会から海外遠征まで。UNITEDの選手として試合に出て、現地の選手と交わり、公式戦の経験を積みます。"],
    ["04", "所属チームへ戻る", "大会が終われば、いつものチームへ戻ります。経験を持ち帰り、次の大会でまたUNITEDに合流できます。"],
  ];
  return (
    <section className="mt-10 border-2 bg-white p-5 sm:p-8" style={{ borderColor: INK }} aria-labelledby="united-how-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>UNITED / HOW IT PLAYS — 大会参加</p>
      <h3 id="united-how-title" className="mt-2 text-2xl font-black sm:text-3xl">個人で申し込んで、UNITEDで大会に出る。</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([num, title, body]) => (
          <article key={num} className="border-t-4 pt-4" style={{ borderColor: ORANGE }}>
            <span className="text-2xl font-black" style={{ color: ORANGE }}>{num}</span>
            <h4 className="mt-2 font-black">{title}</h4>
            <p className="mt-2 text-sm leading-7">{body}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 border-l-4 bg-[#F6F5F1] p-4 text-sm leading-7" style={{ borderColor: ORANGE }}>
        <strong>実例：</strong>沖縄国際ユースキャンプ2026（2026年12月・沖縄）では、韓国の選手1名が所属クラブを変えずに、RBA UNITEDから個人参加しました。
        <a href="/ja/results" className="ml-2 font-bold underline">実績ページで見る</a>
      </p>
    </section>
  );
}

export function UnitedCalendar() {
  const rows: [string, string, string, string][] = [
    ["1/5（火）–1/10（日）", "神戸｜グアムU14 国際交流", "グアムU14チームとの国際交流。国内選手は1日から参加できます（一般交流 1日8,800円／2日15,400円・税込）。", "/ja/events/kobe-boys-u14-exchange-2027"],
    ["3/27（土）・3/28（日）", "神崎｜KANZAKI INTERNATIONAL YOUTH CUP 2027", "千葉・神崎町でHBCと開催する国際ユースカップ。U12（2014年生まれ）／U13（2013年生まれ）・チーム参加。", "/ja/events/chiba-development-camp-2027#kanzaki-cup"],
    ["4/24（土）・4/25（日）", "福岡｜国際交流大会", "U13（2014年生まれ中心）の国際交流大会。フィリピンのチームが来日します。", "/ja/events/fukuoka-global-youth-cup-2027"],
    ["6/25（金）–6/27（日）", "ケムニッツ｜Noah-Berge-Cup", "ドイツ・ケムニッツのU12／U13大会。RBA UNITEDとしての出場に向けて準備中です（登録手続きは完了していません）。", "/ja/stories/chemnitz"],
  ];
  return (
    <section className="mt-10" aria-labelledby="united-calendar-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>UNITED / 2027 INTERNATIONAL SEASON — 活動カレンダー</p>
      <h3 id="united-calendar-title" className="mt-2 text-2xl font-black sm:text-3xl">神戸から、ケムニッツまで。一つの国際シーズン。</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7">2027年のUNITEDは、点ではなく線でつながるシーズンです。1月の神戸（グアムとの交流）から、3月の神崎、4月の福岡（フィリピン来日）、6月のドイツ・ケムニッツまで。このカレンダーには、日程と開催地が決まった活動を載せています。ケムニッツは出場に向けて準備中です。調整中の企画は、下の年間スケジュールとあわせて、決まり次第ここに追加します。</p>
      <div className="mt-5 bg-white">
        {rows.map(([date, title, body, href]) => (
          <a key={title} href={href} className="grid gap-2 border-t-2 px-4 py-4 transition hover:bg-[#F6F5F1] sm:grid-cols-[220px_1fr] sm:gap-4 sm:px-5" style={{ borderColor: INK }}>
            <span className="text-lg font-black" style={{ color: ORANGE }}>{date}</span>
            <span><strong className="block text-base font-black">{title}</strong><span className="mt-1 block text-sm leading-7">{body}</span></span>
          </a>
        ))}
        <div className="border-t-2" style={{ borderColor: INK }} />
      </div>
    </section>
  );
}

export function UnitedStats() {
  const stats: [string, string, string][] = [
    ["2020", "RBA創設（宮城・仙台）", "拠点はRTB（Riot Training Base）"],
    ["4,000名以上", "これまでに全国で指導した選手", "RBA公式サイト掲載値"],
    ["3か国", "沖縄国際ユースキャンプ2026の参加国・地域", "日本・台湾・韓国"],
  ];
  return (
    <section className="mt-10 bg-white p-5 sm:p-8" style={{ borderTop: `4px solid ${ORANGE}` }} aria-labelledby="united-stats-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>RBA / NUMBERS — 実績</p>
      <h3 id="united-stats-title" className="mt-2 text-2xl font-black sm:text-3xl">数字で見るRBA。</h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {stats.map(([value, label, note]) => (
          <div key={label} className="border-t-2 pt-4" style={{ borderColor: INK }}>
            <p className="text-4xl font-black tracking-tight" style={{ color: ORANGE }}>{value}</p>
            <p className="mt-2 font-bold">{label}</p>
            <p className="mt-1 text-xs leading-6 text-black/60">{note}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs leading-6 text-black/60">数字は<a href="/ja/results" className="font-bold underline">実績ページ</a>と同じ基準で掲載しています。UNITED固有の実績は、開催記録と公式発表で確認できたものだけを順次追加します。</p>
    </section>
  );
}

export function UnitedPaymentPolicy() {
  const bands: [string, string][] = [
    ["開催初日の8日以上前", "全額返金（100%）"],
    ["開催初日の7〜4日前", "50%返金"],
    ["開催初日の3日前〜当日", "原則として返金なし"],
  ];
  return (
    <section className="mt-10 p-5 text-[#F5F2EA] sm:p-8" style={{ background: INK }} aria-labelledby="united-payment-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>UNITED / PAYMENT — 前金制</p>
      <h3 id="united-payment-title" className="mt-2 text-2xl font-black sm:text-3xl">参加費は、全額前金です。</h3>
      <p className="mt-4 max-w-3xl text-sm leading-7">
        UNITEDの活動への参加は、申込と決済がそろって完了します。参加費は<strong>一括の前金制</strong>で、分割払いはありません。お支払いは、活動の施設費・指導・運営の実費相当に充てられます。決済が確認できない場合、参加は確定しません。
      </p>
      <p className="mt-4 max-w-3xl border-l-4 p-4 text-sm font-bold leading-7" style={{ borderColor: ORANGE, background: "rgba(255,255,255,.06)" }}>
        前金制は、約束の形です。申込と決済が完了した選手のために、RBAは施設の確保、指導体制、遠征の手配を先に進めます。だからこそ、取消の条件も隠さず先に明示します。
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {bands.map(([when, what]) => (
          <div key={when} className="border border-white/30 p-4">
            <p className="text-xs font-bold text-[#B39A62]">取消の時期</p>
            <p className="mt-1 font-black">{when}</p>
            <p className="mt-2 text-lg font-black" style={{ color: ORANGE }}>{what}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-7">主催者都合で中止する場合は、全額を返金します。大会ごとに公式案内に個別の条件がある場合は、その条件が優先します。各大会ページ・申込画面の条件を必ずご確認ください。</p>
    </section>
  );
}

export function UnitedSponsors() {
  const partners: [string, string][] = [
    ["361° Japan", "2026年12月にパートナー契約を締結。全国クリニックへの支援が発表され、シューズ・ウェアなどの商品提供を受けている。"],
    ["SPARTANS Taiwan", "台湾のパートナー。沖縄国際ユースキャンプと台北育成クリニックを共催した。"],
    ["HBC Wolves", "BACKBONEの主催パートナー。RBAは指導・監修として参画している。"],
    ["TIMEX", "沖縄国際ユースキャンプ2026の公式タイムキーパーとして、RBA公式サイトに掲載。"],
    ["有限会社 中神工務店", "2026年3月から8月にかけて、RBAの育成活動を支えた協賛企業。"],
    ["合同会社 KHM", "地域連携パートナーとして、公式パートナー紹介に掲載。"],
  ];
  return (
    <section className="mt-10 bg-white p-5 sm:p-8" style={{ borderTop: `4px solid ${INK}` }} aria-labelledby="united-sponsors-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>UNITED / PARTNERS — スポンサー・パートナー</p>
      <h3 id="united-sponsors-title" className="mt-2 text-2xl font-black sm:text-3xl">活動を支えるパートナー。</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7">RBAの育成・国際交流の活動は、次のパートナーに支えられています（公表済みの範囲で掲載しています）。</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map(([name, body]) => (
          <article key={name} className="border-t-2 pt-4" style={{ borderColor: ORANGE }}>
            <h4 className="font-black">{name}</h4>
            <p className="mt-2 text-sm leading-7">{body}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-black/15 pt-5">
        <p className="text-sm leading-7">UNITED・RBAの活動への協賛、大会へのパートナー参加にご関心のある企業・団体は、公式窓口へご相談ください。</p>
        <a href="/ja/contact" className="inline-flex min-h-[48px] items-center justify-center px-5 py-3 font-bold text-white" style={{ background: ORANGE }}>協賛・パートナーのご相談 →</a>
      </div>
    </section>
  );
}

export function UnitedContactBand() {
  return (
    <section className="mt-10 px-5 py-6 sm:px-8" style={{ background: ORANGE, color: INK }} aria-labelledby="united-contact-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black tracking-[.25em]">UNITED / CONTACT — 窓口</p>
          <h3 id="united-contact-title" className="mt-2 text-xl font-black sm:text-2xl">UNITEDの窓口は、西尾 優人が一貫して担当します。</h3>
          <p className="mt-2 max-w-2xl text-sm font-bold leading-7">参加の相談、大会についてのお問い合わせは、公式窓口からご連絡ください（西尾 優人／Riot Basketball Academy）。</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/ja/united/apply" className="inline-flex min-h-[48px] items-center justify-center px-5 py-3 font-bold text-white" style={{ background: INK }}>参加したい大会を選ぶ →</a>
          <a href="/ja/contact" className="inline-flex min-h-[48px] items-center justify-center border-2 bg-white px-5 py-3 font-bold" style={{ borderColor: INK, color: INK }}>お問い合わせ</a>
        </div>
      </div>
    </section>
  );
}
