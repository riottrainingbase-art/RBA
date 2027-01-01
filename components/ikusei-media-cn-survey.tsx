import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_CN } from "./ikusei-media-cn";
import { MediaNextNavCnWorld } from "./ikusei-media-cn-world";

/*
 * Simplified Chinese editions of the survey-based articles added
 * 2027-01-01. Full-parity translations of components/ikusei-media-survey.tsx
 * (MediaPosition03Article / MediaPosition04Article /
 * MediaPrefecture01Article / MediaPrefecture02Article): body, stat grids,
 * pull quotes and source lists complete, URLs byte-identical to the
 * Japanese originals. Every figure traces to the 47-prefecture U12 survey
 * of 2027-01-01. This file only ADDS components; existing files untouched.
 */

function ArticleHeadCn({
  kicker,
  title,
  metaNote,
}: {
  kicker: string;
  title: string;
  metaNote: string;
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
        {metaNote}
      </p>
      <p className={styles.disclosure}>
        披露：本文为RBA运营的媒体「{MEDIA_BRAND_CN}」的文章。编辑方针已在「
        <Link href="/ja/media/about">关于本媒体</Link>」（日文版）中公开。
      </p>
    </header>
  );
}

/*
 * POSITION 03 — U12 registration numbers are published by only 5 of 47
 * prefectures, and no prefecture mentions U12 regional transition.
 */
export function MediaPosition03ArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="数据文章 / POSITION 03"
          title="当前位置③——U12的地基，还没有被数清"
          metaNote="只调查了47个都道府县篮球协会在官方网站上公开的信息（2027年1月1日调查）。文中数字全部标注出处。"
        />

        <div className={styles.body}>
          <p>
            第1回里写过，日本青训的地基是注册球员约58万人。那么，作为入口的U12，在每个县各有多少人？我们把47个都道府县的协会网站全部查了一遍，找这个答案。
          </p>
          <p>先写结论。各县的注册数，几乎没有公布到台面上。</p>

          <h2>公布的，只有5个县</h2>
          <p>
            能在协会的官方资料里确认到U12注册球队数或球员数的，是47个县里的5个县。神奈川县541支球队、11,501人（2024年度，U12部会全体会资料）。静冈县213支球队、4,390人（2025年度，U12部会总会资料）。新泻县166支球队（2025年度事业报告书，未公布球员数）。岛根县合计89支球队（大赛要项中各地区注册数的合计，未公布球员数）。爱知县112支球队、2,381人（协会公布值，截至2026年6月21日）。
          </p>
          <p>剩下的42个县，协会网站上没有公布注册数。大赛的参赛名额、按地区的明细有公布，但全县一共多少支球队、多少人，没有写。</p>
          <div className={styles.statGrid} role="group" aria-label="本文的主要数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>5县 / 47县</p>
              <p className={styles.statLabel}>公布U12注册数的县</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>11,501人</p>
              <p className={styles.statLabel}>神奈川县的U12注册球员（2024年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>4,390人</p>
              <p className={styles.statLabel}>静冈县的U12注册球员（2025年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>0县 / 47县</p>
              <p className={styles.statLabel}>对U12向社区转移有官方提及的县</p>
            </div>
          </div>
          <p className={styles.statNote}>出处见文末出处栏。</p>
          <p>
            数字的性质，各县不同。新泻的166支球队，是“4月上旬时点的加盟数”。岛根的89支球队，不是协会公布的合计，而是把大赛要项里各地区的注册数加出来的。爱知的数字，是通过转述协会公布值的二手汇总确认的。并排放在同一张表里，也不是同一把尺子量出的数字。读的时候，要把这个差别一起读进去。
          </p>

          <h2>没有总数，也能读出分布的县</h2>
          <p>
            福岛县没有公布注册总数。但县大赛的地区名额分配，要项里写明“按各地区注册球队数比例分配”，分布读得出来。男子名额是县北7、县中6、县南2、会津4、磐城4、相双1。县北与县中厚，相双只有1个名额。没有总数，也能看出孩子在哪里、哪里薄。公布的形式，不止一种。
          </p>

          <h2>向社区转移这个词，还没有出现</h2>
          <p>
            还有一样东西没有找到。面向U12的“向社区转移”“向俱乐部转移”的官方提及。47个县，全部没有确认到。
          </p>
          <p>
            确认到的“转移”，只有组织层面的。冲绳县公布了从旧迷你篮球联盟向县协会U12部会一元化整合的经过。兵库县的旧联盟在2020年解散，作为协会的U12部会重新出发。两个都是运营一侧的改组，不是孩子承接方的话题。
          </p>
          <p>
            初中社团活动向社区转移，几乎每天都有报道。而在它的入口U12这一层，承接方怎么办，这个话题还没有出现在协会的台面上。讨论要开始，先要有词出现在台面上。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>孩子今天也在体育馆里。只是没有被数进去而已。</p>
          <p>
            没有数字，不等于没有现场。神奈川的11,501人，和没有公布数字的县的孩子们一样，周末都在体育馆里。在谈地基有多大之前，先需要的是数地基的机制。下一回，谈比赛形态的变化——联赛化与视频直播的空白（
            <Link href="/zh-cn/media/position-04">当前位置④</Link>）。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              47个都道府县调查的方法与整体结果：RBA「成长现场」编辑部调查（2027年1月1日）。入口为JBA官方“都道府县协会·大区协会”页面。只使用各县协会官方网站，以及协会链接的U12部会网站的公开信息
            </li>
            <li>
              神奈川县（541支球队／11,501人，2024年度）：神奈川县篮球协会U12部会 全体会资料（2025年4月7日）
              https://kanagawamini.net/wp-content/uploads/2025/04/0_2025年度-神奈川県バスケットボール協会U12部会全体会_一式_20250407.pdf
            </li>
            <li>
              静冈县（213支球队／4,390人，2025年度）：静冈县篮球协会 2025年度县U12部会总会资料
              https://sbba.or.jp/wp-content/uploads/2026/03/2025年度県U12部会総会資料（承認後）.pdf
            </li>
            <li>
              新泻县（166支球队，2025年度·4月上旬加盟数）：新泻县篮球协会 2025年度事业报告书
              https://niigata-basketball.jp/wp/wp-content/themes/nbba/images/about/2025年度_事業報告書.pdf
            </li>
            <li>
              岛根县（合计89支球队）：第51回岛根县迷你篮球大赛要项（各地区注册数的合计）
              https://shimane.pba-japanbasketball.jp/wp-content/uploads/2025/11/450759179a6b27a085abeabb3e399e6a.pdf
            </li>
            <li>
              爱知县（112支球队／2,381人，截至2026年6月21日）：通过转述爱知县篮球协会公布值的二手汇总确认（原典页面为爱知县篮球协会官方网站）
              https://aichibasketball.jp/
            </li>
            <li>
              福岛县的地区名额（男子：县北7·县中6·县南2·会津4·磐城4·相双1）：福岛县U12夏季杯锦标赛大赛要项（地区名额写明“按各地区注册球队数比例分配”）
              https://fukushima.pba-japanbasketball.jp/wp-content/uploads/2026/06/4aa207c717bc088d92f4b80cfb4a9c73.pdf
            </li>
            <li>冲绳县的组织一元化、兵库县的联盟解散与U12部会化：各县协会的官方公布（记录于调查笔记）</li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/position-03">日文版</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="position-03" />
    </article>
  );
}

/*
 * POSITION 04 — U12 leagues now run in roughly 30 prefectures, while the
 * national tournament is fully streamed and prefectural qualifiers are not
 * streamed at all. Streaming of qualifiers is carried by local TV / own
 * channels. All figures from the same 47-prefecture survey.
 */
export function MediaPosition04ArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="数据文章 / POSITION 04"
          title="当前位置④——比赛变多了，县预选赛却没有直播"
          metaNote="基于47个都道府县篮球协会官方网站的调查（2027年1月1日）。文中数字全部标注出处。"
        />

        <div className={styles.body}>
          <p>
            U12正式比赛的形态正在变。不再只有输了就结束的淘汰赛，用联赛保证比赛场次的县多了起来。从47个县的调查里，把增加比赛的办法，和另一处空白——视频——并排写出来。
          </p>

          <h2>联赛化，约30个县</h2>
          <p>
            正式公布了县级U12联赛的，约30个县。形态各县不同。东京都分A·B·C·D四个级别，2025年度打了前期（5月24日到7月27日）与后期（8月30日到11月3日）的循环联赛。宫城县在县内8个地区办联赛，并用交流赛给上场机会少的球员和低年级学生也准备比赛。
          </p>
          <p>
            也有把联赛与大赛直接挂钩的县。岐阜县是两层结构：参加前期联赛是夏季大赛的条件，参加后期联赛是冬季大赛的条件。三重县是按实力分M1·M2·M3的三层联赛。佐贺县组了3月到9月的全年联赛。兵库县在前期·后期联赛之外加了U10联赛，并与县DC、地区DC联动。
          </p>
          <p>共同点是：和实力接近的对手比赛，输了也还有下一场。制度一侧开始选一种和单场定胜负的紧张感不同的培养方式。</p>
          <div className={styles.statGrid} role="group" aria-label="本文的主要数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>约30县</p>
              <p className={styles.statLabel}>公布县级U12联赛的县</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>144场</p>
              <p className={styles.statLabel}>第57回全国迷你篮球大赛正赛的直播场次（男女全部比赛）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>0件</p>
              <p className={styles.statLabel}>县预选赛的Basket LIVE直播告知（47县调查）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>全47县</p>
              <p className={styles.statLabel}>冬季杯都道府县预选赛·决赛的观看链接（JBA官方页面）</p>
            </div>
          </div>
          <p className={styles.statNote}>出处见文末出处栏。</p>

          <h2>正赛全场直播，县预选赛是零</h2>
          <p>
            说视频。全国迷你篮球大赛的正赛，第57回（2026年3月）男女全部144场比赛都在Basket LIVE上直播。回看持续到2027年3月26日。
          </p>
          <p>
            而它前面的都道府县预选赛，不在Basket LIVE的直播范围内。我们把47个县的协会网站全部确认了一遍，县预选赛的直播告知是零。高中冬季杯的都道府县预选赛，全部47个县的决赛在JBA官方页面上都附了观看链接。U18有的机制，U12没有。
          </p>

          <h2>在播的，是本地</h2>
          <p>
            县预选赛也不是哪里都不播。承担的是本地电视台和协会自己。静冈县把相当于县预选赛的丰田联合静冈杯决赛放上了地面电视播出。山梨县用AI摄像机把县预选赛全部93场比赛做了VOD点播。大分县用协会自有的“OBA Live”（YouTube）直播U12决赛等比赛，北海道把全道迷你篮球的半决赛·决赛放在HTB的YouTube上直播。
          </p>
          <p>
            青森县由青森朝日放送把县预选赛四分之一决赛以后的比赛放到网上录播，长崎县由NCC长崎文化放送直播决赛阶段的联赛。神奈川县是神奈川电视台的播出，加上朝日新闻社的视频分发。富山县在协会的官方资料里写明，四分之一决赛以上的直播“正在研究”。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>县预选赛，是一个县的青训现状最浓地显形的地方。</p>
          <p>
            全国大赛是到达点。但孩子们日常的比赛，聚集在县预选赛这一边；考虑升学路径的家长最先想看的，也应该是这一边。这一边，在全国范围内并不统一地被拍下来。记录的一方要到现场去，理由就在这里。各大赛的直播情况，汇总在「
            <Link href="/zh-cn/media/competitions">赛事索引</Link>」里。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              东京都的四级别联赛（2025年度日程）：东京都篮球协会 2025联赛指南
              https://tokyo.pba-japanbasketball.jp/wp-content/uploads/2025/04/2025league_guide-1.pdf
            </li>
            <li>
              宫城县的8地区联赛：JBA刊载的宫城县U12部会资料
              https://www.japanbasketball.jp/wp-content/uploads/04_miyagi_PBAU12_4_20260401ver.pdf
            </li>
            <li>
              岐阜县的两层结构：岐阜县篮球协会U12部会资料
              https://gifu.pba-japanbasketball.jp/wp-content/uploads/2026/03/48df517c71c6ae576b4b580ea7ef74d8-1.pdf
            </li>
            <li>
              三重县的M1/M2/M3联赛：三重县篮球协会U12资料
              https://mie.pba-japanbasketball.jp/wp-content/uploads/2025/12/4f40587560fb8fe41df01e25d2b59a87.pdf
            </li>
            <li>
              佐贺县的全年联赛（3月到9月）：佐贺县篮球协会 2025年度竞技日程表
              https://saga.pba-japanbasketball.jp/wp-content/uploads/2025/06/6e1c73e1fc43df6d94c5ee0168e8b4a4.pdf
            </li>
            <li>
              第57回全国迷你篮球正赛全部144场比赛直播与回看期限（到2027年3月26日）：JBA发布及冲绳县篮球协会的直播告知（调查确认）
            </li>
            <li>
              冬季杯都道府县预选赛·全47县决赛的观看链接：JBA官方 都道府县预选赛页面
              https://wintercup2026.japanbasketball.jp/areagames/
            </li>
            <li>
              县预选赛的视频化（静冈·山梨·大分·北海道·青森·长崎·神奈川·富山）：各县协会官方网站的告知（2027年1月1日调查确认。详情记录于调查笔记）
            </li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/position-04">日文版</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="position-04" />
    </article>
  );
}

/*
 * PREFECTURE 01 — Shizuoka. The survey's most transparent prefecture:
 * registration counts published every year, by sex, with the previous
 * year's figures alongside.
 */
export function MediaPrefecture01ArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="各县迷你篮球事情 / PREFECTURE 01"
          title="各县迷你篮球事情① 静冈县——每年都公布注册数的县"
          metaNote="基于县协会的官方资料。文中数字全部标注出处。"
        />

        <div className={styles.body}>
          <p>
            追踪各县U12情况的连载，第一篇是静冈县。理由很简单：这是数字公布得最全的县。
          </p>
          <p>
            静冈县的U12注册，2025年度为213支球队、4,390人。男子104支球队、2,302人，女子109支球队、2,088人。数字按男女分开，登在U12部会的总会资料里。上一年度是217支球队、4,481人。略有减少。减少那一年的数字，也出现在同一张表里。
          </p>
          <div className={styles.statGrid} role="group" aria-label="本文的主要数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>213支球队</p>
              <p className={styles.statLabel}>静冈县的U12注册球队（2025年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>4,390人</p>
              <p className={styles.statLabel}>静冈县的U12注册球员（2025年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>217支球队</p>
              <p className={styles.statLabel}>上一年度（2024年度）的注册球队</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>3个支部</p>
              <p className={styles.statLabel}>东部·中部·西部的支部制</p>
            </div>
          </div>
          <p className={styles.statNote}>出处见文末出处栏。</p>

          <h2>机制，是支部与联赛</h2>
          <p>
            县内分东部·中部·西部3个支部。有支部联赛，各支部的前8名球队汇集到县联赛支部对抗赛（2026年7月11日·12日，北里Arena富士）。县大赛一年办两次，U12锦标赛（丰田联合静冈杯）经支部预选后进入县预选（11月22日），决赛于12月6日在滨松Arena举行。
          </p>

          <h2>视频，也是协会设计的</h2>
          <p>
            静冈在视频方面也突出。U12锦标赛的决赛在地面电视上播出。高中的冬季杯县预选，男女决赛在Basket LIVE上直播，最后两天由有线电视直播全部比赛，男子决赛还有静冈朝日电视台的录播。把孩子的比赛做成“能被看到的东西”，这份设计在协会一侧。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>公布数字的县，减少的时候也不藏。</p>
          <p>
            从217到213。4支球队的减少，是想藏就能藏的大小。而它把数字和上一年度并排，放到了台面上。这个姿态，让静冈的数字成了“能用的数字”。下一回，是数字读法最难的县——新泻县（
            <Link href="/zh-cn/media/prefecture-02">各县迷你篮球事情②</Link>）。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              注册数（2025年度 213支球队／4,390人，上一年度 217支球队／4,481人）：静冈县篮球协会 2025年度县U12部会总会资料
              https://sbba.or.jp/wp-content/uploads/2026/03/2025年度県U12部会総会資料（承認後）.pdf
            </li>
            <li>
              大赛日程·支部对抗赛：同总会资料及静冈县篮球协会官方网站
              https://sbba.or.jp/
            </li>
            <li>
              冬季杯县预选的直播（Basket LIVE／有线电视全部比赛直播／静冈朝日电视台录播）：静冈县篮球协会的大赛展望资料
              https://sbba.or.jp/wp-content/uploads/2026/09/WC2026男女大会展望【ダイジェスト版】.pdf
            </li>
            <li>U12锦标赛决赛的地面电视播出：静冈县篮球协会官方网站的告知（2026年12月23日文章，2027年1月1日调查确认）</li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/prefecture-01">日文版</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="prefecture-01" />
    </article>
  );
}

/*
 * PREFECTURE 02 — Niigata. Registered teams fell from 256 to 166 in the
 * association's own business report — but both figures are early-April
 * counts, and the article is built around that caveat.
 */
export function MediaPrefecture02ArticleCn() {
  return (
    <article>
      <div className={styles.wrap}>
        <ArticleHeadCn
          kicker="各县迷你篮球事情 / PREFECTURE 02"
          title="各县迷你篮球事情② 新泻县——“一年减少90支球队”这个数字"
          metaNote="基于县协会的官方资料。文中数字全部标注出处。"
        />

        <div className={styles.body}>
          <p>
            新泻县篮球协会的事业报告书里，有一个醒目的数字。U12的注册球队数，从2024年度的256支球队，到2025年度变成166支球队。男子从136支到92支，女子从120支到74支。一年减少了90支球队。
          </p>
          <p>
            不过，这个数字有留保。166和256，都是“4月上旬时点的加盟数”的比较。年度中途加盟的球队计入到什么程度、是不是全年的确定值，只看事业报告书判断不了。减少的是球队，还是数数的时点不同。先确认这个，再谈惊讶的顺序。这篇文章带着这个留保，介绍这个数字。
          </p>
          <div className={styles.statGrid} role="group" aria-label="本文的主要数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>256支球队</p>
              <p className={styles.statLabel}>新泻县的U12注册（2024年度·4月上旬时点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>166支球队</p>
              <p className={styles.statLabel}>新泻县的U12注册（2025年度·4月上旬时点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>5个支部</p>
              <p className={styles.statLabel}>上越·中越·下越·新泻·佐渡</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>男女各16支球队</p>
              <p className={styles.statLabel}>县U12锦标赛的参赛规模</p>
            </div>
          </div>
          <p className={styles.statNote}>出处见文末出处栏。</p>

          <h2>结构，是清楚的县</h2>
          <p>
            新泻的大赛组织方式很明快。上越·中越·下越·新泻·佐渡5个支部先打预选，再进县大赛。各支部的参赛名额分配写在要项里。县U12锦标赛（Honda Cars长冈杯第48回）男女各16支球队。县U12联赛（前期）也有，淘汰赛与联赛两样都有。
          </p>

          <h2>入口，与它的前方</h2>
          <p>
            新泻还有一个对照鲜明的数字。RBA在2027年1月做的全国临床教学市场调查里，新泻县的U15俱乐部注册为2,027人，全国第2位。初中年龄段“在外面学”的土壤，在全国也算厚的。
          </p>
          <p>
            入口的U12注册看上去在变细，它前方的U15俱乐部却厚。如果U12的入口真的在变细，几年后U15的土壤也会受影响。反过来，如果166只是取数时点的问题，结论就不同。是哪一种，等下一年度的事业报告书在相同时点公布数字，就能看出来。新泻的数字，只看一年读不懂。这是一个值得接着看的县。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出处</h2>
          <ol>
            <li>
              注册球队数（2024年度256支球队／2025年度166支球队，均为4月上旬加盟数）：新泻县篮球协会 2025年度事业报告书
              https://niigata-basketball.jp/wp/wp-content/themes/nbba/images/about/2025年度_事業報告書.pdf
            </li>
            <li>
              县U12锦标赛的规模（男女各16支球队）：第48回新泻县U12锦标赛大赛要项
              https://niigata-basketball.jp/wp/wp-content/uploads/2025/11/9c205bbb78c51ed87f0e69bdda68766b.pdf
            </li>
            <li>
              县U12联赛·支部名额分配：新泻县篮球协会 县U12联赛要项
              https://niigata-basketball.jp/wp/wp-content/uploads/2026/06/936839236bdc0bfd7b8e152abe35117a.pdf
            </li>
            <li>
              U15俱乐部注册2,027人（全国第2位）：RBA 全国临床教学市场调查（2027年1月1日）。这是RBA自身的调查，不是协会公布值
            </li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          用其他语言读本篇：<Link className={styles.textLink} href="/ja/media/prefecture-02">日文版</Link>
        </p>
      </div>
      <MediaNextNavCnWorld current="prefecture-02" />
    </article>
  );
}
