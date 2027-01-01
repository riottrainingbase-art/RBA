import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND } from "./ikusei-media";
import { COMPETITIONS, type Competition } from "./competitions-data";

/*
 * Competitions desk — 育つ現場「大会カバレッジ」 (Japanese edition).
 * Design: ~/workspace/proactivity/basunavi-coverage-2027-01-01/COVERAGE_DESIGN.md
 * Data: ./competitions-data.ts (generated from tournaments.csv + editorial.json).
 * Editorial stance (per design §1): no speed-reporting. Map the official route
 * (U12→U15→U18→pro/national team), describe the connections, occupy the blanks.
 * Streaming facts are as of 2027-01-01 official public pages; anything not
 * confirmed is labelled 未確認 in the data and in the copy — never asserted.
 */

export const TIER_LABEL_JA: Record<Competition["tier"], string> = {
  S: "旗艦カバレッジ",
  A: "定期カバレッジ",
  B: "一覧掲載（出口文脈）",
  blank: "配信なし（空白）",
  past: "終了・移管（記録）",
};

const MONTH_ORDER = [
  "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12",
  "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06",
] as const;

function monthLabelJa(sort: string): string {
  const [y, m] = sort.split("-");
  return `${y}年${Number(m)}月`;
}

function bySort(a: Competition, b: Competition): number {
  return a.sort < b.sort ? -1 : a.sort > b.sort ? 1 : a.nameJa < b.nameJa ? -1 : 1;
}

export function competitionBySlug(slug: string): Competition | undefined {
  return COMPETITIONS.find((c) => c.slug === slug);
}

/* Cross-link into the levels desk (/ja/media/levels). Each competition
 * belongs to one rung of the ladder; 3x3 spans rungs, so it points at the
 * index. Mapping follows LEVEL_MAP.md in the media pack. */
const LEVEL_BY_SLUG: Record<string, { href: string; label: string }> = {
  "national-mini": { href: "/ja/media/levels/u12", label: "年代別レベル：U12（ミニ）——入口がいちばん広い年代" },
  "national-mini-qualifiers-streaming": { href: "/ja/media/levels/u12", label: "年代別レベル：U12（ミニ）——入口がいちばん広い年代" },
  "jr-winter-cup": { href: "/ja/media/levels/u15", label: "年代別レベル：U15（中学・クラブ）——三つの路が初めて並ぶ年代" },
  "zenchu": { href: "/ja/media/levels/u15", label: "年代別レベル：U15（中学・クラブ）——三つの路が初めて並ぶ年代" },
  "bl-u15-championship": { href: "/ja/media/levels/u15", label: "年代別レベル：U15（中学・クラブ）——三つの路が初めて並ぶ年代" },
  "winter-cup": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "winter-cup-qualifiers": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "inter-high": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "nissin-top-league": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "nissin-block-league": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "nba-rising-stars-qualifiers": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "bl-u18-series": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "bl-u17-development-games": { href: "/ja/media/levels/u18", label: "年代別レベル：U18（高校・Bユース）——13万人の学校と、655人の高速路" },
  "incolle-archive": { href: "/ja/media/levels/university", label: "年代別レベル：大学——通過点になったのか、終点なのか" },
  "3x3": { href: "/ja/media/levels", label: "年代別レベル——梯子の全体図" },
};
const LEVEL_DEFAULT = { href: "/ja/media/levels/exit", label: "年代別レベル：出口——58万人の先に、何人いるのか" };
export function levelLinkForSlug(slug: string): { href: string; label: string } {
  return LEVEL_BY_SLUG[slug] ?? LEVEL_DEFAULT;
}

function CompetitionRow({ c }: { c: Competition }) {
  return (
    <li className={styles.item}>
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
}

export function CompetitionsHome() {
  const current = COMPETITIONS.filter((c) => c.tier !== "past").sort(bySort);
  const past = COMPETITIONS.filter((c) => c.tier === "past").sort(bySort);
  const months = MONTH_ORDER.filter((m) => current.some((c) => c.sort === m));
  const categories = Array.from(new Set(COMPETITIONS.map((c) => c.category)));
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>COMPETITIONS — OFFICIAL ROUTE MAP</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>大会インデックス</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>日本の育成の「公式ルート」を、1枚の地図に。</p>
          <p className={styles.heroLead}>
            バスケットボールLIVEが配信する大会を背骨に、U12→U15→U18→プロ・代表という日本の育成の公式ルートを、1つのインデックスに並べました。育つ現場は試合の速報をしません。やるのは、地図化と、大会と大会のあいだの「接続」を描くこと、そして大手の配信が届かない空白を記録することです。
          </p>
          <p className={styles.heroMeta}>
            配信範囲・日程は2027年1月1日時点の公式公開情報に基づきます。確認が取れていない項目は「未確認」と明記し、推測で埋めることはしません。各大会ページ末尾に出典を置いています。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>HOW TO READ</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>このインデックスの読み方</h2>
          <p className={styles.sectionLead}>
            大会ごとに、育つ現場のカバレッジ区分を示しています。S＝旗艦カバレッジ（予告編＋観戦レポート＋データ総括）、A＝定期カバレッジ（カレンダー連動の解説・データ）、B＝一覧掲載のみ（プロ・代表は「育成の出口」として位置づけ、試合カバレッジはしません）。3x3はバスケットボールLIVEの配信対象外のため、「配信なし」の空白として明示して載せています。
          </p>
          <ul className={styles.list}>
            {COMPETITIONS.filter((c) => c.tier === "S").sort(bySort).map((c) => (
              <CompetitionRow key={c.id} c={c} />
            ))}
          </ul>
        </div>
      </section>

      {months.map((m) => (
        <section key={m} className={styles.section}>
          <div className={styles.wrap}>
            <p className={styles.sectionIndex}>{m.replace("-", " / ")}</p>
            <h2 className={`${styles.sectionTitle} ${styles.serif}`}>{monthLabelJa(m)}から始まる大会</h2>
            <ul className={styles.list}>
              {current.filter((c) => c.sort === m).map((c) => (
                <CompetitionRow key={c.id} c={c} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>BY CATEGORY</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>カテゴリー別に見る</h2>
          {categories.map((cat) => (
            <div key={cat}>
              <p className={styles.sectionIndex} style={{ marginTop: 40 }}>{cat}</p>
              <ul className={styles.list}>
                {COMPETITIONS.filter((c) => c.category === cat).sort(bySort).map((c) => (
                  <CompetitionRow key={c.id} c={c} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>ARCHIVE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>配信が終了・移管した大会</h2>
          <p className={styles.sectionLead}>
            かつてバスケットボールLIVEで配信され、終了または他媒体へ移管した大会です。制度の変化の記録として残します。
          </p>
          <ul className={styles.list}>
            {past.map((c) => (
              <CompetitionRow key={c.id} c={c} />
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.wrap}>
          <h2 className={`${styles.bandTitle} ${styles.serif}`}>この地図の使い方</h2>
          <p className={styles.bandText}>
            このインデックスは、連載「現在地」の物差しの実データです。U12の到達点から、U15の二つの頂点、U18の到達点、そしてプロと代表という出口まで——進路を考える保護者と指導者が、同じ地図を見て話せるように作っています。世界の各国の大会体系との比較は、連載「世界の育成事情」で扱います。
          </p>
          <Link className={styles.textLink} href="/ja/media/position-01">
            現在地①——日本の育成を、世界の物差しで測る →
          </Link>
          <br />
          <Link className={styles.textLink} href="/ja/media/levels">
            年代別レベル——梯子の全体図（U12から出口まで、世界の物差しつき） →
          </Link>
        </div>
      </section>
    </div>
  );
}

export function CompetitionArticle({ competition: c }: { competition: Competition }) {
  const related = COMPETITIONS.filter((x) => x.category === c.category && x.id !== c.id).slice(0, 3);
  const isUnconfirmed = c.id === "UNCONFIRMED-U17DG";
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            大会インデックス / {c.category} — {TIER_LABEL_JA[c.tier]}
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>{c.nameJa}</h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 大会データは2027年1月1日時点の公式公開情報に基づく
          </p>
          {isUnconfirmed ? (
            <p className={styles.disclosure}>
              未確認事項の明示：この大会の配信先は、B.LEAGUEの発表に明示がなく、2027年1月1日時点で確認が取れていません。本ページでは配信について断定しません。確認が取れ次第、訂正記録とともに更新します。
            </p>
          ) : null}
        </header>

        <div className={styles.body}>
          <h2>大会の素性</h2>
          <table>
            <tbody>
              <tr><th>主催</th><td>{c.organiser}</td></tr>
              <tr><th>カテゴリー</th><td>{c.category}／{c.sex}／{c.level}</td></tr>
              <tr><th>日程（2026-27）</th><td>{c.datesJa}</td></tr>
              <tr><th>会場</th><td>{c.venueJa}</td></tr>
              <tr><th>状態</th><td>{c.statusJa}</td></tr>
              <tr><th>育つ現場の区分</th><td>{TIER_LABEL_JA[c.tier]}</td></tr>
            </tbody>
          </table>

          <h2>進路のどこにあるか</h2>
          <p>{c.positionJa}</p>

          {c.featureJa ? (
            <>
              <h2>特集——育つ現場の記録</h2>
              {c.featureJa.map(([kind, text], i) =>
                kind === "h" ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>
              )}
            </>
          ) : null}

          <h2>どう観るか</h2>
          <p>
            バスケットボールLIVEの配信範囲（2027年1月1日時点）：{c.coverageJa}。
            {c.tier === "blank"
              ? "この大会はバスケットボールLIVEの配信対象ではありません。育つ現場では「配信なし」の空白として記録し、テキストカバレッジの受け皿を目指します。"
              : c.tier === "past"
                ? "現在はバスケットボールLIVEでは配信されていません（終了・移管の経緯は「進路のどこにあるか」に記載）。"
                : "育つ現場は映像を持ちません。配信は各公式サービスの案内を確認してください。"}
          </p>

          <h2>関連して読む</h2>
          <ul>
            <li>
              <Link href={levelLinkForSlug(c.slug).href}>{levelLinkForSlug(c.slug).label}</Link>
              （この大会の年代の全体像）
            </li>
            <li>
              <Link href="/ja/media/competitions">大会インデックス——公式ルートの地図</Link>
            </li>
            <li>
              <Link href="/ja/media/position-01">現在地①——日本の育成を、世界の物差しで測る</Link>
            </li>
            <li>
              <Link href="/ja/media/nba-question">日本からNBA選手は生まれるのか——土壌と現在地のあいだ</Link>
            </li>
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/ja/media/competitions/${r.slug}`}>{r.nameJa}</Link>（同じカテゴリーの大会）
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            {c.sourcesJa.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p>
            配信範囲・日程は2027年1月1日時点の公式公開情報に基づきます。変更される場合があります。誤りに気づいた方は訂正窓口までご連絡ください。訂正は公開の記録として残します（編集方針ルール3）。
          </p>
        </div>
      </div>
    </article>
  );
}
