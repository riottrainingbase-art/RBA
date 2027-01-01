import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_CN } from "./ikusei-media-cn";
import { COMPETITIONS, type Competition } from "./competitions-data";

/*
 * Competitions desk — 成长现场「赛事索引」(Simplified Chinese edition).
 * Full parity with the Japanese edition: same data, same template, same
 * source lists — not a summary. Design and data sources are shared with
 * ./ikusei-competitions.tsx; competition names follow tournaments.csv
 * (name_zh_cn) throughout.
 * Streaming facts are as of 2027-01-01 official public pages; anything not
 * confirmed is labelled 未确认 in the data and in the copy — never asserted.
 */

export const TIER_LABEL_ZH: Record<Competition["tier"], string> = {
  S: "旗舰报道",
  A: "定期报道",
  B: "索引收录（出口语境）",
  blank: "无转播（空白）",
  past: "已结束·移交（记录）",
};

/* Category / sex / level labels come from the Japanese CSV; the Chinese
 * edition renders them in Chinese (the underlying data is unchanged). */
const CATEGORY_ZH: Record<string, string> = {
  "プロ": "职业",
  "代表": "国家队",
  "オープン": "公开",
  "大学": "大学",
};
const LEVEL_ZH: Record<string, string> = {
  "プロ": "职业",
  "代表": "国家队",
  "高校": "高中",
  "中学": "中学",
  "中学・クラブ": "中学·俱乐部",
  "高校・クラブ": "高中·俱乐部",
  "クラブ（B.LEAGUEユース）": "俱乐部（B.LEAGUE青训）",
  "ミニバス": "迷你篮球",
  "大学": "大学",
  "プロ・アマ混成": "职业·业余混合",
  "プロ・アマ": "职业·业余",
  "プロ（クラブ世界一）": "职业（俱乐部世界冠军）",
  "プロ（アジア）": "职业（亚洲）",
};
const catZh = (v: string) => CATEGORY_ZH[v] ?? v;
const levelZh = (v: string) => LEVEL_ZH[v] ?? v;
const ORGANISER_ZH: Record<string, string> = {
  "Wリーグ": "W League",
  "JBA／全国高体連": "JBA／全国高中体育联盟",
  "各都道府県協会": "各都道府县协会",
  "全国高体連": "全国高中体育联盟",
  "JBA／U18日清食品リーグ": "JBA／U18日清食品联赛",
  "NBA／大会実行委員会": "NBA／赛事组委会",
  "日本中体連／JBA": "日本中体联／JBA",
  "JBA／日本ミニバスケットボール連盟": "JBA／日本迷你篮球联盟",
  "全日本大学バスケットボール連盟": "全日本大学篮球联盟",
};
const organiserZh = (v: string) => ORGANISER_ZH[v] ?? v;

const MONTH_ORDER = [
  "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12",
  "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06",
] as const;

function monthLabelZh(sort: string): string {
  const [y, m] = sort.split("-");
  return `${y}年${Number(m)}月`;
}

function bySort(a: Competition, b: Competition): number {
  return a.sort < b.sort ? -1 : a.sort > b.sort ? 1 : a.nameZh < b.nameZh ? -1 : 1;
}

function CompetitionRowCn({ c }: { c: Competition }) {
  return (
    <li className={styles.item}>
      <span className={styles.itemCat}>
        {catZh(c.category)}／{TIER_LABEL_ZH[c.tier]}
      </span>
      <div>
        <h3 className={`${styles.itemTitle} ${styles.serif}`}>
          <Link href={`/zh-cn/media/competitions/${c.slug}`}>{c.nameZh}</Link>
        </h3>
        <p className={styles.itemSummary}>
          {c.periodZh}。{c.positionZh}
        </p>
      </div>
      <span className={styles.itemState}>{c.statusZh}</span>
    </li>
  );
}

/* Cross-link into the levels desk (/zh-cn/media/levels). Each competition
 * belongs to one rung of the ladder; 3x3 spans rungs, so it points at the
 * index. Mapping follows LEVEL_MAP.md in the media pack. */
const LEVEL_BY_SLUG_CN: Record<string, { href: string; label: string }> = {
  "national-mini": { href: "/zh-cn/media/levels/u12", label: "分年龄层级：U12（迷你篮球）——入口最宽的年龄段" },
  "national-mini-qualifiers-streaming": { href: "/zh-cn/media/levels/u12", label: "分年龄层级：U12（迷你篮球）——入口最宽的年龄段" },
  "jr-winter-cup": { href: "/zh-cn/media/levels/u15", label: "分年龄层级：U15（中学·俱乐部）——三条路径第一次并行" },
  "zenchu": { href: "/zh-cn/media/levels/u15", label: "分年龄层级：U15（中学·俱乐部）——三条路径第一次并行" },
  "bl-u15-championship": { href: "/zh-cn/media/levels/u15", label: "分年龄层级：U15（中学·俱乐部）——三条路径第一次并行" },
  "winter-cup": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "winter-cup-qualifiers": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "inter-high": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "nissin-top-league": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "nissin-block-league": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "nba-rising-stars-qualifiers": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "bl-u18-series": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "bl-u17-development-games": { href: "/zh-cn/media/levels/u18", label: "分年龄层级：U18（高中·B联赛青训）——13万人的学校，与655人的高速路" },
  "incolle-archive": { href: "/zh-cn/media/levels/university", label: "分年龄层级：大学——是成了通过点，还是终点" },
  "3x3": { href: "/zh-cn/media/levels", label: "分年龄层级——梯子的全图" },
};
const LEVEL_DEFAULT_CN = { href: "/zh-cn/media/levels/exit", label: "分年龄层级：出口——58万人前方，有多少人" };
export function levelLinkForSlugCn(slug: string): { href: string; label: string } {
  return LEVEL_BY_SLUG_CN[slug] ?? LEVEL_DEFAULT_CN;
}

export function CompetitionsHomeCn() {
  const current = COMPETITIONS.filter((c) => c.tier !== "past").sort(bySort);
  const past = COMPETITIONS.filter((c) => c.tier === "past").sort(bySort);
  const months = MONTH_ORDER.filter((m) => current.some((c) => c.sort === m));
  const categories = Array.from(new Set(COMPETITIONS.map((c) => c.category)));
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>COMPETITIONS — OFFICIAL ROUTE MAP</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>赛事索引</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>把日本青训的“官方路径”，画成一张地图。</p>
          <p className={styles.heroLead}>
            以Basketball LIVE转播的赛事为骨架，把U12→U15→U18→职业与国家队这条日本青训的官方路径，排进同一份索引。成长现场不做比赛速报。我们做的是三件事：画出地图，描写赛事与赛事之间的“连接”，记录大平台转播到不了的空白。
          </p>
          <p className={styles.heroMeta}>
            转播范围与日程基于2027年1月1日时点的官方公开信息。未能确认的事项一律标注“未确认”，不用推测填补。每项赛事页面的末尾都附有出处。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>HOW TO READ</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>这份索引的读法</h2>
          <p className={styles.sectionLead}>
            每项赛事都标注了成长现场的报道等级。S＝旗舰报道（预告＋观赛报道＋数据总结），A＝定期报道（与日程联动的解读与数据），B＝仅索引收录（职业与国家队只作为“青训的出口”定位，不做比赛报道）。3x3不在Basketball LIVE的转播范围内，因此在本索引中明示为“无转播”的空白并予以收录。
          </p>
          <ul className={styles.list}>
            {COMPETITIONS.filter((c) => c.tier === "S").sort(bySort).map((c) => (
              <CompetitionRowCn key={c.id} c={c} />
            ))}
          </ul>
        </div>
      </section>

      {months.map((m) => (
        <section key={m} className={styles.section}>
          <div className={styles.wrap}>
            <p className={styles.sectionIndex}>{m.replace("-", " / ")}</p>
            <h2 className={`${styles.sectionTitle} ${styles.serif}`}>{monthLabelZh(m)}开始的赛事</h2>
            <ul className={styles.list}>
              {current.filter((c) => c.sort === m).map((c) => (
                <CompetitionRowCn key={c.id} c={c} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>BY CATEGORY</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>按类别查看</h2>
          {categories.map((cat) => (
            <div key={cat}>
              <p className={styles.sectionIndex} style={{ marginTop: 40 }}>{catZh(cat)}</p>
              <ul className={styles.list}>
                {COMPETITIONS.filter((c) => c.category === cat).sort(bySort).map((c) => (
                  <CompetitionRowCn key={c.id} c={c} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>ARCHIVE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>转播已结束或移交的赛事</h2>
          <p className={styles.sectionLead}>
            这些赛事曾由Basketball LIVE转播，现已结束或移交至其他平台。作为制度变化的记录保留。
          </p>
          <ul className={styles.list}>
            {past.map((c) => (
              <CompetitionRowCn key={c.id} c={c} />
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.wrap}>
          <h2 className={`${styles.bandTitle} ${styles.serif}`}>这张地图的用法</h2>
          <p className={styles.bandText}>
            这份索引，是“当前位置”专栏那把尺子的实测数据。从U12的到达点，到U15的两个顶点、U18的到达点，再到职业与国家队这个出口——我们希望考虑升学路径的家长与教练，能看着同一张地图对话。各国赛事体系的比较，在“世界青训图景”专栏中展开。
          </p>
          <Link className={styles.textLink} href="/zh-cn/media/position-01">
            当前位置①——用世界的尺度，衡量日本的青训 →
          </Link>
          <br />
          <Link className={styles.textLink} href="/zh-cn/media/levels">
            分年龄层级——梯子的全图（从U12到出口，附世界的尺子） →
          </Link>
        </div>
      </section>
    </div>
  );
}

export function CompetitionArticleCn({ competition: c }: { competition: Competition }) {
  const related = COMPETITIONS.filter((x) => x.category === c.category && x.id !== c.id).slice(0, 3);
  const isUnconfirmed = c.id === "UNCONFIRMED-U17DG";
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            赛事索引 / {catZh(c.category)} — {TIER_LABEL_ZH[c.tier]}
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>{c.nameZh}</h1>
          <p className={styles.articleMeta}>
            发行：{MEDIA_BRAND_CN}（运营：Riot Basketball Academy）／ 赛事数据基于2027年1月1日时点的官方公开信息
          </p>
          {isUnconfirmed ? (
            <p className={styles.disclosure}>
              未确认事项的明示：这项赛事的转播方在B.LEAGUE的发布中没有注明，截至2027年1月1日尚未得到确认。本页不对转播作任何断言。确认后将连同订正记录一并更新。
            </p>
          ) : null}
        </header>

        <div className={styles.body}>
          <h2>赛事概况</h2>
          <table>
            <tbody>
              <tr><th>主办</th><td>{organiserZh(c.organiser)}</td></tr>
              <tr><th>类别</th><td>{catZh(c.category)}／{c.sex}／{levelZh(c.level)}</td></tr>
              <tr><th>日程（2026-27）</th><td>{c.datesZh}</td></tr>
              <tr><th>会场</th><td>{c.venueZh}</td></tr>
              <tr><th>状态</th><td>{c.statusZh}</td></tr>
              <tr><th>成长现场的等级</th><td>{TIER_LABEL_ZH[c.tier]}</td></tr>
            </tbody>
          </table>

          <h2>它在路径上的位置</h2>
          <p>{c.positionZh}</p>

          {c.featureZh ? (
            <>
              <h2>特辑——成长现场的记录</h2>
              {c.featureZh.map(([kind, text], i) =>
                kind === "h" ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>
              )}
            </>
          ) : null}

          <h2>如何观看</h2>
          <p>
            Basketball LIVE的转播范围（2027年1月1日时点）：{c.coverageZh}。
            {c.tier === "blank"
              ? "这项赛事不在Basketball LIVE的转播范围内。成长现场将其作为“无转播”的空白记录下来，并希望成为其文字报道的承接者。"
              : c.tier === "past"
                ? "目前已不在Basketball LIVE转播（结束与移交的经过见“它在路径上的位置”）。"
                : "成长现场不持有影像。转播请以各官方服务的说明为准。"}
          </p>

          <h2>接着读</h2>
          <ul>
            <li>
              <Link href={levelLinkForSlugCn(c.slug).href}>{levelLinkForSlugCn(c.slug).label}</Link>
              （这项赛事所在年龄段的全景）
            </li>
            <li>
              <Link href="/zh-cn/media/competitions">赛事索引——官方路径地图</Link>
            </li>
            <li>
              <Link href="/zh-cn/media/position-01">当前位置①——用世界的尺度，衡量日本的青训</Link>
            </li>
            <li>
              <Link href="/zh-cn/media/nba-question">日本能培养出NBA球员吗——土壤与现状之间</Link>
            </li>
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/zh-cn/media/competitions/${r.slug}`}>{r.nameZh}</Link>（同一类别的赛事）
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            {c.sourcesZh.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p>
            转播范围与日程基于2027年1月1日时点的官方公开信息，之后可能变更。如发现错误，请联系订正窗口。订正将作为公开记录保留（编辑方针规则3，日文版）。
          </p>
        </div>
      </div>
    </article>
  );
}
