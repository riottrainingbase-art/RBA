import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_ROMAJI } from "./ikusei-media";

/*
 * Chinese (Simplified) edition of the media 「育つ現場」 — brand name in
 * Chinese is 「成长现场」, decided 2027-01-01 (BRAND.md / NAMING.md in
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/).
 * Full-parity editions: every article below carries the complete text, data
 * and source list of its Japanese original — not a summary.
 * Text sources of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/*_CN.md
 */
export const MEDIA_BRAND_CN = "成长现场";
export const MEDIA_TAGLINE_CN = "胜负之前，先看成长。";
export const MEDIA_DESCRIBE_CN = "以数据和一线的声音，追踪篮球的青训。";

const pillarsCn = [
  {
    num: "PILLAR 01",
    title: "青训数据与升学路径",
    text: "注册统计、升学路径的结构、制度的变化。所有数字都标注出处，逐篇积累——这是本媒体的地基，也是我们希望最常被引用的资产。",
  },
  {
    num: "PILLAR 02",
    title: "教练访谈",
    text: "学校、俱乐部、B联赛青训队、篮球学院。向处境不同的教练，问他们的判断与约束。受访者不限于RBA相关人员。",
  },
  {
    num: "PILLAR 03",
    title: "赛事记录",
    text: "记录青训年龄段的比赛，不只记名次，更记“在场上看到了什么”。与主办方合作的官方记录，也会留在这里。",
  },
  {
    num: "PILLAR 04",
    title: "给家长的解读",
    text: "升学路径、费用、社团活动向社区转移、伤病与成长。把家庭做判断所需的信息，不煽动、不夸大，连同数字一起送到。",
  },
] as const;

const nextItemsCn = [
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
    key: "nba-question",
    cat: "特辑",
    title: "日本能培养出NBA球员吗——土壤与现状之间",
    summary: "用土壤与顶点的数字，回答海外读者问得最多的这个问题。",
    href: "/zh-cn/media/nba-question",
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
    key: "position-03",
    cat: "数据专栏",
    title: "当前位置③——U12的地基，还没有被数清",
    summary: "47个都道府县全部查过。公布U12注册数的只有5个县，提到向社区转移的是0个县。",
    href: "/zh-cn/media/position-03",
  },
  {
    key: "position-04",
    cat: "数据专栏",
    title: "当前位置④——比赛变多了，县预选赛却没有直播",
    summary: "U12联赛已扩展到约30个县，县预选赛的直播预告却是零。在转播的，是地方自己。",
    href: "/zh-cn/media/position-04",
  },
  {
    key: "prefecture-01",
    cat: "各县迷你篮球事情",
    title: "静冈县——每年都公布注册数的县",
    summary: "213支球队、4,390人。连上一年的数字都摆在同一张表上的县，在47个县中格外显眼。",
    href: "/zh-cn/media/prefecture-01",
  },
  {
    key: "prefecture-02",
    cat: "各县迷你篮球事情",
    title: "新潟县——“一年减少90支球队”这个数字",
    summary: "从256支到166支。只是，两边都是4月上旬的数字。连这层保留的读法，一起写了下来。",
    href: "/zh-cn/media/prefecture-02",
  },
  {
    key: "world",
    cat: "世界·亚洲",
    title: "世界与亚洲——从世界的一侧看日本的青训",
    summary: "把日本在世界排名中的位置与亚洲的现场并排放置的窗口。先用数字标出位置，再逐国读结构。",
    href: "/zh-cn/media/world",
  },
  {
    key: "world-position",
    cat: "世界·亚洲",
    title: "世界中的日本——青年世界排名与亚洲的成绩单",
    summary: "青年世界排名男子第29位、女子第6位。与亚洲杯的成绩单并排看，男女的位置完全不同。",
    href: "/zh-cn/media/world-position",
  },
  {
    key: "world-korea",
    cat: "世界青训图景",
    title: "世界青训图景③ 韩国——学校型未变，先一步经历了向社区转移的邻国",
    summary: "与日本结构最接近的邻国。2022年U18亚洲杯决赛的对手，也是日本向社区转移讨论的先行样本。",
    href: "/zh-cn/media/world-korea",
  },
  {
    key: "world-malaysia",
    cat: "世界青训图景·现场篇",
    title: "马来西亚——在槟城的体育馆里持续的教学往返",
    summary: "在槟城与吉隆坡持续多年的训练营，以及与州代表女队的联合集训。数字之前，是RBA真正站过的现场记录。",
    href: "/zh-cn/media/world-malaysia",
  },
  {
    key: "world-china",
    cat: "世界青训图景",
    title: "世界青训图景④ 中国——体校与学院并行的巨大青训圈",
    summary: "在亚洲杯上始终站在日本前面的国家。2027年2月，深圳的青少年球队将来日交流。",
    href: "/zh-cn/media/world-china",
  },
] as const;

export function MediaNextNavCn({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>CONTINUE</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>接着读</h2>
        <ul className={styles.list}>
          {nextItemsCn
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

export function MediaHomeCn() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{MEDIA_BRAND_ROMAJI} — YOUTH BASKETBALL DEVELOPMENT MEDIA</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>{MEDIA_BRAND_CN}</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>{MEDIA_TAGLINE_CN}</p>
          <p className={styles.heroLead}>
            专门追踪日本篮球“青训”的媒体。学校社团、社区俱乐部、B联赛的青训队、篮球学院——孩子成长的地方不止一处。我们跨越这些场所，用数据和一线教练的声音，把它们记录下来。
          </p>
          <p className={styles.heroMeta}>
            读者是正在考虑升学路径的家长，和站在教学一线的教练。运营：Riot Basketball Academy（RBA，仙台）。本媒体由RBA运营。运营方的披露与编辑规则，已先行公开。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>START HERE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>先读这两篇——日本青训的现状</h2>
          <p className={styles.sectionLead}>
            第一次读的读者，从这里开始。用数据与制度，画出日本青训的结构，以及它在世界上的位置。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>数据专栏</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/position-01">当前位置①——用世界的尺度，衡量日本的青训</Link>
                </h3>
                <p className={styles.itemSummary}>
                  58万人的地基，与B联赛青训队、俱乐部一侧仅655人的细。用数字而不是赞美，标出日本青训现在的位置——连载的第一篇。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>数据专栏</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/position-02">当前位置②——大学篮球，成了“中转站”吗</Link>
                </h3>
                <p className={styles.itemSummary}>
                  连载「当前位置」的第2回，是梯子正中间的一层。注册651支球队与1.2万人，特别指定球员与B.LEAGUE选秀。制度正在成为中转站，而那个“量”却量不出来。这两面都写。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>数据专栏</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/position-03">当前位置③——U12的地基，还没有被数清</Link>
                </h3>
                <p className={styles.itemSummary}>
                  47个都道府县的协会网站全部查过。公布U12注册数的只有5个县，提到向社区转移的是0个县。写的是还没有被数清的地基。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>数据专栏</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/position-04">当前位置④——比赛变多了，县预选赛却没有直播</Link>
                </h3>
                <p className={styles.itemSummary}>
                  U12联赛已扩展到约30个县。全国大会144场比赛全部直播，县预选赛的直播预告却是零。在转播的，是地方自己。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>各县迷你篮球事情</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/prefecture-01">静冈县——每年都公布注册数的县</Link>
                </h3>
                <p className={styles.itemSummary}>
                  213支球队、4,390人。连上一年的数字都摆在同一张表上的县，在47个县中格外显眼。新连载「各县迷你篮球事情」的第1回。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>各县迷你篮球事情</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/prefecture-02">新潟县——“一年减少90支球队”这个数字</Link>
                </h3>
                <p className={styles.itemSummary}>
                  从256支到166支。只是，两边都是4月上旬的数字。连这层保留该怎么读，一起写了下来。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>特辑</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/nba-question">日本能培养出NBA球员吗——土壤与现状之间</Link>
                </h3>
                <p className={styles.itemSummary}>
                  这是海外教练与家长问得最多的一个问题。我们把土壤的数字与顶点的数字并排摆出来回答。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>白皮书</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <a href="/downloads/japan-youth-basketball-whitepaper-2027-cn.pdf">日本青少年篮球发展白皮书 2027（PDF）</a>
                </h3>
                <p className={styles.itemSummary}>
                  本媒体的数据底册。注册统计、路径结构与制度，均标注出处。上面两篇文章的数字，也出自这份白皮书。
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WORLD DESK</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>世界青训图景</h2>
          <p className={styles.sectionLead}>
            衡量日本，需要先有世界的尺度。这个连载用同一套项目——地基、路径、学校与俱乐部的平衡、家庭的负担、出口——逐国记录各国的青训图景。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>窗口</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world">世界与亚洲——从世界的一侧看日本的青训</Link>
                </h3>
                <p className={styles.itemSummary}>
                  把日本在世界排名中的位置与亚洲的现场汇总在一处的窗口。先用数字标出位置，再并排放置各国的结构与RBA真正站过的亚洲现场。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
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
                  与日本结构最接近的邻国，先一步经历了相当于社团活动向社区转移的动向。用同一套项目，衡量2022年U18亚洲杯决赛击败日本的那个国家的青训。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>现场篇</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world-malaysia">马来西亚——在槟城的体育馆里持续的教学往返</Link>
                </h3>
                <p className={styles.itemSummary}>
                  在槟城与吉隆坡持续多年的训练营，以及与州代表女队的联合集训。数字之前，是RBA真正站过的现场记录。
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
                  在亚洲杯上始终站在日本前面的国家。2027年2月，深圳的青少年球队将来日交流。写这个巨大青训圈的样子，以及它与日本的连接。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>COMPETITIONS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>赛事索引——官方路径的地图</h2>
          <p className={styles.sectionLead}>
            以Basketball LIVE转播的赛事为骨架，把U12→U15→U18→职业与国家队这条日本青训的官方路径，画成一张地图。这不是速报的索引，而是记录赛事与赛事之间“连接”的索引。中文版与日文版同时、同格发布。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>赛事报道</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/competitions">赛事索引（年度日历）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  全部赛事按月份与类别一览。每项赛事都标注它在路径上的位置、转播范围，以及成长现场的报道等级。3x3明示为“无转播”的空白并予以收录。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>旗舰报道</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/competitions/nba-rising-stars-qualifiers">NBA新星邀请赛 日本预选赛——“出口”向亚太打开</Link>
                </h3>
                <p className={styles.itemSummary}>
                  2027年3月30日—31日。冬季杯的男女强校再次集结，争夺亚太区代表资格。这是中文版的旗舰赛事。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>LEVELS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>分年龄层级——梯子的全图</h2>
          <p className={styles.sectionLead}>
            U12（迷你篮球）、U15（中学·俱乐部）、U18（高中·B联赛青训）、大学、出口（B.LEAGUE·国家队·海外）。把全部层级的日本结构、数字与世界的尺子并排放置。哪一段粗，哪一段细。与世界相比，处在哪里。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>全层级索引</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/levels">分年龄层级——梯子的全图</Link>
                </h3>
                <p className={styles.itemSummary}>
                  把五个层级的现状并排放在一页上。青年世界排名男子第29位·女子第6位。大学，是日本最“看不见”的年龄段。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>大学</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/levels/university">U18前方，名为大学的年龄段</Link>
                </h3>
                <p className={styles.itemSummary}>
                  全日本大学锦标赛不在Basketball LIVE的转播范围内。特待与推荐、特别指定球员。与世界的NCAA相比，日本大学的数字几乎没有公布。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已发布</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>INTERVIEWS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>教练访谈</h2>
          <p className={styles.sectionLead}>
            向站在一线的教练提问的连载。问的不是“正确答案”，而是判断与约束。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>连载</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/interviews">教练访谈——向立场不同的4位教练提问</Link>
                </h3>
                <p className={styles.itemSummary}>
                  公立初中的社团顾问、B联赛青训队主教练、社区俱乐部代表、高中教练。出场者全部是RBA之外的教练。每回共通的最后一个问题是：“在青训中，最想改变的一个大人的习惯是什么？”
                </p>
              </div>
              <span className={styles.itemState}>第1回 采访准备中</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WHAT WE COVER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>四个栏目</h2>
          <p className={styles.sectionLead}>{MEDIA_DESCRIBE_CN}我们关注的范围，就收在这四件事里。</p>
          <div className={styles.pillars}>
            {pillarsCn.map((p) => (
              <div key={p.num} className={styles.pillar}>
                <p className={styles.pillarNum}>{p.num}</p>
                <h3 className={`${styles.pillarTitle} ${styles.serif}`}>{p.title}</h3>
                <p className={styles.pillarText}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>IN OTHER LANGUAGES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>用其他语言读</h2>
          <p className={styles.sectionLead}>
            本媒体以日文为母本，同时发行简体中文、繁体中文与韩文版。世界·亚洲栏目的各篇，在日文版与韩文版中也有对应页面。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>日本語</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media">育つ現場（日文版）</Link>
                </h3>
                <p className={styles.itemSummary}>本媒体的母本。全部文章先在日文版发布。</p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>繁體中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-tw/media">成長現場（繁体中文版）</Link>
                </h3>
                <p className={styles.itemSummary}>繁体中文版的入口。世界青训图景·台湾篇有面向台湾读者的繁体版。</p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>한국어</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ko/media">성장 현장（韩文版）</Link>
                </h3>
                <p className={styles.itemSummary}>韩文版的入口。当前位置①、世界·亚洲与佐贺现场报道有韩文版。</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.wrap}>
          <h2 className={`${styles.bandTitle} ${styles.serif}`}>关于运营方与编辑规则</h2>
          <p className={styles.bandText}>
            运营方是篮球学院RBA自身。自家主办业务如何处理、广告与文章如何区分、错误如何更正、未成年人的照片如何使用——包括不方便的部分在内，规则都先公开，再开始。
          </p>
          <Link className={styles.textLink} href="/ja/media/about">
            关于本媒体・编辑方针（日文版） →
          </Link>
        </div>
      </section>
    </div>
  );
}

/*
 * Data article series 「当前位置」 #1, Simplified Chinese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/DATA_POSITION_01_CN.md
 */
export function MediaPositionArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="数据专栏 / POSITION 01"
          title="当前位置①——用世界的尺度，衡量日本的青训"
        />

        <div className={styles.body}>
          <p>
            创办这个媒体，不是为了给日本篮球唱赞歌，而是为了标出它现在的位置。赞美的话，读的人一时痛快；但自己的孩子此刻站在哪里，从赞美里是看不出来的。升学路径怎么选、训练怎么安排，位置不清，就无从决定。
          </p>
          <p>第一篇，先把地基的数字摆出来。日本的青训有多大，又有多细？从世界的角度看，它在什么位置？</p>

          <h2>地基，是58万人</h2>
          <p>
            JBA的注册球员约58万人（2024年度，截至2025年3月1日，JBA官方资料）。其中绝大多数是U12、U15、U18的青训年龄段。仅U18就有135,458人（台湾SPARTANS篮球学院的统计，属于二手汇总）。
          </p>
          <p>
            58万这个数字，在亚洲也算大的。学校的社团活动基本免费，只要是在校学生，谁都能参加。这道入口的宽度，正是58万的真相。它不是只把有天赋的孩子挑出来凑成的数字。这道入口的宽度，就是日本青训的地基。
          </p>

          <h2>不过，往上就细了</h2>
          <p>
            在135,458名U18注册球员中，属于学校球队的占99.5%；在B联赛青训队和俱乐部一侧的，只有655人（均为SPARTANS的统计，二手汇总）。
          </p>
          <p>
            B联赛的青训队，U15有51支、U18有40支（B.LEAGUE公布，2025年9月）。有专业教练带队、每周训练三次以上的环境，全国只有这么多。13万人和655人。我们一直说日本青训是“宽阔的地基与细细的高速路”的双层结构；真正并排量一量，细的那一面，比想象中还要细。
          </p>
          <p>
            连接学校与俱乐部的机制也有。特别指定球员——在校期间就能出战B联赛的制度——使用人数从2016-17赛季的32人，增加到2019-20赛季的52人（FIBA公布资料）。连接在变粗。只是，也只有52人。58万人之上，是52人。这道坡度，就是日本现在的位置。
          </p>

          <h2>用世界的尺度看</h2>
          <p>
            2023年世界杯，日本队的平均身高192厘米，是所有参赛队中最低的。即便如此，它取得了亚洲球队中最好的成绩（平均身高为马来西亚The Jordan Letters的统计，是单一出处的数据）。
          </p>
          <p>
            个人的顶点，同样出自学校的路。八村垒在仙台的明成高中拿下冬季杯三连冠，经冈萨加大学，于2019年NBA选秀第9顺位被选中。河村勇辉身高172厘米。以这个身高够到世界顶级联赛这一事实，至少对后卫这个位置，否定了“日本人身材吃亏，所以没戏”的说法。
          </p>
          <p>
            身高是事实，但不是判决。192厘米的平均身高，一方面说明日本赢不了“集齐大个子”的竞争；另一方面，它也是日本靠“怎么培养小个子”的设计与世界抗衡的证据。只说其中一面，都不诚实。
          </p>

          <h2>有些数字，还没有被量出来</h2>
          <p>
            老实说：训练的天数、每次的时长、家庭实际负担的费用金额——这些“一线的数字”，在日本的官方统计里并不成体系。JBA的注册统计是公开的，但把年龄段与所属形态交叉的细分，并没有以公开资料的形式存在（正如我们在旗舰报告2027中写过的）。
          </p>
          <p>
            也就是说，日本青训的地基大小量得出来，日常的样子却量不出来。为了填上这块空白，这个媒体决定直接去问一线。我们会依次向RBA的Instagram粉丝询问训练天数、对费用的实际感受、以及对社团活动向社区转移的看法。
          </p>
          <p>
            先说明：回答者是RBA的粉丝，不是从全国家长和教练中随机抽出的样本。结果将以“一线声音的汇总”的形式发布，并原样附上回答人数与问题本身。把样本的局限也摆出来，同样是处理数据的态度。
          </p>
          <p>
            下一篇，我们来谈海外读者问得最多的一个问题：“<Link href="/zh-cn/media/nba-question">日本能培养出NBA球员吗</Link>”。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              JBA注册球员数（2024年度）：日本篮球协会官方资料（截至2025年3月1日）
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>U18注册细分（135,458人／学校占99.5%／俱乐部一侧655人）：台湾SPARTANS篮球学院的统计。经由RBA《日本青少年篮球发展白皮书 2027》注1的二手汇总</li>
            <li>B.LEAGUE青训队数量（U15 51支／U18 40支）：B.LEAGUE公布（2025年9月）</li>
            <li>特别指定球员人数变化（32人→52人）：FIBA公布资料</li>
            <li>2023年世界杯日本队平均身高（192厘米，参赛队中最低）及亚洲球队最佳成绩：马来西亚The Jordan Letters的统计（单一出处）。经由RBA《日本青少年篮球发展白皮书 2027》注2</li>
            <li>八村垒的经历（明成高中、冬季杯三连冠、冈萨加大学、2019年选秀第9顺位）：RBA《日本青少年篮球发展白皮书 2027》第1章确认</li>
            <li>河村勇辉的身高（172厘米）：同白皮书第3章</li>
          </ol>
        </div>
      </div>
      <MediaNextNavCn current="position-01" />
    </article>
  );
}

/*
 * NBA pillar, Simplified Chinese edition #1. Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/NBA_QUESTION_01_CN.md
 */
export function MediaNbaArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="特辑 / THE NBA QUESTION"
          title="日本能培养出NBA球员吗——土壤与现状之间"
        />

        <div className={styles.body}>
          <p>
            和海外的教练、家长聊天，最后总会被问到这个问题：“日本能培养出NBA球员吗？”
          </p>
          <p>
            从亚洲的角度看，这是个自然的疑问。注册球员58万人（2024年度，JBA官方资料）。在学校体育馆里、由老师带大的国家。这样的国家，能出世界顶级联赛的球员吗？答案是：已经出了。只是，还处在能逐个点名的阶段。这一落差，本身就是这个国家青训的现状。
          </p>

          <h2>先说土壤——“再多出几个也不奇怪”的那一侧数字</h2>
          <p>
            先看土壤。日本青训的底层，约58万人。入口是学校社团，基本免费，是在校学生就能进。不是只有有钱人家的孩子才能聚到一起的结构。
          </p>
          <p>
            量也不小。初中每周训练5天、高中每周6天，被认为是最普遍的安排（引用体育厅指导方针的公开解说）。平日每次2到3个小时。和世界其他青训年龄段相比，泡在体育馆里的时间算是长的。
          </p>
          <p>
            质量一侧也有一个特点。2015年，日本在U12和U15禁止区域联防，强制人盯人（据当时报道，此前小学生比赛中约九成使用区域联防）。大人为了赢球的捷径，先被规则堵上。不会一对一防守的球员，到了更高年龄段一定会吃苦头。这种“不把吃苦的阶段往后推”的设计，已经持续了十多年。
          </p>
          <p>只把土壤的数字摆出来，我们诚实的读法是：“本该出得更多。”</p>

          <h2>再说顶点——出自学校的路</h2>
          <p>
            那么顶点。八村垒。在仙台的明成高中拿下冬季杯三连冠，经冈萨加大学，2019年NBA选秀第9顺位。他不是商业篮球学院的毕业生，是被学校体育馆和教师教练带出来的球员。
          </p>
          <p>
            河村勇辉身高172厘米。2023年世界杯，他是平均身高192厘米、参赛队中最低的日本队的核心（平均身高为The Jordan Letters统计的单一出处数据）。小个子后卫能与世界抗衡的形态，是在日本社团活动的日常里做出来的。这也是顶点之一。
          </p>
          <p>
            不过，话说到这里就停下，就成了唱赞歌。到达顶点的例子，还处在点得出八村和河村名字的阶段。以58万人的土壤来看，点终究只是点。
          </p>

          <h2>落差在哪里</h2>
          <p>
            在路的细。135,458名U18注册球员中，在B联赛青训队和俱乐部一侧的只有655人（台湾SPARTANS的统计，二手汇总）。B联赛青训队，U15有51支、U18有40支（B.LEAGUE公布，2025年9月）。有专业教练的环境，从一开始就窄。
          </p>
          <p>
            日本的主干路线是“学校→大学→职业”。用大学四年慢慢培养的设计，所以不能只用18岁时的完成度来衡量。特别指定球员（在校期间可出战B联赛的制度）从2016-17赛季的32人增至2019-20赛季的52人（FIBA公布资料）。连接在变粗。即便如此，也只有52人。能站到世界球探视野里的球员，绝对数量仍然太少。
          </p>
          <p>
            身高问题，也不能当作不存在。平均192厘米是事实。大个子球员的厚度不够。日本能打的，是后卫的培养和球队整体的设计。强项明确，不是弱点。只是，要增加顶点的“数量”，细路该加粗哪一段，是靠数字而不是靠情绪来决定的事。
          </p>

          <h2>代替结论</h2>
          <p>
            对“能培养出来吗”这个问题的回答是：已经培养出来了。接下来该问的是：“为什么没有更多？”土壤的数字是够的。不够的，是655人那条细路之后的连接，以及教学质量的参差。由哪所学校决定遇到什么样的教练，这样的结构下，概率永远上不去。
          </p>
          <p>
            教练没有执教能力，一切都没有意义。土壤好的国家的青训，最后都会回到这一点上。这个问题，在面向海外的连载中，我们也会用同一组数字追踪下去。中文版从这一篇开始。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              JBA注册球员数约58万人（2024年度）：日本篮球协会官方资料（截至2025年3月1日）
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>八村垒的经历（明成高中、冬季杯三连冠、冈萨加大学、2019年选秀第9顺位）、河村勇辉的身高（172厘米）：RBA《日本青少年篮球发展白皮书 2027》第1章、第3章</li>
            <li>2023年世界杯日本队平均身高（192厘米，参赛队中最低）：马来西亚The Jordan Letters的统计（单一出处）。经由同白皮书注2</li>
            <li>U18注册细分（135,458人／俱乐部一侧655人）：台湾SPARTANS篮球学院的统计。经由同白皮书注1的二手汇总</li>
            <li>B.LEAGUE青训队数量（U15 51支／U18 40支）：B.LEAGUE公布（2025年9月）</li>
            <li>特别指定球员人数变化（32人→52人）：FIBA公布资料</li>
            <li>社团活动频率（初中每周5天、高中每周6天）：引用体育厅指导方针的公开解说。同白皮书第4章</li>
            <li>2015年人盯人强制化与当时的区域联防比例（约九成）：同白皮书第2章（基于JBA资料与SoraNews24当时报道）</li>
            <li>关于NBA到达例子的处理：本文只点名采用了在本资料包内可确认出处的八村垒与河村勇辉两例。历史上的总人数，因手头没有可确认的一手资料，本文不断言</li>
          </ol>
        </div>
      </div>
      <MediaNextNavCn current="nba-question" />
    </article>
  );
}

/*
 * World desk profile #1 — Taiwan, Simplified Chinese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN_CN.md
 */
export function MediaWorldTaiwanCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="世界青训图景 / WORLD 01 — TAIWAN"
          title="世界青训图景① 台湾——学校联赛能坐满体育馆的地方"
          seriesNote="连载「世界青训图景」：用同一套项目，逐国记录各国的青训图景。"
        />

        <div className={styles.body}>
          <p>台湾高中篮球的决赛，是在体育馆里打的。</p>
          <p>
            HBL（高级中等学校篮球联赛）决赛的场地，是台北小巨蛋。从2024-25赛季起，决赛改为付费售票（教育部发布）。2019年的决赛，体育馆满座，当时的领导人也到场观看了女子决赛（据Taipei Times报道，为单一出处的数据）。
          </p>
          <p>
            学校社团的决赛，能填满一座万人规模的场馆。在同为学校中心型的国家里，学校体育的到达方式可以差这么多。台湾，是我们应该最先用日本的尺度去量的国家。
          </p>

          <h2>地基的数字，握在学校联赛手里，不在协会手里</h2>
          <p>
            先老实交代：台湾篮球协会（CTBA）公布的“注册球员总数”，我们没能确认到。协会章程规定的任务里包括球员注册制度，但总人数的一手公布没有找到。
          </p>
          <p>取而代之显示地基规模的，是学校联赛的参赛数字。</p>
          <p>
            小学生的全国联赛（EBL），2023学年从县市预赛起有441支球队参加，进入全国决赛的有105支球队、1,764名球员（教育部体育署新闻稿）。初中生的JHBL，2023学年甲级、乙级合计有470所学校参加（据教育部体育署主办的会议资料）。高中的HBL乙级（相当于二级），2024学年全国有349支球队参加（据报道高中体总记者会的NOWnews报道，为单一出处）。
          </p>
          <p>
            量地基的方式，和日本不同。日本有JBA注册统计给出的“58万人”这一个数字；台湾是每个学段的学校联赛参赛数，分别累加。不是哪种量法更正确的问题，而是“谁在数”映出了结构本身。在台湾数青训的，不是协会，而是教育行政。
          </p>

          <h2>路只有一条，在学校里笔直向上</h2>
          <p>
            台湾青训的路，是学校联赛的金字塔。小学的EBL、初中的JHBL、高中的HBL、大学的UBA。从下到上，以学段即组别衔接（台湾的学制是6-3-3-4制，教育部统计）。
          </p>
          <p>
            运营的承担者，和日本不同。HBL与JHBL由教育部主办、高级中等学校体育总会（高中体总）运营（各联赛竞赛规程）。UBA由大专院校体育总会负责，EBL由少年篮球发展协会负责。也就是说，学校联赛不是篮球协会在转，而是教育行政与学校体育团体在转。CTBA的工作，是国家队，以及球员注册、教练资格这些制度层面的事。
          </p>
          <p>
            金字塔的塔尖设计得很窄。HBL甲级（一级）上限为男子16支球队、女子12支球队，超出就要打预赛（HBL竞赛规程）。JHBL甲级也是同样的上限。塔尖之窄本身和日本相似，但在台湾，这份窄写在规程的数字里，看得见。
          </p>
          <p>
            也有防止球员集中的机制。JHBL、HBL要求球员必须拥有在籍学校的学籍，转学生需要在转入学校拥有满一年的学籍（监察院调查报告）。用学籍规则压住强校对球员的吸附，就是这样设计的。
          </p>

          <h2>学校里面，有“体育班”</h2>
          <p>台湾青训与日本最大的不同，是体育班。</p>
          <p>
            小学、初中、高中可以依法规在校内设置专门的体育班（教育部《高级中等以下学校体育班设立办法》）。设置从小学五年级起步。每班15人以上，每校至少配备1名专任运动教练。训练原则上以每天3小时为上限，以学校代表身份参加比赛每年不超过30天。截至2021学年，体育班遍布全国705所学校、1,986个班、38,097人（教育年报；为全部运动项目的合计，仅篮球的细分未公布）。
          </p>
          <p>
            日本的社团活动，基本形态是“放学后由教师以顾问身份带队”。台湾的体育班则是在学校内部，把专任教练的配置和训练时间的上限写进法规。同样是学校型，但在指导的专业性、以及对过度训练的刹车上，制度先走了一步。
          </p>
          <p>
            联赛成绩，还直接连着升学。在HBL、JHBL的最高组别打进前8名，就能取得大学升学体育优待制度（升学甄试）的申请资格（监察院调查报告引用相关法规）。在学校体育里打出成绩，本身就成为升学的材料。这种连接的清晰，是支撑HBL热度的一块地基。
          </p>
          <p>
            教练资格，也覆盖到了学校联赛。从2024学年起，JHBL、HBL的教练与助理教练，必须持有CTBA的C级教练执照（在有效期内），成为参赛登记的要件（转载教育部公文的学校公文）。不是“因为是顾问老师，所以由他带”，而是由有资格的人来带。在日本与社团活动向社区转移并行讨论的议题，在台湾已经先在学校联赛内部制度化了。
          </p>

          <h2>俱乐部，在金字塔之外</h2>
          <p>
            民间俱乐部和学院是存在的。例如EMPOWER（引爆），面向8到15岁，以周为单位运转球队训练与比赛的俱乐部体系，已在台湾7个县市展开（运营方自身公布）。也有职业俱乐部旗下的青训例子：台中的梦想家青年队，由职业球队与市政府合作，于2020年创立，由基金会运营（台中市政府发布）。
          </p>
          <p>
            但是，学校联赛的参赛资格只限学校球队。民间俱乐部是官方青训金字塔之外的补充层。这与日本的社区俱乐部正试图进入制度、成为社团活动的承接方，位置恰好相反。
          </p>
          <p>
            职业联赛一侧，联赛统一的青训学院制度，在一手资料中也没能确认。台湾的职业篮球是多个联赛并存，青训分散在各球队与基金会各自的项目里。
          </p>

          <h2>家庭的负担，没有公布的统计</h2>
          <p>
            关于学校球队“家庭负担多少”，没能确认到官方统计。从规程能知道的，只到这一层：HBL、JHBL甲级在预赛阶段由参赛学校自担费用，没有补助（HBL竞赛规程）。正赛的运营费，由教育行政对运营团体的部分补助与赞助商承担（监察院调查报告）。
          </p>
          <p>
            民间的价格，可以从运营方公布的数字看到实例。EMPOWER的俱乐部（8到15岁）公布月费为新台币3,400到5,000元（运营方官方网站；这是一家运营方的价格，不是台湾的平均）。学校的路由公共资金支撑，外侧存在民间的付费市场。负担的双层结构与日本相似，但学校一侧的负担金额本身，在台湾同样没有成为公开数字。
          </p>

          <h2>出口——从大学联赛，到日本的B联赛</h2>
          <p>
            从台湾青训走到NBA的球员，没能确认到。林书豪（Jeremy Lin）是美籍华裔球员，但他成长于美国的学校与大学，不算作台湾学校体系的产物。
          </p>
          <p>
            实际的出口，是亚洲的顶级联赛。后卫刘铮从台湾的SBL进入中国的CBA，在上海打球（FIBA球员档案）。陈盈骏也在CBA作为主力打过多个赛季（据国际成绩数据库的二手资料；本人经由美国的大学）。
          </p>
          <p>
            而在2024年，带领政治大学拿下UBA四连冠的游艾喆，与滋贺湖泊（Shiga Lakes）签约，进入了B联赛（FIBA官方名单／中央通讯社）。从台湾大学联赛的顶点，到日本的职业联赛。学校→大学→职业这条台湾的路，与日本的路直接接上的实例，就是他。
          </p>

          <h2>与日本的不同／可以带回去的东西</h2>
          <p>
            台湾，是与日本结构最接近的国家。学校是青训的中心，民间市场在它的外侧。而台湾与日本的不同，主要在两点。
          </p>
          <p>
            第一是<strong>在学校内部推进专业化的方式</strong>。台湾以体育班的形式，把专任教练的配置与训练时间的上限写进法规，并要求联赛教练持有协会执照。日本的社团改革里，“由谁来教”“练到什么程度”一直留给现场判断的部分，台湾用制度先定下了。
          </p>
          <p>
            第二是<strong>学校体育的呈现方式，以及它与升学的连接</strong>。HBL决赛在体育馆举办并售票，联赛成绩与升学优待直接挂钩。学校体育不只是被当作“教育的一环”来守护，还被设计成社会看得见的形态、能作为升学通货使用的东西——这正是那份热度的来源。
          </p>
          <p>
            可以带回去的，是这两套设计。对正在把承接方建到学校之外的日本（社团活动向社区转移）来说，台湾是“留在学校内部时完成形态”的尺度。往外移，还是在内部专业化。台湾篇，就是把这个比较的一侧固定下来的文章。
          </p>

          <table>
            <thead>
              <tr>
                <th>项目</th>
                <th>台湾</th>
                <th>日本</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>青训的主角</td>
                <td>学校联赛（EBL→JHBL→HBL→UBA）</td>
                <td>学校的社团活动</td>
              </tr>
              <tr>
                <td>运营的承担者</td>
                <td>教育行政＋学校体育团体（协会负责国家队与资格制度）</td>
                <td>学校＋学校体育团体，注册在JBA</td>
              </tr>
              <tr>
                <td>地基的数字</td>
                <td>协会的注册总数未公布。以JHBL 470所学校（2023学年）等联赛参赛数来量</td>
                <td>JBA注册约58万人（2024年度）</td>
              </tr>
              <tr>
                <td>学校内的专业化</td>
                <td>体育班：专任教练配置、训练每天3小时上限，写入法规</td>
                <td>顾问以教师为中心。专业教练的配置因校而异</td>
              </tr>
              <tr>
                <td>教练资格</td>
                <td>学校联赛教练须持CTBA C级以上（2024学年起）</td>
                <td>社团顾问没有资格要求</td>
              </tr>
              <tr>
                <td>较高年龄段的塔尖</td>
                <td>HBL甲级 男子16支／女子12支球队</td>
                <td>全国高中综合体育大会／冬季杯为全国锦标赛形式</td>
              </tr>
              <tr>
                <td>出口的实例</td>
                <td>UBA→B联赛（游艾喆）、SBL→CBA（刘铮）</td>
                <td>学校→大学→B联赛为主干路线</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              HBL决赛的场地（台北小巨蛋）、电视／网络转播、改为付费售票（2024-25）：教育部新闻稿
              https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=37C3B3C3FCA53AA2 ／付费化的详情见民视新闻网的报道
            </li>
            <li>
              2019年决赛满座、领导人观赛：Taipei Times（2019年3月18日）。观众人数“约15,000人”为单一出处
              https://www.taipeitimes.com/News/sport/archives/2019/03/18/2003711708
            </li>
            <li>
              EBL的规模（预赛441支球队、决赛105支球队・1,764人，2023学年）：教育部体育署新闻稿（2024年5月1日）
              https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&sms=169B8E91BB75571F&s=25D6C906706D8C72
            </li>
            <li>
              JHBL参赛学校数470所（2023学年）：教育部体育署主办“中等学校篮球联赛转学生学籍规定座谈会”会议记录（2024年1月29日）
              https://www.ldsh.ilc.edu.tw/var/file/15/1015/attach/54/pta_117469_1667458_17378.pdf
            </li>
            <li>
              HBL乙级349支球队（2024学年）：报道高中体总记者会的NOWnews（单一出处）
              https://www.nownews.com/news/6680675
            </li>
            <li>
              HBL的主办、学校单位、甲级上限（男子16支／女子12支）：中华民国高级中等学校体育总会《112学年度高级中等学校篮球联赛竞赛规程》
              https://www.ctssf.org.tw/files/message/1526/112%E5%AD%B8%E5%B9%B4%E5%BA%A6%E9%AB%98%E7%B4%B2%E7%9A%84%E4%B8%AD%E7%AD%89%E5%AD%B8%E6%A0%A1%E7%B1%83%E7%90%83%E8%81%AF%E8%B3%BD%E7%AB%B6%E8%B3%BD%E8%A6%8F%E7%A8%8B-%E5%A2%9E%E8%A8%82%E9%98%B2%E8%B3%B2%E6%A2%9D%E6%AC%BE%E6%A0%B8%E5%AE%9A%E7%89%88.pdf
            </li>
            <li>
              JHBL的主办与运营委托、转学生的学籍要求、联赛成绩与升学优待（升学甄试）的连接：监察院“调查报告”
              https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/71204
            </li>
            <li>
              UBA的主办与构成：中华民国大专院校体育总会《111学年度篮球运动联赛竞赛规程》
              https://www.ctusf.org.tw/upload/news/20220913094924_1.pdf
            </li>
            <li>
              体育班的设置要求（小学五年级起、专任教练、训练每天3小时上限、参赛每年不超过30天）：教育部《高级中等以下学校体育班设立办法》
              https://edu.law.moe.gov.tw/LawContentHistory.aspx?hid=134105&id=GL001107
            </li>
            <li>
              体育班的规模（705所学校、1,986个班、38,097人，2021学年、全部项目）：中华民国教育年报111（引用教育部体育署《110学年度学校体育统计年报》）
              https://teric.naer.edu.tw/wSite/PDFReader?xmlId&fileName=1720599004152&format=pdf
            </li>
            <li>
              学校联赛教练的CTBA C级执照要求（2024学年起）：转载教育部公文的学校公文（鼓山高中）
              https://www.kusjh.kh.edu.tw/news_s/14688
            </li>
            <li>
              EMPOWER的俱乐部体系与公布价格（月费新台币3,400到5,000元）：EMPOWER官方网站
              https://www.empower.com.tw/club-team/spark/
            </li>
            <li>
              梦想家青年队（2020年创立，市政府＋职业球队＋基金会）：台中市政府新闻
              https://www.taichung.gov.tw/8868/8872/9962/1541262/
            </li>
            <li>
              CTBA的任务（注册、资格、国家队）：中华民国篮球协会章程
              https://ctba.meetagile.com/files/message/1518/%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%B1%83%E7%90%83%E5%8D%94%E6%9C%83%E7%AB%A0%E7%A8%8B1061220%E4%BF%AE%E8%A8%82%20(1).pdf
            </li>
            <li>
              刘铮的经历与所属：FIBA球员档案
              https://www.fiba.basketball/en/player/210539/Cheng-Liu
            </li>
            <li>
              游艾喆与滋贺湖泊签约（2024年）：FIBA官方名单／中央通讯社（Taiwan News转载）
              https://www.taiwannews247.com/first-time-a-taiwanese-graduate-joins-japans-pro-hoops-basketball-league-this-is-an-original-article-from-cna-focus-taiwan/
            </li>
            <li>日本一侧的数字：JBA注册约58万人（2024年度，JBA官方资料）——与「当前位置①」的出处表相同</li>
          </ol>
          <h2 className={styles.serif}>没能确认的事项（未写入正文）</h2>
          <ul>
            <li>CTBA注册球员、注册球队的总数（无一手公布）</li>
            <li>学校球队中家庭负担金额的官方统计（无。只到规程上的“预赛由参赛学校自担”为止）</li>
            <li>体育班中专攻篮球的学校数与人数（公布的只有全部项目合计）</li>
            <li>HBL决赛的官方入场人数（主办方未公布。报道中的数字已在正文标明为单一出处）</li>
          </ul>
        </div>
      </div>
      <MediaNextNavCn current="world-taiwan" />
    </article>
  );
}

/*
 * World desk profile #2 — Germany, Simplified Chinese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_02_GERMANY_CN.md
 */
export function MediaWorldGermanyCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="世界青训图景 / WORLD 02 — GERMANY"
          title="世界青训图景② 德国——不是学校，而是俱乐部在培养"
          seriesNote="连载「世界青训图景」：用同一套项目，逐国记录各国的青训图景。"
        />

        <div className={styles.body}>
          <p>德国的孩子，放学后不去学校的体育馆。他们去家附近的体育俱乐部。</p>
          <p>
            开始打篮球、继续打下去、往上打。这一切，都发生在社区俱乐部（Verein）里面。学校球队这个承接方，不是青训的主角。与日本的社团活动，结构正好相反。
          </p>

          <h2>地基是28.8万人，其中六成在18岁以下</h2>
          <p>
            德国篮球联合会（DBB）的会员有288,444人（截至2025年1月1日，德国奥林匹克体育联合会即DOSB的会员统计《Bestandserhebung 2025》）。俱乐部与部门的数量是2,123个。
          </p>
          <p>
            把同一份统计按年龄段累加，18岁以下有169,590人。全部会员的约59%，是青训年龄段（由DOSB的年龄段表累加得出；这不是联合会作为小计公布的数字）。
          </p>
          <p>
            28.8万人这个规模，在德国全部体育单项联合会中排第16位（同一统计的联合会排名）。离足球的800万人差得很远。在德国，篮球也不是最大的项目。即便如此，2023年，这个国家的国家队拿了世界杯冠军。地基的大小与到达的高度，并不成简单的正比。德国就是这个实例。
          </p>

          <h2>培养人的，是志愿者撑起来的俱乐部</h2>
          <p>
            德国的体育俱乐部靠志愿者运转。据DOSB，整个俱乐部体育约有200万人以担任职务的志愿者身份参与，教练的80%是志愿者（全部项目的数字；仅篮球的细分未公布）。
          </p>
          <p>
            执教资格由联合会掌握。DBB的教练执照分C、B、A三级，C级由州联合会颁发，B级与A级由DBB本身颁发（DBB《教练与培训规程》）。执照有有效期，续期需要参加进修。不把质量完全托付给志愿者的热情，而是用资格的阶梯来担保。这一组合，就是俱乐部型地基的样子。
          </p>
          <p>
            学校篮球也不是没有。“青年为奥运会训练”（Jugend trainiert für Olympia）是学校之间的全国赛事，篮球也是比赛项目之一（主办方为德国学校体育基金会等）。但那只是赛事。常年接收孩子、积累训练的机制，并没有放在学校里。与日本社团活动相当的“由学校来培养的日常”，在德国不存在。
          </p>

          <h2>年龄段的划分，与日本惊人地相似</h2>
          <p>看低龄段的处理，会看到另一张面孔。</p>
          <p>
            DBB的迷你篮球规则（2024年版）中，U8到U12属于“迷你”范围。篮筐高度，U10与U12是2.60米（成人用3.05米），用球U10与U12是5号球。比赛形式，U10与U12是4对4。并且，所有球员都被保障最低出场时间，防守以人盯人为原则。
          </p>
          <p>
            低龄段让所有人上场，并用规则去掉防守上的取巧。这与日本2015年强制人盯人时的想法，惊人地接近。只是执行者不同：在日本是学校的教师，在德国是俱乐部的持证教练，在现场执行这套规则。
          </p>
          <p>
            年龄往上走，路就变成联赛的形态。U16的JBBL有56支球队，U19的NBBL有40支球队（均为2025-26赛季，联赛官方公布）。女子U18联赛WNBL有24支球队（DBB）。这三个联赛由DBB与男子职业联赛共同运营，并一起举办德国锦标赛的决赛阶段（TOP4）。
          </p>

          <h2>职业俱乐部，被义务要求做青训</h2>
          <p>
            男子顶级联赛（easyCredit BBL）的许可证规程（2026-27赛季版），把“切实开展青训”列为许可证的要求之一。BBL自身在2019年的公布中说明：加盟俱乐部被要求拥有NBBL（U19）与JBBL（U16）球队、配置专任青训教练、开展小学层面的推广活动等（为2019年时联赛的公布；现行规程已确认要求原则，细则的最新版未确认）。
          </p>
          <p>
            规模上很有代表性的例子，是柏林的ALBA。据俱乐部自身公布，其青训项目“ALBA JUGEND”的参与儿童有10,000人，合作学校160所，俱乐部参加联赛的球队89支（为俱乐部自行申报的数字）。ALBA也向学校派遣教练，做推广篮球的活动。但承接的，始终是俱乐部的球队。学校是入口，培养人的地方是俱乐部。这个分工非常彻底。
          </p>

          <h2>家庭的负担，没有公布值</h2>
          <p>老实说：德国青训中“家庭付多少”，在DBB和DOSB都没有全国性的公布值。</p>
          <p>
            能确认的只有单个俱乐部的收费表。举一例：柏林的一家俱乐部（BERLIN BASKETS e.V.）公布20岁以下的月会费为17欧元（2025年的收费规程）。这是一家俱乐部的收费，不是德国的平均。在俱乐部型的国家里，负担的实情因俱乐部而异，差异大到成不了国家的数字。我们想用粉丝调查去填补的“一线数字”的空白，换个形状，在德国同样存在。
          </p>

          <h2>出口——从二级联赛的俱乐部，到世界之巅</h2>
          <p>
            顶点有数字作证。2023年世界杯，德国在决赛中以83比77击败塞尔维亚，首次夺冠。在决赛拿下28分的丹尼斯·施罗德是赛事MVP（FIBA）。
          </p>
          <p>
            再上一代的象征德克·诺维茨基，从德国二级联赛的俱乐部走进NBA。他在1998年选秀第9顺位被选中，2007年拿到NBA的MVP，2011年夺冠（FIBA回顾文章）。不是从顶级联赛的俱乐部，而是从地方俱乐部的体育馆里，走出了世界顶级的球员。俱乐部型的路，哪怕起点细，也能通到顶点。
          </p>

          <h2>与日本的不同／可以带回去的东西</h2>
          <p>
            不同可以收拢到一点：<strong>日本由学校培养，德国由俱乐部培养。</strong>
          </p>
          <p>
            在日本，入口的宽度（社团基本免费、谁都能进）由学校担保，教学的质量一直委付给教师个人。在德国，入口由俱乐部的数量（2,123个）担保，质量由资格制度担保。两者都是用不同的机制分别撑起“宽度”与“质量”，只是分工正好相反。
          </p>
          <p>
            日本在社团活动向社区转移中面对的问题，在德国从一开始就不是同一个问法。不是“老师一直担着的东西，该由谁来担”，而是“在俱乐部来担的前提下，质量怎么对齐”。德国的答案，是资格的阶梯，加上对职业俱乐部的青训义务。
          </p>
          <p>
            可以带回去的，是这两件工具。如果要把承接方移向社区俱乐部，教练的资格该怎么设计，对更高组别的俱乐部该课以什么义务。德国的数字表明，这套设计在28万人规模上是真的转得起来的。
          </p>

          <table>
            <thead>
              <tr>
                <th>项目</th>
                <th>德国</th>
                <th>日本</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>青训的主角</td>
                <td>社区俱乐部（Verein）</td>
                <td>学校的社团活动</td>
              </tr>
              <tr>
                <td>注册与会员</td>
                <td>DBB会员288,444人（DOSB 2025年统计）</td>
                <td>JBA注册约58万人（2024年度）</td>
              </tr>
              <tr>
                <td>教练</td>
                <td>DBB执照C／B／A，续期制</td>
                <td>学校由教师担任顾问。资格因路径而异</td>
              </tr>
              <tr>
                <td>低龄段的规则</td>
                <td>迷你规则（U8–U12）：低篮筐、全员出场、人盯人</td>
                <td>迷你篮球规则＋2015年人盯人强制化</td>
              </tr>
              <tr>
                <td>较高年龄段的联赛</td>
                <td>JBBL（U16）56支／NBBL（U19）40支／WNBL（女子U18）24支</td>
                <td>B联赛青训队U15 51支／U18 40支（B.LEAGUE 2025年9月公布）</td>
              </tr>
              <tr>
                <td>职业一侧的青训义务</td>
                <td>BBL许可证要求中包括青训</td>
                <td>B联赛的青训以各俱乐部的自主举措为中心</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              DBB会员数288,444人（截至2025年1月1日）、俱乐部／部门数2,123、联合会排名第16位：德国奥林匹克体育联合会（DOSB）《Bestandserhebung 2025》
              https://cdn.dosb.de/user_upload/www.dosb.de/uber_uns/Bestandserhebung/Bestandserhebung_2025.pdf
            </li>
            <li>18岁以下169,590人：由同一统计的年龄段表（6岁以下／7–14岁／15–18岁）由编辑部累加。不是联合会公布的小计</li>
            <li>
              志愿者人数（约200万人）、教练的80%为志愿者：DOSB“Volunteer work and community involvement”（全部项目的数字）
              https://www.dosb.de/en/topics/people-and-sports-clubs/volunteer-work-and-community-involvement
            </li>
            <li>
              教练执照C／B／A的层级与颁发主体：DBB《Lehr- und Trainerordnung（教练与培训规程）》
              https://www.basketball-bund.de/wp-content/uploads/sites/2/2022/07/DBB-Lehr-und-Trainerordnung.pdf
            </li>
            <li>
              学校赛事“Jugend trainiert für Olympia”（篮球为比赛项目）：德国学校体育基金会《Ausschreibung 2025/26》
              https://www.jugendtrainiert.com/fileadmin/Content/Auschreibung/2025_26/Ausschreibung_2025-26.pdf
            </li>
            <li>
              迷你篮球规则（U8–U12，2024年版）：DBB规则（黑森州联合会刊载版）
              https://www.hbv-basketball.de/wp-content/uploads/2024/01/Spielregeln-Minibasketball-U8-U12-2024.pdf
            </li>
            <li>
              JBBL 56支球队／NBBL 40支球队（2025-26）、两个联赛与WNBL的共同决赛阶段（TOP4）：NBBL官方网站
              https://www.nbbl-basketball.de/
            </li>
            <li>
              WNBL 24支球队：DBB官方网站（2025-26赛季中期报告）
              https://www.basketball-bund.de/wettbewerbe/wnbl/wnbl-news/zwischenfazit-und-ausblick-auf-restprogramm/
            </li>
            <li>
              BBL许可证规程（2026-27）中的青训要求：easyCredit BBL《Lizenzstatut 2026/2027》第2条、第8条
              https://cms.easycredit-bbl.de/wp-content/uploads/2026/01/easyCredit-BBL-Lizenzstatut-2026_2027.pdf
            </li>
            <li>
              BBL加盟俱乐部青训要求的具体内容（拥有NBBL/JBBL、专任教练等）：easyCredit BBL公布文章（2019年7月）
              https://www.easycredit-bbl.de/de/n/news/2019/juli/ausbildungspraemien-2019
            </li>
            <li>
              ALBA JUGEND的规模（参与10,000人、合作160所学校、89支球队）：ALBA BERLIN俱乐部官方（自行申报）
              https://www.albaberlin.de/news/details/das-delow-ding
            </li>
            <li>
              月会费17欧元的例子：BERLIN BASKETS e.V.收费规程（2025年）。为一家俱乐部的收费，并非全国值
              https://www.berlin-baskets.de/wp-content/uploads/2025/07/Gebuehrenordnung_BERLINBASKETS_neu.pdf
            </li>
            <li>
              2023年世界杯夺冠（决赛对塞尔维亚83–77，施罗德获MVP）：FIBA
              https://www.fiba.basketball/en/news/basketballworldcup-2023-news-dennis-schroder-carries-germany-to-first-ever-world-cup-title
            </li>
            <li>
              诺维茨基的经历（从德国二级联赛进入NBA、1998年选秀第9顺位、2007年MVP、2011年夺冠）：FIBA回顾文章
              https://www.fiba.basketball/en/news/news-nowitzki-savors-rise-of-germany-national-team-growth-of-fiba-ball
            </li>
            <li>日本一侧的数字：JBA注册约58万人（2024年度，JBA官方资料）、B.LEAGUE U15 51支／U18 40支球队（B.LEAGUE公布，2025年9月）——与「当前位置①」的出处表相同</li>
          </ol>
        </div>
      </div>
      <MediaNextNavCn current="world-germany" />
    </article>
  );
}

/* ---------- coach interview series (Simplified Chinese edition) ----------
 * Full parity with the Japanese series page (MediaInterviews in
 * ./ikusei-media.tsx): same 4 instalments by coach type, same closing
 * question, same published selection criteria. Interviewees are NOT yet
 * chosen and no interview has taken place — nothing here is interview
 * content. Per-instalment article templates (question sets) live on the
 * Japanese pages; each episode links there, as labelled. */

const CLOSING_QUESTION_CN = "在青训中，最想改变的一个大人的习惯是什么？";

const interviewEpisodesCn = [
  {
    no: "第1篇",
    slug: "01-junior-high-advisor",
    who: "公立初中的社团活动顾问（教师教练）",
    why: "日本青训的主体（U18注册的99.5%在学校一侧），却是最少被媒体听到的立场。也是社区转移的当事人。",
  },
  {
    no: "第2篇",
    slug: "02-b-youth-head-coach",
    who: "B联赛青训队主教练",
    why: "只有655人的“细高速路”内侧的人。选拔一侧的逻辑与责任，只能从这个立场听到。",
  },
  {
    no: "第3篇",
    slug: "03-regional-club",
    who: "社区俱乐部代表（社区转移的承接方）",
    why: "改革能否成立，取决于这个立场能否持续下去。关于钱与人的最真实的话，会出现在这一篇。",
  },
  {
    no: "第4篇",
    slug: "04-high-school-coach",
    who: "高中教练",
    why: "处在升学路径最终判断现场的人。从送出学生的一侧，听特别指定球员、大学与之后的连接。",
  },
] as const;

const interviewCriteriaCn = [
  "正在青训年龄段（U12–U18）的一线从事指导工作",
  "集齐立场不同的4种类型（学校／B联赛青训／社区俱乐部／高中）各一人，让制度的差异以声音的差异被读到",
  "不以成绩大小选人。选能讲出“只有那个立场才看得到的约束与判断”的人",
  "刊载前，请本人确认稿件中属于其本人的发言部分（编辑方针规则4）。不接受改变发言主旨的修改，但事实错误会改正",
] as const;

export function MediaInterviewsCn() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>INTERVIEW SERIES</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>教练访谈</h1>
          <p className={styles.heroLead}>
            向立场不同的教练提问的连载——问的不是“正确答案”，而是“判断与约束”。出场者全部是RBA之外的教练。第一辑共4篇，隔周发布。每一篇的收尾问题都相同——「{CLOSING_QUESTION_CN}」
          </p>
          <p className={styles.heroMeta}>
            选定的标准，先行在本页公开。刊载规则见「
            <Link href="/ja/media/about" style={{ color: "inherit" }}>
              关于本媒体·编辑方针
            </Link>
            」（日文版）。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>SERIES 01</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>第一辑的阵容</h2>
          <p className={styles.sectionLead}>
            第一篇从初中的社团活动顾问开始。从最少被听到的立场问起，是这个连载的顺序。每篇的采访问题集，先行在日文版的文章模板中公开。
          </p>
          <ul className={styles.list}>
            {interviewEpisodesCn.map((e) => (
              <li key={e.no} className={styles.item}>
                <span className={styles.itemCat}>{e.no}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/ja/media/interviews/${e.slug}`}>{e.who}</Link>
                  </h3>
                  <p className={styles.itemSummary}>{e.why}（问题集：日文版模板）</p>
                </div>
                <span className={styles.itemState}>采访准备中</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>HOW WE CHOOSE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>选择的标准</h2>
          <p className={styles.sectionLead}>
            为了不被说成“只采访熟人”，我们先把选谁、为什么选的标准公开出来（编辑方针规则5）。
          </p>
          <div className={styles.ruleList}>
            {interviewCriteriaCn.map((c, i) => (
              <p key={c}>
                {i + 1}. {c}
              </p>
            ))}
          </div>
        </div>
      </section>

      <MediaNextNavCn current="interviews" />
    </div>
  );
}

/*
 * Data article series 「当前位置」 #2 — the university level,
 * Simplified Chinese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/UNIVERSITY_01_CN.md
 * (full translation of UNIVERSITY_01.md; sources identical).
 * Japanese edition: /ja/media/position-02 (ikusei-media.tsx).
 */
export function MediaPosition02ArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="数据专栏 / POSITION 02"
          title="当前位置②——大学篮球，成了“中转站”吗"
        />

        <div className={styles.body}>
          <p>
            <Link href="/zh-cn/media/position-01">第1回</Link>，我们把地基的数字排了出来。注册球员约58万人，其中大半是青训年龄段，越往上越细。这一回，看那个“上方”正中间的一层——大学篮球。
          </p>
          <p>
            高中毕业的球员，会去哪里。大学现在位于日本篮球梯子的什么位置。是中转站，还是终点。我们用制度与数字来确认。
          </p>

          <h2>大学篮球的样子——651支球队，与1.2万人</h2>
          <p>
            统辖日本大学篮球的，是全日本大学篮球联合会（JUBF）。注册球队为男子361支、女子290支（2025年，JUBF公布）。全国分为9个地区，各地区的学生联合会运营联赛。关东的联赛在2025年迎来第101届，关西是第100届。这不是学校社团活动的延长线，而是一个有百年历史的学生竞技世界。
          </p>
          <p>
            在JBA注册中属于“大学”类别的球员有12,315人（2024年度，JBA官方资料）。放在约58万人的注册总量里看，大约是2%。与U18注册超过13万人并排来看，从高中到大学继续做竞技注册的球员，简单比较下不到一成（这是年度与统计方法都不同的数字之间的简单比较。追踪同一批人的统计，并没有公布）。
          </p>
          <p>
            顶点的赛事是全日本大学篮球锦标赛（インカレ）。男女各40所学校从地区预选胜出后汇聚，以小组赛加淘汰赛决定大学日本第一（2025年赛事）。在注册的651支球队中，能站上インカレ舞台的是男女合计80支球队。大学篮球的日常在地区联赛里，顶点在其前方细窄的部分。这个形状，与我们在下面层级看到的“宽地基与细窄的快速路”是同一个。
          </p>

          <h2>变了的，是“出口”的制度</h2>
          <p>
            很长时间里，日本的大学篮球是“目的地”。打满4年，毕业，然后当教师，或者进普通企业就职。职业，是在那之后例外性的路径。
          </p>
          <p>这个前提，正从制度一侧开始松动。</p>
          <p>
            一个是特别指定球员。球员可以保留所属大学的注册，在学期间就出战B联赛的正式比赛。使用人数从2016-17赛季的32人，增长到2019-20赛季的52人（FIBA公布资料）。身在大学，就能经历职业的比赛。这已经不是“毕业之后再当职业球员”了。
          </p>
          <p>
            另一个是2026年开始的B.LEAGUE选秀。第1回在2026年1月29日举行，第2回预定于2027年1月28日。进入B.PREMIER的新人，原则上要经由选秀，大学生可以在学期间提交参选申请、成为被指名的对象（B.LEAGUE官方规程）。一旦被指名，谈判权归属俱乐部。大学四年级学生的路径，从“毕业后自由谈判的东西”，变成了“在学期间就定下来的东西”。
          </p>
          <p>
            女子一侧也有连接的制度。W联赛没有选秀，入团由球队的邀请决定，但从2016-17赛季起，有让预定毕业的学生在毕业前就注册到内定球队的提前签约（early entry）。与男子特别指定球员不同，这是先脱离学校一侧注册再使用的制度，“在学期间经历职业比赛”的设计，男子一侧走在前面。
          </p>
          <p>
            只看制度，大学正在成为“中转站”。但是，数字的支撑有极限。特别指定球员的使用人数，在2019-20赛季的52人之后，赛季总数的官方统计就没有再公布。B联赛会发布个别的加盟消息，却不发布汇总的数字。连接到底有没有变粗，只靠公开数据追不下去。
          </p>

          <h2>“被看到的量”，也有细的一面</h2>
          <p>还有一个应该记录的变化。是インカレ的转播。</p>
          <p>
            インカレ在2024年赛事为止由Basketball LIVE承接。从2025年赛事起发生了转移。男子由J SPORTS点播独家转播全部48场比赛，女子则在UNIVAS官方YouTube的会员限定中，转播了第二轮以后的16场比赛（赛事转播指南）。在2026年赛事中，男子同样转播了全部48场，而女子只有半决赛、三四名决赛与决赛共4场，小组赛与四分之一决赛没有转播（据基于联合会转播指南的报道）。
          </p>
          <p>
            高中的冬季杯，男女全部118场比赛都有转播。在大学顶点的赛事里，女子前段比赛的影像不存在。这种非对称，不是竞技水平的话题。它关乎瞄准下一个层级的初高中生，能有多少机会亲眼看到“大学篮球的日常”。
          </p>
          <p>
            地区联赛的样子也不统一。关东的男子一级联赛，可以在J SPORTS点播上看到全部比赛。关西的男子一级联赛，在联合会官方YouTube上免费转播全部比赛。同为大学篮球，不同地区“能不能被看到”的设计不一样。把全国捆在一起的转播形态，还不存在。
          </p>

          <h2>世界的尺度——NCAA，是作为中转站被设计出来的</h2>
          <p>
            大学篮球的世界中心，是美国的NCAA。第一级别（Division I）男子有356支球队、5,769人，女子有354支球队、5,153人（2024-25，NCAA参与统计）。美国的高中篮球球员中，能抵达第一级别的约1.1%，其前方有NBA选秀。NCAA的大学，用奖学金聚集球员，并以每年通过选秀更替为前提，是一套彻底的“中转站”设计。68支球队一场定胜负的“疯狂三月”（March Madness），是把这个中转站变成国民级娱乐的装置。
          </p>
          <p>
            日本的大学，是在相反的设计中成长起来的。前提是学位与毕业后的出路。正因如此，社团活动的4年可以成为“作为竞技者的最后时光”，而通向教师与普通企业的、竞技之外的出口，也曾经很粗。
          </p>
          <p>
            从这样的日本大学，直接进入世界中转站的例子是有的。八村塁从明成高中进入贡萨加大学，在2019年NBA选秀中以第9顺位被选中。富永启生经由两年制的初级学院（Ranger College）转入内布拉斯加大学，毕业后经G联赛回到了B联赛（内布拉斯加大学官方球员档案）。在2026-27赛季开幕时点，有一项统计称，NCAA第一级别有日本球员男子6人、女子4人，合计10人（据Denju的统计，为单一出处的数据）。
          </p>
          <p>
            10个人。与日本的大学注册1.2万人并排来看，通往海外大学的路，还不是“制度”，而是“个人抵达”的集合，这样说才准确。
          </p>

          <h2>有测不到的数字</h2>
          <p>老实说。大学篮球里，没有公布的数字，比下面的层级还多。</p>
          <p>
            体育推荐与特待生的制度，各大学的设计完全不同，人数与金额，都不存在全国汇总的统计。有多少球员、在多大的支援下继续在大学打球，从外面看不到。各地区联赛的观众人数与转播观看数也没有公布。把各大学毕业后的去向——职业、教师、普通就职的比例——汇总起来的数据，也没有。
          </p>
          <p>
            也就是说，大学篮球是一个制度变化追得上、却追不上那变化之“量”的层级。特别指定也好，选秀也好，它们开始了，这是事实。但它们把梯子的粗细改变了多少，用现在的公开数据量不出来。
          </p>
          <p>
            大学，成了中转站吗。答案是：制度上“正在成为”，数字上“还无从确认”。把这两面都写出来，就是这一层级现在的位置。
          </p>
          <p>
            下一回，我们谈把这架梯子从外面看时的事——海外的大学与俱乐部，是怎么看日本青训的。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              JUBF注册球队数（男子361／女子290，2025年）：乐天集团与全日本大学篮球联合会共同发布资料
              https://corp.rakuten.co.jp/news/update/2025/0121_01.html
            </li>
            <li>
              JBA注册球员数（“大学”类别12,315人＝男子8,055／女子4,260，2024年度，2025年3月1日时点）：日本篮球协会 官方资料
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>第77回インカレ赛事概要（男女各40校，小组赛＋淘汰赛）：JBA／全日本大学篮球联合会发布（2025年）</li>
            <li>特别指定球员人数的变化（32人→52人，2016-17→2019-20）：FIBA公布资料</li>
            <li>
              B.LEAGUE选秀（第1回2026年1月29日，大学生的参选申请、指名与谈判权）：B.LEAGUE官方《特定新人球员选择会议（选秀）规程》
              https://www.bleague.jp/files/user/about/pdf/r-50.pdf ／ 官方选秀指南 https://www.bleague.jp/draft2026/about/
            </li>
            <li>W联赛提前签约（2016-17赛季导入）：基于W联赛注册规程的公开信息</li>
            <li>インカレ转播的转移（2025年：男子J SPORTS点播全部48场，女子UNIVAS官方YouTube会员限定16场／2026年：女子只有半决赛以后4场）：J SPORTS官方网站的大学篮球指南，以及基于赛事转播指南的报道</li>
            <li>关东大学联赛的转播（男子一级全部比赛，J SPORTS点播）：J SPORTS官方年度转播预定</li>
            <li>关西学生联赛的转播（男子一级全部比赛在联合会官方YouTube免费转播）：关西学生篮球联合会／FASTBREAKS的转播指南</li>
            <li>NCAA参与统计（2024-25：第一级别男子356支球队、5,769人，女子354支球队、5,153人，高中→第一级别约1.1%）：基于NCAA Sports Sponsorship and Participation Rates Report及NCAA公布资料的汇总</li>
            <li>
              富永启生的经历（Ranger College→内布拉斯加大学）：内布拉斯加大学官方球员档案
              https://huskers.com/sports/mens-basketball/roster/player/keisei-tominaga
            </li>
            <li>
              NCAA第一级别的日本球员数（2026-27开幕时点：男子6人、女子4人）：Denju的统计（单一出处）
              https://denju.io/news/ncaa-season-opens-with-six-japanese-mens-players-and-four-womens-players-6d387782-18ad-4caa-9f63-b2567d7e1cd1
            </li>
            <li>八村塁的经历（明成高中、贡萨加大学、2019年选秀第9顺位）：在RBA《日本青少年篮球发展白皮书 2027》第1章中确认（与「当前位置①」出处6相同）</li>
          </ol>
        </div>
      </div>
      <MediaNextNavCn current="position-02" />
    </article>
  );
}
