import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_ROMAJI } from "./ikusei-media";
import { MEDIA_BRAND_CN, MEDIA_TAGLINE_CN } from "./ikusei-media-cn";

/*
 * Simplified Chinese editions of the world / Asia desk, added 2027-01-01.
 * Rankings and results are FIBA official figures (confirmed 2027-01-01).
 * RBA's own ground in Asia is disclosed as RBA activity; no opponent team
 * names, venues, prices or solicitation appear in these pieces.
 * This file only ADDS components; existing files are untouched.
 */

const nextItemsCnWorld = [
  {
    key: "hub",
    cat: "媒体",
    title: `${MEDIA_BRAND_CN} 首页`,
    summary: "文章一览，以及本媒体关注的范围。",
    href: "/zh-cn/media",
  },
  {
    key: "position-01",
    cat: "数据专栏",
    title: "当前位置①——用世界的尺度，衡量日本的青训",
    summary: "58万人的地基，与655人的细。用数字而不是赞美，标出日本青训现在的位置。",
    href: "/zh-cn/media/position-01",
  },
  {
    key: "position-02",
    cat: "数据专栏",
    title: "当前位置②——大学篮球，成了“中转站”吗",
    summary: "651支球队与1.2万人。特别指定球员与选秀让“出口”的制度动了起来，而它的“量”却量不出来。",
    href: "/zh-cn/media/position-02",
  },
  {
    key: "position-03",
    cat: "数据专栏",
    title: "当前位置③——U12的地基，还没有被数清",
    summary: "47个县里，公布U12注册数的只有5个县。地基的大小，在县这一层量不出来。",
    href: "/zh-cn/media/position-03",
  },
  {
    key: "position-04",
    cat: "数据专栏",
    title: "当前位置④——比赛变多了，县预选赛却没有直播",
    summary: "联赛化推进到约30个县。全国大赛全场直播，县预选赛的直播告知却是零。",
    href: "/zh-cn/media/position-04",
  },
  {
    key: "prefecture-01",
    cat: "各县迷你篮球事情",
    title: "各县迷你篮球事情① 静冈县——每年都公布注册数的县",
    summary: "213支球队、4,390人。减少的年份，也把数字和上一年并排公布。",
    href: "/zh-cn/media/prefecture-01",
  },
  {
    key: "prefecture-02",
    cat: "各县迷你篮球事情",
    title: "各县迷你篮球事情② 新泻县——“一年减少90支球队”这个数字",
    summary: "256支到166支。两个数字都是4月上旬的加盟数。这个留保，要和数字一起读。",
    href: "/zh-cn/media/prefecture-02",
  },
  {
    key: "nba-question",
    cat: "特辑",
    title: "日本能培养出NBA球员吗——土壤与现状之间",
    summary: "用土壤与顶点的数字，回答海外读者问得最多的这个问题。",
    href: "/zh-cn/media/nba-question",
  },
  {
    key: "world",
    cat: "世界·亚洲",
    title: "世界·亚洲 桌面",
    summary: "青年世界排名、亚洲的成绩单，以及RBA在亚洲的一线。世界与亚洲专栏的入口。",
    href: "/zh-cn/media/world",
  },
  {
    key: "world-position",
    cat: "世界·亚洲",
    title: "世界中的日本——青年世界排名与亚洲的成绩单",
    summary: "青年男子第29位、女子第6位。U16、U18亚洲杯的名次。用FIBA的数字，标出日本在世界与亚洲的位置。",
    href: "/zh-cn/media/world-position",
  },
  {
    key: "world-taiwan",
    cat: "世界青训图景",
    title: "世界青训图景① 台湾——学校联赛能坐满体育馆的地方",
    summary: "与日本结构最接近的国家。体育班、教练执照与升学优待——学校内部专业化的完成形态。",
    href: "/zh-cn/media/world-taiwan",
  },
  {
    key: "world-germany",
    cat: "世界青训图景",
    title: "世界青训图景② 德国——不是学校，而是俱乐部在培养",
    summary: "28.8万名会员、2,123个俱乐部。由俱乐部培养人的国家，如何担保入口的宽度与教学的质量。",
    href: "/zh-cn/media/world-germany",
  },
  {
    key: "world-korea",
    cat: "世界青训图景",
    title: "世界青训图景③ 韩国——学校型未变，先一步经历了向社区转移的邻国",
    summary: "学校社团的结构与日本相近，向社区俱乐部的转移却先走了一步。读日本转移讨论的先例。",
    href: "/zh-cn/media/world-korea",
  },
  {
    key: "world-malaysia",
    cat: "现场篇",
    title: "现场篇 马来西亚——在槟城的体育馆里持续的教学往返",
    summary: "槟城与吉隆坡的多次临床教学，2026年12月与槟城州女子队的联合集训。RBA在马来西亚的一线记录。",
    href: "/zh-cn/media/world-malaysia",
  },
  {
    key: "world-china",
    cat: "世界青训图景",
    title: "世界青训图景④ 中国——体校与学院并行的巨大青训圈",
    summary: "2027年2月，深圳的青少年球队来日本交流。体校与民间学院并行的青训圈，与日本的接点。",
    href: "/zh-cn/media/world-china",
  },
  {
    key: "competitions",
    cat: "赛事索引",
    title: "赛事索引——日本青训的官方路径地图",
    summary: "以Basketball LIVE的转播赛事为骨架，描写U12→U15→U18→职业与国家队的连接。",
    href: "/zh-cn/media/competitions",
  },
  {
    key: "levels",
    cat: "分年龄层级",
    title: "分年龄层级——梯子的全图",
    summary: "从U12到出口，把全部层级的日本数字与世界相对位置并排放置的索引。",
    href: "/zh-cn/media/levels",
  },
  {
    key: "interviews",
    cat: "教练访谈",
    title: "教练访谈——向立场不同的4位教练提问",
    summary: "公立初中的社团顾问、B联赛青训队主教练、社区俱乐部代表、高中教练。问的不是正确答案，而是判断与约束。采访准备中。",
    href: "/zh-cn/media/interviews",
  },
] as const;

export function MediaNextNavCnWorld({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>CONTINUE</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>接着读</h2>
        <ul className={styles.list}>
          {nextItemsCnWorld
            .filter((n) => n.key !== current)
            .map((n) => (
              <li key={n.key} className={styles.item}>
                <span className={styles.itemCat}>{n.cat}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={n.href}>{n.title}</Link>
                  </h3>
                  <p className={styles.itemSummary}>{n.summary}</p>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

function ArticleHeadCn({
  kicker,
  title,
  seriesNote,
}: {
  kicker: string;
  title: string;
  seriesNote?: string;
}) {
  return (
    <header className={styles.articleHero}>
      <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
        {kicker}
      </p>
      <h1 className={`${styles.articleTitle} ${styles.serif}`}>{title}</h1>
      <p className={styles.articleMeta}>
        发行：{MEDIA_BRAND_CN}（运营：Riot Basketball Academy）／ 2027年1月
        <br />
        文中数字全部标注出处，并区分了出处的性质（一手资料／二手汇总）。
        {seriesNote ? (
          <>
            <br />
            {seriesNote}
          </>
        ) : null}
      </p>
      <p className={styles.disclosure}>
        披露：本文为RBA运营的媒体「{MEDIA_BRAND_CN}」的文章。编辑方针已在「
        <Link href="/ja/media/about">关于本媒体</Link>」（日文版）中公开。
      </p>
    </header>
  );
}

/*
 * World / Asia desk hub, Simplified Chinese edition.
 */
export function MediaWorldHubCn() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{MEDIA_BRAND_ROMAJI} — WORLD / ASIA DESK</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>世界·亚洲</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>{MEDIA_TAGLINE_CN}</p>
          <p className={styles.heroLead}>
            衡量日本的青训，需要世界与亚洲的尺度。这个桌面汇总三样东西：FIBA的青年世界排名、亚洲大赛的成绩单，以及运营方RBA自己在亚洲一线的活动记录。排名与成绩只用FIBA官方的数字；一线的记录，只写RBA实际做过的事。
          </p>
          <p className={styles.heroMeta}>
            运营：Riot Basketball Academy（RBA，仙台）。其他语言版本：
            <Link href="/ja/media/world">日本語</Link>／
            <Link href="/zh-tw/media">繁體中文</Link>／
            <Link href="/ko/media/world">한국어</Link>
          </p>
        </div>
      </header>

      <section className={styles.dataDesk}>
        <div className={styles.wrap}>
          <div className={styles.dataHead}>
            <span className={styles.dataHeadEn}>YOUTH WORLD RANKINGS</span>
            <span className={styles.dataHeadJa}>青年世界排名中的日本（FIBA官方）</span>
          </div>
          <div className={styles.dataGrid}>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>男子 第29位</p>
              <p className={styles.dataLabel}>青年男子世界排名／439.5分（亚洲·大洋洲第6位）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>女子 第6位</p>
              <p className={styles.dataLabel}>青年女子世界排名／658.2分（地区第2位）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>男子 第22位</p>
              <p className={styles.dataLabel}>成年男子世界排名／573.9分（地区第2位）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>女子 第9位</p>
              <p className={styles.dataLabel}>成年女子世界排名／572.9分（地区第3位）</p>
            </div>
          </div>
          <p className={styles.dataNote}>
            出处：FIBA官方世界排名（2027年1月1日确认）。青年男子的前列为美国835.5分、西班牙742.2分、法国706.3分、澳大利亚691.0分、土耳其683.4分；青年女子为美国781.0分、西班牙756.3分、澳大利亚714.2分、加拿大714.0分、法国712.0分。读法见「
            <Link href="/zh-cn/media/world-position">世界中的日本</Link>」。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>POSITION</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>先读这一篇——位置</h2>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>数据专栏</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-position">世界中的日本——青年世界排名与亚洲的成绩单</Link>
                </h3>
                <p className={styles.itemSummary}>
                  青年女子第6位，青年男子第29位。U16、U18亚洲杯的名次，U19世界杯第8位这个历史最好成绩。把日本在世界与亚洲的位置，用FIBA的数字并排摆出来。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WORLD DESK</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>世界青训图景</h2>
          <p className={styles.sectionLead}>
            用同一套项目——地基、路径、学校与俱乐部的平衡、家庭的负担、出口——逐国记录各国的青训图景。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>第1回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-taiwan">台湾——学校联赛能坐满体育馆的地方</Link>
                </h3>
                <p className={styles.itemSummary}>
                  与日本结构最接近的国家。体育班把专任教练与训练上限写入法规，学校联赛的教练被要求持有执照。学校内部专业化的完成形态。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第2回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-germany">德国——不是学校，而是俱乐部在培养</Link>
                </h3>
                <p className={styles.itemSummary}>
                  地基是2,123个由志愿者撑起的俱乐部。入口的宽度由俱乐部的数量担保，质量由资格制度担保——与日本正好相反的分工。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第3回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-korea">韩国——学校型未变，先一步经历了向社区转移的邻国</Link>
                </h3>
                <p className={styles.itemSummary}>
                  学校社团的结构与日本相近，向社区俱乐部的转移却先走了一步。RBA的韩国临床教学定于2027年在首尔／京畿一带举行，日期与场馆正在安排。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第4回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-china">中国——体校与学院并行的巨大青训圈</Link>
                </h3>
                <p className={styles.itemSummary}>
                  2027年2月11日到16日，深圳的青少年球队来日本交流（已定）。体校与民间学院并行的青训圈，与日本的接点在哪里。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>FROM THE FLOOR — ASIA</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>亚洲的一线——RBA实际在做的地方</h2>
          <p className={styles.sectionLead}>
            这个媒体的运营方RBA，在亚洲有实际的教学往返。这里记录的，是RBA自己的活动，不是他国的制度介绍。台湾篇在「世界青训图景」里，马来西亚篇在这里。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>台湾</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-taiwan">台湾——学校联赛能坐满体育馆的地方</Link>
                </h3>
                <p className={styles.itemSummary}>
                  RBA与台湾的SPARTANS是合作伙伴。2026年12月的冲绳集训，迎来了台湾的青少年球队。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>马来西亚</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-malaysia">马来西亚——在槟城的体育馆里持续的教学往返</Link>
                </h3>
                <p className={styles.itemSummary}>
                  槟城与吉隆坡的多次临床教学，2026年12月与槟城州女子队的联合集训，以及对U15女子的持续支援。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
          </ul>
        </div>
      </section>

      <MediaNextNavCnWorld current="world" />
    </div>
  );
}

/*
 * World position — Japan in the FIBA youth rankings and the Asian results
 * sheet. All figures FIBA official, confirmed 2027-01-01; the 2022 U18
 * result is a secondary source and is flagged as such in the text.
 */
export function MediaWorldPositionCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="世界·亚洲 / WORLD POSITION"
          title="世界中的日本——青年世界排名与亚洲的成绩单"
          seriesNote="「世界·亚洲」桌面：用FIBA官方的数字，标出日本在世界与亚洲的位置。"
        />

        <div className={styles.body}>
          <p>
            日本的青训，在世界上站在哪里。先把FIBA的排名摆出来。青年女子第6位，青年男子第29位。同一个国家，两个年龄段的评价，差了23位。这个落差，是这篇文章的出发点。
          </p>

          <h2>青年世界排名——女子第6位，男子第29位</h2>
          <p>
            青年男子，日本第29位，439.5分，在亚洲·大洋洲地区排第6位。前列是美国835.5分、西班牙742.2分、法国706.3分、澳大利亚691.0分、土耳其683.4分（FIBA官方世界排名）。
          </p>
          <p>
            青年女子，日本第6位，658.2分，地区第2位。前列是美国781.0分、西班牙756.3分、澳大利亚714.2分、加拿大714.0分、法国712.0分（FIBA官方世界排名）。
          </p>
          <div className={styles.statGrid} role="group" aria-label="本文的主要数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>第29位</p>
              <p className={styles.statLabel}>青年男子世界排名（439.5分／地区第6位）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>第6位</p>
              <p className={styles.statLabel}>青年女子世界排名（658.2分／地区第2位）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>第22位</p>
              <p className={styles.statLabel}>成年男子世界排名（573.9分／地区第2位）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>第9位</p>
              <p className={styles.statLabel}>成年女子世界排名（572.9分／地区第3位）</p>
            </div>
          </div>
          <p className={styles.statNote}>出处见文末出处栏。</p>
          <p>
            成年一侧，男子第22位（573.9分，地区第2位），女子第9位（572.9分，地区第3位）。女子从青年到成年，都站在世界前十的边缘；男子在青年阶段的位置，比成年阶段还要低。日本男子的代表队，是靠成年之后继续成长，才走到第22位的。
          </p>

          <h2>亚洲的成绩单——U16与U18</h2>
          <p>
            看亚洲杯的名次。U16亚洲杯2025，男子日本第4位（澳大利亚第1位、中国第2位、新西兰第3位）；女子日本第3位，最有价值球员是竹内美亚（澳大利亚第1位、中国第4位）（FIBA官方）。
          </p>
          <p>
            U18亚洲杯，男子2026年日本第5位（澳大利亚第1位、中国第2位、新西兰第3位、韩国第4位）；2024年日本是第7位。2022年，韩国夺冠、日本第2位（这一届的名次为二手资料，出处性质与FIBA官方公布不同，读的时候请留意）。
          </p>
          <p>
            U18女子亚洲杯2026，日本第2位。决赛82比83，一分之差负于澳大利亚；竹内拿下最有价值球员。中国第3位，韩国第4位。2024年在深圳举行的那一届，日本第3位，中国第2位，韩国第4位，澳大利亚第1位（FIBA官方）。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>女子站在决赛的地板上，男子还在追赶亚洲的前四。</p>
          <p>
            世界大赛的单届成绩，还有两个点。U19世界杯2023，男子日本第8位，是历史最好成绩。U17女子世界杯2024，日本第6位（FIBA官方）。点是点，但点的位置在往上移。
          </p>

          <h2>地基与出口，放在一起看</h2>
          <p>
            日本的地基，是JBA注册球员约58万人（2024年度，JBA官方资料）。出口一侧，历史上进入NBA的日本球员一共4人。2025-26赛季开幕名单上，国际球员135人、来自43个国家和地区：加拿大23人、法国19人、澳大利亚13人、德国7人、塞尔维亚6人，日本是1人，八村垒（NBA公布）。
          </p>
          <p>
            58万人的地基，与出口的1人。青年女子的第6位说明，这套结构不是培养不出高水平的球员；青年男子的第29位说明，男子的培养还没有稳定地接到世界的高度上。排名不是结论，是下一次测量的起点。这个桌面会继续用同一套数字追下去。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              青年男子世界排名（日本第29位／439.5分）：FIBA官方世界排名（男子青年）
              https://www.fiba.basketball/en/ranking/boys
            </li>
            <li>
              青年女子世界排名（日本第6位／658.2分）：FIBA官方世界排名（女子青年）
              https://www.fiba.basketball/en/ranking/girls
            </li>
            <li>
              成年男子世界排名（日本第22位／573.9分）：FIBA官方世界排名（男子）
              https://www.fiba.basketball/en/ranking/men
            </li>
            <li>
              成年女子世界排名（日本第9位／572.9分）：FIBA官方世界排名（女子）
              https://www.fiba.basketball/en/ranking/women
            </li>
            <li>U16亚洲杯2025的名次与最有价值球员（竹内美亚）：FIBA官方赛事报道（2027年1月1日确认）</li>
            <li>U18亚洲杯2026（男子）、U18女子亚洲杯2026的名次与最有价值球员：FIBA官方赛事报道（2027年1月1日确认）</li>
            <li>U18亚洲杯2022（韩国夺冠、日本第2位）：二手资料。FIBA官方的一手公布未在本文确认，出处性质与上列各届不同</li>
            <li>U19世界杯2023男子第8位、U17女子世界杯2024第6位：FIBA官方赛事记录</li>
            <li>JBA注册球员约58万人（2024年度）：日本篮球协会官方资料。与「当前位置①」的出处表相同</li>
            <li>NBA国际球员数（2025-26赛季开幕名单135人／43个国家和地区）与日本球员人数：NBA公布。历史上进入NBA的日本球员共4人</li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/world-position">日文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">韩文（世界·亚洲窗口）</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="world-position" />
    </article>
  );
}

/*
 * World desk profile #3 — Korea. Framing: a school-based structure close
 * to Japan's, whose shift toward community clubs ran ahead — a precedent
 * for Japan's regional-transition debate. RBA's 2027 Seoul/Gyeonggi clinic
 * is stated as decided, with dates and venue still being arranged.
 */
export function MediaWorldKoreaCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="世界青训图景 / WORLD 03 — KOREA"
          title="世界青训图景③ 韩国——学校型未变，先一步经历了向社区转移的邻国"
          seriesNote="连载「世界青训图景」：用同一套项目，逐国记录各国的青训图景。"
        />

        <div className={styles.body}>
          <p>
            韩国的青训，和日本一样，是学校型的。孩子在学校的球队里长大，升学与比赛连在一起。结构相近的邻国，在一件事上先走了一步：社团活动向社区转移。
          </p>
          <p>
            日本现在讨论的，是学校社团的承接方往哪里放。韩国的学校型结构没有变，但社区俱乐部这一层先厚了起来，转移的摩擦也先在那里出现过。读韩国，是为了给日本的讨论找一个已经走过的先例。
          </p>

          <h2>成绩单上的韩国</h2>
          <p>
            先看数字。U18亚洲杯，韩国2022年夺冠，日本第2位（这一届的名次为二手资料）。2026年，韩国第4位，日本第5位（FIBA官方）。U18女子亚洲杯2026，韩国第4位；2024年也是第4位（FIBA官方）。
          </p>
          <p>
            在亚洲的青年层级，韩国是日本每届都要正面碰上的对手。两国的学校型结构，在同一个赛场上互相量了多年。
          </p>

          <h2>先走一步的，是承接方</h2>
          <p>
            韩国与日本的差别，不在学校一侧，而在学校之外。社区俱乐部的层，在韩国先成形，学校社团向社区转移的讨论与摩擦，也比日本先发生。
          </p>
          <p>
            日本的转移讨论里，常被问到的是三件事：由谁来教，费用由谁承担，孩子的安全与保险怎么处理。这些问题，韩国在社区俱乐部先行扩大的过程里，已经以具体的形态出现过。答案不能原样搬过来，但问题出现的顺序，是可以先读的。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>结构相近的国家先走过的路，问题出现的顺序是可以先读的。</p>

          <h2>RBA与韩国——2027年，首尔／京畿</h2>
          <p>
            披露一件事：RBA在韩国的临床教学，已经定在2027年举行，地点在首尔／京畿一带，日期与场馆正在安排。定了的部分只有这些，本文不写尚未确定的内容。
          </p>
          <p>
            去韩国教，同时也是去学。日本正在讨论的转移，韩国的现场先经历过一部分。站在对方的体育馆里教日本的孩子与当地的孩子，再把看到的承接方的形态带回来——这是这篇连载里，韩国篇的位置。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>U18亚洲杯2026（韩国第4位、日本第5位）、U18女子亚洲杯2026与2024（韩国第4位）：FIBA官方赛事报道（2027年1月1日确认）</li>
            <li>U18亚洲杯2022（韩国夺冠、日本第2位）：二手资料。FIBA官方的一手公布未在本文确认</li>
            <li>青年世界排名：FIBA官方世界排名 https://www.fiba.basketball/en/ranking/boys ／ https://www.fiba.basketball/en/ranking/girls</li>
            <li>RBA韩国临床教学（2027年、首尔／京畿一带、日期与场馆安排中）：RBA自身公布。属运营方的活动披露</li>
          </ol>
          <h2 className={styles.serif}>没能确认的事项（未写入正文）</h2>
          <ul>
            <li>韩国篮球协会的注册球员总数：本文未取得可确认的一手公布，因此正文不写韩国的地基数字</li>
          </ul>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/world-korea">日文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">韩文（世界·亚洲窗口）</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="world-korea" />
    </article>
  );
}

/*
 * Field piece — Malaysia. RBA's own ground: repeated clinics in Penang and
 * Kuala Lumpur, the December 2026 joint camp with the Penang state girls'
 * team, and continuing U15 girls support. Registration totals are stated
 * as unverified, in the text.
 */
export function MediaWorldMalaysiaCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="现场篇 / FIELD — MALAYSIA"
          title="现场篇 马来西亚——在槟城的体育馆里持续的教学往返"
          seriesNote="「现场篇」：记录运营方RBA自己在一线做过的事。制度介绍与活动记录，在文中分开写。"
        />

        <div className={styles.body}>
          <p>
            马来西亚这一篇，不介绍制度。写的是RBA自己去过的地方。槟城与吉隆坡，RBA已经去做过很多次临床教学。那不是一次性的访问，是来回了很多趟的往返。
          </p>

          <h2>2026年12月——与槟城州女子队的联合集训</h2>
          <p>
            2026年12月，RBA与槟城州的女子队办了一期联合集训，当地的教练也在场。日本的教练与马来西亚的教练，站在同一块地板上，教同一批孩子。这种形态的集训，靠的不是一次邀请，而是前面很多次往返攒下的关系。
          </p>
          <p>
            对槟城U15女子的支援还在继续。内容是给一线带队的材料：教练用的指导手册、球探视角的记录材料、3x3的资料。人在日本的时候，能递过去的是这些具体的材料，而不是口号。
          </p>

          <h2>一位马来西亚作者，写过日本的后卫</h2>
          <p>
            马来西亚一侧，也有人在看日本。The Jordan Letters的作者Jordan Yap，写过一篇分析日本后卫培养的文章，写河村勇辉这一代后卫是怎么练出来的。日本的青训被亚洲的写作者当作分析对象，这件事本身，值得记下来。
          </p>
          <p>
            本媒体「当前位置①」里用到的2023年世界杯日本队平均身高192厘米，也是出自他的统计（单一出处）。出处在文末标明。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>往返的次数，就是关系的厚度。</p>

          <h2>还没有定下来的事，与没有确认的数字</h2>
          <p>
            2027年3月在马来西亚北部办一期集训的想法，正在讨论。一行就够了：未定。定了的部分，本文会另行记录。
          </p>
          <p>
            数字方面，先说清楚：马来西亚的篮球注册总数，本文没有确认到可引用的一手公布。所以这一篇不写马来西亚的地基数字。没有确认的数字，不用推测填上——这是本媒体的规矩，写自己的现场时也一样。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>RBA在槟城／吉隆坡的临床教学、2026年12月与槟城州女子队的联合集训、U15女子支援：RBA自身活动记录。属运营方的活动披露</li>
            <li>
              The Jordan Letters 对日本后卫培养的分析（Jordan Yap）：
              https://www.jordanyap.com/japan-guard-development-kawamura-tanaka/
            </li>
            <li>2023年世界杯日本队平均身高192厘米：The Jordan Letters的统计（单一出处）。经由RBA《日本青少年篮球发展白皮书 2027》注2</li>
            <li>2027年3月马来西亚北部集训：讨论中，未定。RBA自身公布</li>
          </ol>
          <h2 className={styles.serif}>没能确认的事项（未写入正文）</h2>
          <ul>
            <li>马来西亚的篮球注册球员总数（无可确认的一手公布）</li>
          </ul>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/world-malaysia">日文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">韩文（世界·亚洲窗口）</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="world-malaysia" />
    </article>
  );
}

/*
 * World desk profile #4 — China. A huge development circle where sports
 * schools and private academies run in parallel. The February 2027 Shenzhen
 * youth visit is stated as decided, with no opponent or venue names.
 * Registration totals are stated as unverified, in the text.
 */
export function MediaWorldChinaCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="世界青训图景 / WORLD 04 — CHINA"
          title="世界青训图景④ 中国——体校与学院并行的巨大青训圈"
          seriesNote="连载「世界青训图景」：用同一套项目，逐国记录各国的青训图景。"
        />

        <div className={styles.body}>
          <p>
            中国的青训圈，有两条并行的线。一条是体校的线，从地方到省队、国家队梯队；一条是民间学院与俱乐部的线，面向普通家庭招生。两条线同时存在，规模都很大。这是读中国青训的出发点。
          </p>

          <h2>成绩单上的中国</h2>
          <p>
            U16亚洲杯2025，中国男子第2位，女子第4位。U18亚洲杯2026，男子中国第2位。U18女子亚洲杯2026，中国第3位；2024年在深圳举行的那一届，中国第2位（以上均为FIBA官方）。
          </p>
          <p>
            个人的数字，有一个绕不过去。张子瑜，身高2.20米（FIBA官方，个人数据）。这个身高出现在青训年龄段的赛场上，本身就是中国青训圈规模的一个侧面：基数足够大时，极端的个体会被送到赛场上来。
          </p>
          <div className={styles.statGrid} role="group" aria-label="本文的主要数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>男子第2位</p>
              <p className={styles.statLabel}>U18亚洲杯2026的中国（澳大利亚第1位）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>女子第3位</p>
              <p className={styles.statLabel}>U18女子亚洲杯2026的中国（澳大利亚第1位、日本第2位）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>2.20米</p>
              <p className={styles.statLabel}>张子瑜的身高（FIBA官方，个人数据）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>约58万人</p>
              <p className={styles.statLabel}>日本的JBA注册球员（2024年度）——对照一侧的数字</p>
            </div>
          </div>
          <p className={styles.statNote}>出处见文末出处栏。中国的注册总数未确认，见正文。</p>

          <h2>注册总数，没有确认</h2>
          <p>
            先把规矩说在前面：中国的篮球注册球员总数，本文没有确认到可引用的一手公布。所以这一篇不写中国的地基总数。日本一侧有JBA的约58万人（2024年度）可以对照，但对照的另一侧是空的，就把空着这件事写出来。
          </p>
          <p>
            能确认的是结构。体校的线负责把顶尖的孩子往上送，学院的线负责让更多的孩子开始打球。两条线的接合部在哪里，孩子在哪一段从一条线换到另一条线——这是接下来要逐段看的。
          </p>

          <h2>接点——2027年2月，深圳的球队来日本</h2>
          <p>
            披露一件事：2027年2月11日到16日，深圳的一支青少年球队来日本交流，已经定下来了。对手的球队名与场馆，本文不写。能写的是日期与这件事本身：中国的青训圈与日本的青训，在地板上直接碰面。
          </p>
          <p>
            给中国读者准备的材料，已经先放在这个网站上了。RBA的《日本青少年篮球发展白皮书 2027》（PDF）把日本的注册统计、路径结构与制度，用中文写成了一册，本媒体多篇文章的数字出自它。先把日本的数字交到对方手里，再谈交流的场上内容，顺序是这样的。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>先把数字交出去，再在地板上碰面。</p>
          <p>
            还有一个方向，正在搭建：教练对教练的学习。中国的学院教练与日本的青训教练，用同一套训练材料互相看对方的现场。这个方向刚刚起步，成形之后再写。本文不写尚未成形的安排。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>U16亚洲杯2025、U18亚洲杯2026、U18女子亚洲杯2026与2024的名次：FIBA官方赛事报道（2027年1月1日确认）</li>
            <li>张子瑜的身高2.20米：FIBA官方（个人数据）</li>
            <li>
              青年世界排名：FIBA官方世界排名
              https://www.fiba.basketball/en/ranking/boys ／ https://www.fiba.basketball/en/ranking/girls
            </li>
            <li>JBA注册球员约58万人（2024年度）：日本篮球协会官方资料。与「当前位置①」的出处表相同</li>
            <li>深圳青少年球队2027年2月11日到16日来日交流（已定）：RBA自身公布。属运营方的活动披露；对手与场馆不在本文范围内</li>
            <li>《日本青少年篮球发展白皮书 2027》：RBA发布，PDF在本网站公开（/downloads/japan-youth-basketball-whitepaper-2027-cn.pdf）</li>
            <li>德国一侧的对照数字（DBB会员288,444人／2,123个俱乐部）：见「世界青训图景② 德国」的出处表</li>
          </ol>
          <h2 className={styles.serif}>没能确认的事项（未写入正文）</h2>
          <ul>
            <li>中国的篮球注册球员总数（无可确认的一手公布）</li>
          </ul>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/world-china">日文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">韩文（世界·亚洲窗口）</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="world-china" />
    </article>
  );
}
