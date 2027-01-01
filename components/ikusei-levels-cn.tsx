import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_CN } from "./ikusei-media-cn";
import { MEDIA_BRAND_ROMAJI } from "./ikusei-media";
import { TIER_LABEL_ZH } from "./ikusei-competitions-cn";
import { COMPETITIONS } from "./competitions-data";

/*
 * Levels desk — 成长现场「分年龄层级」(Simplified Chinese edition).
 * Full parity with the Japanese edition (./ikusei-levels.tsx): same data,
 * same template, same source lists — not a summary.
 * Governing doc: ~/workspace/proactivity/rba-media-domestic-2027-01-01/LEVEL_MAP.md
 * Numbers' sources of truth: the pack's desks (prefecture survey,
 * DATA_POSITION_01, WORLD_BENCHMARKS.md, UNIVERSITY_DESK.md). Flags
 * （单一来源／二次汇总）are preserved in translation.
 * Competition names follow tournaments.csv (name_zh_cn).
 * Staging only — not yet promoted to production.
 */

export type LevelBlockCn = readonly ["h" | "p", string];

export interface LevelNumberCn {
  label: string;
  value: string;
  note: string;
}

export interface LevelReadingCn {
  href: string;
  cat: string;
  title: string;
  summary: string;
}

export interface LevelCn {
  slug: string;
  key: string;
  cat: string;
  title: string;
  oneLine: string;
  positionLine: string;
  lead: readonly string[];
  structure: readonly LevelBlockCn[];
  numbers: readonly LevelNumberCn[];
  numbersNote?: string;
  benchmarkIntro: readonly string[];
  benchmarkRows: readonly LevelNumberCn[];
  benchmarkNote?: string;
  competitionSlugs: readonly string[];
  reading: readonly LevelReadingCn[];
  sources: readonly string[];
}

const CATEGORY_ZH_LOCAL: Record<string, string> = {
  "プロ": "职业",
  "代表": "国家队",
  "オープン": "公开",
  "大学": "大学",
};
const catZhLocal = (v: string) => CATEGORY_ZH_LOCAL[v] ?? v;

function competitionCnBySlug(slug: string) {
  return COMPETITIONS.find((c) => c.slug === slug);
}

export const LEVELS_CN: readonly LevelCn[] = [
  {
    slug: "u12",
    key: "u12",
    cat: "U12／迷你篮球",
    title: "U12（迷你篮球）——入口最宽。但数字几乎没有公开",
    oneLine: "入口最宽。但数字几乎没有公开。",
    positionLine: "注册地基是58万人。而最底层的实数，在47个都道府县中有42个没有公开。",
    lead: [
      "日本青训从这里开始。入口是以学区为单位的迷你篮球球队，它是JBA约58万注册球员这个地基的最底层。",
      "然而，这个年龄段的数字，公开得出乎意料地少。成长现场对47个都道府县的协会网站做了全数调查，公布了注册球队数与球员数的，只有5个县。人们常说，入口之宽是日本的强项。但这份宽，其实并没有被真正测量过。",
    ],
    structure: [
      ["h", "路径只有一条。但运营形态因县而异"],
      ["p", "U12的路径事实上只有一条：进入本地的迷你篮球球队，经过地区大会、县大会，通向全国迷你篮球大会（第58回在2027年3月）。它不是学校的社团活动，运营靠体育少年团、本地教练与家长支撑。"],
      ["p", "县大会的规模以男女各24〜32支球队为标准。近年来，另行设立全年制U12联赛并予以官方公布的县，已扩大到约30个。设计因县而异：宫城是县内8个地区联赛，东京是A〜D的实力分级四级联赛，三重是实力分级三级联赛，兵库则是前后两期联赛与U10联赛、育成中心（DC）联动。同被称作“迷你篮球”的年龄段，内容因县而完全不同。"],
      ["h", "社区转移的浪潮，还没有到达这里"],
      ["p", "初中的社团活动正在向社区转移，但关于U12，社区转移、俱乐部转移的官方表述，在47个都道府县中一个都没有确认到（2027年1月1日调查）。能确认到的“转移”，只有旧迷你篮球联盟向县协会U12部会的一元化（冲绳、兵库）。如何设计小学生的承接场所，在协会的公开信息层面，还是一个尚未被语言化的空白。"],
      ["h", "与上一年龄段的连接"],
      ["p", "U12的出口，直接连接U15入口的选择：升入初中后，是进学校社团，还是进社区俱乐部。一些县还设有U10／U8的普及措施（未注册者也可参加的赛事）。入口的设计，直接决定下一个年龄段地基的厚度。"],
    ],
    numbers: [
      { label: "JBA注册球员总数", value: "约58万人（2024年度）", note: "JBA官方资料（2025年3月1日时点）。U12是这个地基的最底层" },
      { label: "公布注册球队数与球员数的县", value: "47个都道府县中仅5个", note: "成长现场47都道府县调查（2027年1月1日）。其余42个县在协会网站上没有公布" },
      { label: "神奈川县（公布值中最大）", value: "541支球队／11,501人", note: "2024年度，U12部会全体会资料。前一年度（537支球队／11,146人）亦有并记" },
      { label: "静冈县", value: "213支球队／4,390人", note: "2025年度，U12部会总会资料。每年公布，透明度为全国之最" },
      { label: "新潟县", value: "166支球队（球员数未公布）", note: "2025年度·4月上旬加盟数。较前一年度256支球队大幅减少（附时点值保留说明）" },
      { label: "岛根县／爱知县", value: "89支球队／112支球队·2,381人", note: "岛根为赛事规程中各地区注册数之合计。爱知经由协会公布值的二次转载" },
      { label: "官方公布U12联赛的县", value: "约30个", note: "同调查。有的县把参加联赛作为参加县大会的条件（岐阜）" },
      { label: "社区转移·俱乐部转移的官方表述", value: "0／47县", note: "同调查。U12的承接问题，尚未被语言化" },
      { label: "全国迷你篮球县预选赛的转播告知（Basketball LIVE）", value: "0／47县", note: "同调查。全国大会本身全144场比赛均有转播（第57回）。县预选赛的影像化由地方电视台与协会自有转播先行" },
    ],
    benchmarkIntro: [
      "U12没有FIBA的国际赛事，也没有世界排名。FIBA的分年龄赛事从U16开始。也就是说，这个年龄段日本的“相对位置”，无法用胜负来衡量。",
      "能衡量的是入口的宽度与组织的方式。德国篮协（DBB）的会员统计按年龄段公布，18岁以下约占全体59%——这一点可以确认。而日本，注册总数虽有公布，年龄段的构成却无法以公开形式获得。“测量方式的差异”本身，就是这个年龄段的现状。",
    ],
    benchmarkRows: [
      { label: "国际赛事与排名", value: "不存在", note: "FIBA分年龄赛事以U16为最低类别。U12单独的国际指标在结构上不存在" },
      { label: "注册·会员总数", value: "日本 约58万人（年龄段构成未公布）", note: "德国 DBB会员288,444人，其中18岁以下169,590人（DOSB《Bestandserhebung 2025》。年龄段合计为编辑部汇总）" },
      { label: "入口的组织", value: "以学区为单位的迷你篮球球队（少年团·社区俱乐部）", note: "德国的入口是社区俱乐部（Verein）。台湾的入口是小学体育班与学校联赛（世界青训图景·台湾篇）" },
      { label: "迷你篮球规则", value: "JBA迷你篮球规则（2015年改革后为现行形态）", note: "德国DBB同样把迷你规则定为联盟规则。年龄划分与规则设计是各国联盟的公布事项" },
    ],
    benchmarkNote: "这个年龄段的尺度不是“结果”，而是“设计”。因此成长现场先把47个都道府县的设计差异做成了地图。",
    competitionSlugs: ["national-mini"],
    reading: [
      {
        href: "/zh-cn/media/competitions/national-mini",
        cat: "赛事索引",
        title: "第58届麦当劳全国迷你篮球大会",
        summary: "U12的顶点。包括县预选赛没有转播这一空白在内，记录这项赛事的位置。",
      },
      {
        href: "/zh-cn/media/position-01",
        cat: "数据专栏",
        title: "当前位置①——用世界的尺度，衡量日本的青训",
        summary: "写下58万人的地基、以及其构成无法被测量的现实的连载第一篇。",
      },
      {
        href: "/zh-cn/media/levels/u15",
        cat: "分年龄层级",
        title: "U15（中学·俱乐部）——三条路径，第一次并行",
        summary: "U12的出口所连接的年龄段。三条路径的入口在这里分岔。",
      },
      {
        href: "/zh-cn/media/world-germany",
        cat: "世界青训图景",
        title: "德国——不是学校，而是俱乐部在育人",
        summary: "这个年龄段的尺子所用的德国会员统计（DOSB）出自这里。入口的组织方式完全不同的一个国家。",
      },
    ],
    sources: [
      "JBA注册球员数 约580,000人（2024年度）：日本篮球协会 官方资料（2025年3月1日时点）",
      "47个都道府县的注册公布·联赛·转播状况：成长现场《47都道府县协会 迷你篮球（U12）公开数据调查》（2027年1月1日，各县协会官方网站。出处URL按事实逐条记录于调查CSV）",
      "德国DBB会员数与年龄构成：DOSB《Bestandserhebung 2025》（转载世界青训图景·德国篇出处表。18岁以下为年龄段表的编辑部汇总）",
      "FIBA分年龄赛事类别（U16为最低）：FIBA官方赛事体系（WORLD_BENCHMARKS.md §1注记）",
    ],
  },
  {
    slug: "u15",
    key: "u15",
    cat: "U15／中学·俱乐部",
    title: "U15（中学·俱乐部）——三条路径，第一次并行",
    oneLine: "三条路径，第一次并行。",
    positionLine: "在亚洲，男子是第4〜5位，女子是领奖台的常客。同一个年龄段，男女的位置不同。",
    lead: [
      "U15是日本青训结构暴露得最明显的年龄段。初中的社团活动、社区俱乐部、B联赛的青训队——三条路径第一次并行，孩子（实际上是家庭）要在这里选择入口。",
      "顶点的赛事也有三个，性质各不相同。而正处在社区转移进程之中的，也是这个年龄段。",
    ],
    structure: [
      ["h", "三条路径，与三个顶点"],
      ["p", "社团活动在学校里面，社区俱乐部在学校外面，B.LEAGUE青训在职业俱乐部之下。B联赛U15青训队有51支（B.LEAGUE公布，2025年9月）。有专任教练的环境，在全国只有这么多。"],
      ["p", "赛事的顶点有三个：京王Jr.冬季杯（全国U15锦标赛，社团、俱乐部、B联赛青训站在同一块场地上）、全中（全国中学校大会，学校的赛事）、B.LEAGUE U15 CHAMPIONSHIP（仅B联赛青训）。“U15日本第一”有三种含义，这本身就说明了这个年龄段的结构。"],
      ["h", "社区转移的最前线"],
      ["p", "社团活动的社区转移，正在改变这个年龄段路径的数量。作为承接方的社区俱乐部如何设计，各自治体各不相同，转移的速度与质量因居住地而异。在U12尚未被语言化的承接问题，到U15已经成为现实的设计问题。"],
      ["h", "与上一年龄段的连接"],
      ["p", "U15的出口，是高中的社团、与高中合作的俱乐部、以及升入B联赛青训U18。从哪条路径来，下一个入口的样子就不同。访谈第一篇选择公立初中的社团顾问，正是为了了解这个年龄段的判断与约束。"],
    ],
    numbers: [
      { label: "B.LEAGUE U15青训队", value: "51支", note: "B.LEAGUE公布（2025年9月）" },
      { label: "FIBA U16亚洲杯2025（男子）", value: "第4位", note: "FIBA官方最终排名。冠军为澳大利亚（四连冠）。三四名决赛92–93负于新西兰" },
      { label: "FIBA U16亚洲杯2023（男子）", value: "第5位", note: "FIBA官方最终排名。未能取得U17世界杯参赛资格（前四名）" },
      { label: "FIBA U16女子亚洲杯2025", value: "第3位＋赛事MVP（竹内美也）", note: "FIBA官方最终排名。冠军为澳大利亚（四连冠）" },
      { label: "FIBA U16女子亚洲杯2023", value: "第2位", note: "经由赛事汇总表（二次资料）" },
      { label: "FIBA U17女子世界杯", value: "2024年 第6位／2022年 第8位", note: "FIBA官方回顾。两届冠军均为美国" },
      { label: "FIBA U17世界杯（男子）", value: "2014年·2022年均为第14位／2024年未参赛", note: "FIBA官方赛事预览及最终排名" },
      { label: "U15注册的年龄段构成（全国）", value: "未公布", note: "JBA注册统计没有年龄与所属形态交叉的公布构成（当前位置①已明记的空白）" },
    ],
    benchmarkIntro: [
      "这个年龄段的到达点，可以用FIBA U16亚洲杯与U17世界杯来衡量。并排来看，男女的位置明显不同。男子在亚洲是第4〜5位，处在澳大利亚四连冠这堵墙的外侧。女子是亚洲第2〜3位的领奖台常客，还出过赛事MVP。",
      "在结构这把尺子上，德国的JBBL（U16联盟联赛，56支球队）是“站在学校之外的顶点联赛”，台湾的JHBL（国中联赛）是“站在学校里面的顶点联赛”。日本是三条路径并行，与两种类型都不同。",
    ],
    benchmarkRows: [
      { label: "U16亚洲杯（男子）", value: "日本 第4位（2025）／第5位（2023）", note: "两届冠军均为澳大利亚。U17世界杯参赛资格归前四名" },
      { label: "U16女子亚洲杯", value: "日本 第3位（2025）／第2位（2023）", note: "两届冠军均为澳大利亚。2025年日本球员获得赛事MVP" },
      { label: "U17女子世界杯", value: "日本 第6位（2024）", note: "冠军为美国。第2位加拿大、第3位西班牙" },
      { label: "顶点联赛的位置", value: "日本是社团·俱乐部·B联赛青训三路并行", note: "德国JBBL是俱乐部一侧的联盟联赛（56支球队）。台湾JHBL是学校联赛" },
    ],
    competitionSlugs: ["jr-winter-cup", "zenchu", "bl-u15-championship"],
    reading: [
      {
        href: "/zh-cn/media/competitions/jr-winter-cup",
        cat: "赛事索引／旗舰",
        title: "京王Jr.冬季杯2026-27——三条路径站在同一块场地的一周",
        summary: "社团、社区俱乐部、B联赛青训站在同一块场地上的U15日本第一决定战的预告篇。",
      },
      {
        href: "/zh-cn/media/levels/u18",
        cat: "分年龄层级",
        title: "U18（高中·B联赛青训）——13万人的学校，与655人的高速路",
        summary: "U15出口所连接的年龄段。落差在这里变得最大。",
      },
      {
        href: "/zh-cn/media/position-01",
        cat: "数据专栏",
        title: "当前位置①——用世界的尺度，衡量日本的青训",
        summary: "写下58万人的地基与655人的细的连载第一篇。",
      },
    ],
    sources: [
      "B.LEAGUE青训队数（U15 51支）：B.LEAGUE公布（2025年9月）",
      "FIBA U16亚洲杯2025·2023（男子）最终排名：FIBA官方新闻（2025年9月7日／2023年9月24日）",
      "FIBA U16女子亚洲杯2025最终排名：FIBA官方新闻（2025年9月28日）。2023年经由赛事汇总表（二次资料）",
      "FIBA U17女子世界杯2024·2022排名：FIBA官方回顾。U17世界杯（男子）日本的排名：FIBA官方2026年赛事预览及2024年最终排名",
      "德国JBBL球队数：世界青训图景·德国篇（DBB规程等一手资料）",
      "国际指标正本：WORLD_BENCHMARKS.md §1（成长现场数据层，2027年1月1日）",
    ],
  },
  {
    slug: "u18",
    key: "u18",
    cat: "U18／高中·B联赛青训",
    title: "U18（高中·B联赛青训）——13万人的学校，与655人的高速路",
    oneLine: "13万人的学校，与655人的高速路。落差最大的年龄段。",
    positionLine: "FIBA青年世界排名，男子第29位、女子第6位。同一个国家内部，开了这么大。",
    lead: [
      "U18注册球员135,458人中，属于学校球队的占99.5%。在B联赛青训与俱乐部一侧的球员，只有655人。日本青训“宽阔的地基与细细的高速路”这一双重结构，在这个年龄段落差最大。",
      "再套上世界的尺子，还能看到另一个落差。在FIBA青年世界排名中，男子第29位，女子第6位。同一个国家的同一个年龄段，开了这么大。",
    ],
    structure: [
      ["h", "学校的顶点、选拔的顶点与俱乐部的顶点"],
      ["p", "学校的顶点是冬季杯（全国高中锦标赛）与全国高中综合体育大会。从都道府县代表决定战到全国，学校这条路径的粗细直接成为赛事的规模。选拔的顶点是U18日清食品联赛（顶级联赛与地区联赛），强校与俱乐部混合参赛。B联赛青训的顶点是B.LEAGUE U18系列赛事，而B联赛U18青训队只有40支（B.LEAGUE公布，2025年9月）。"],
      ["p", "2027年3月，NBA新星邀请赛（NBA Rising Stars Invitational）日本预选赛将新设立。这是海外赛事的尺子，第一次以国内预选赛的形式被带进来的一项赛事。"],
      ["h", "与上一年龄段的连接"],
      ["p", "U18的出口是大学（体育推荐·特待生是粗的一条）、B.LEAGUE（特别指定球员·选秀），以及海外的大学。八村塁的路径（明成高中→贡萨加大学→NBA），作为从学校路径通向世界出口的实例，被画在这个年龄段的地图上。但那是细细的高速路尽头的故事。在13万人中，能为大学之后做好进阶设计的球员是有限的。"],
    ],
    numbers: [
      { label: "U18注册球员", value: "135,458人", note: "台湾SPARTANS篮球学院的汇总（二次汇总）" },
      { label: "学校所属比例／俱乐部·B联赛青训一侧", value: "99.5%／655人", note: "同上（二次汇总）" },
      { label: "B.LEAGUE U18青训队", value: "40支", note: "B.LEAGUE公布（2025年9月）" },
      { label: "FIBA青年世界排名（男子）", value: "第29位（439.5分）", note: "FIBA官方排名页面（2027年1月1日确认）。第1位为美国。其后为西班牙、法国、澳大利亚、土耳其" },
      { label: "FIBA青年世界排名（女子）", value: "第6位（658.2分）", note: "FIBA官方排名页面（2027年1月1日确认）。第1位为美国" },
      { label: "FIBA U18亚洲杯（男子）", value: "2026年 第5位／2024年 第7位", note: "FIBA官方最终排名。两届冠军均为澳大利亚。2026年以一席之差错失U19世界杯参赛资格（前四名）" },
      { label: "FIBA U18女子亚洲杯", value: "2026年 第2位／2024年 第3位", note: "FIBA官方最终排名。2026年决赛82–83一分之差。冠军为澳大利亚" },
      { label: "FIBA U19世界杯", value: "男子 2023年 第8位（日本最高位）／2025年未参赛。女子 2025年 第6位", note: "FIBA官方最终排名" },
      { label: "美国高中篮球参加者", value: "903,952人（2023-24）", note: "NFHS官方调查。这是学校体育的参加者数，与JBA的注册数定义不同。不用于简单的大小比较" },
    ],
    benchmarkIntro: [
      "这个年龄段的尺子，FIBA青年世界排名表现得最直截：男子第29位，女子第6位。女子处在世界的顶层。男子在亚洲也处在U19世界杯参赛资格（亚洲前四名）门槛的正下方，2022年亚洲第2位→2024年第7位→2026年第5位，在这条线的周围来回移动。",
      "在结构一侧，美国是高中（州协会的注册有公布）与AAU民间市场并行，出口向大学一本化。德国的NBBL（U19，40支球队）·WNBL（24支球队）是俱乐部一侧的顶点联赛。日本“学校占99.5%”的形态，在主要国家中非常突出。",
    ],
    benchmarkRows: [
      { label: "青年世界排名", value: "男子 第29位／女子 第6位", note: "FIBA官方（2027年1月1日确认）。男女第1位均为美国" },
      { label: "U19世界杯（男子）", value: "2023年 第8位（最高位）／2025年未参赛", note: "参赛资格归U18亚洲杯前四名。日本处在门槛的正下方" },
      { label: "U18女子亚洲杯", value: "2026年 第2位（决赛一分之差）", note: "冠军澳大利亚（三连冠）。女子的位置是手能触到亚洲顶点的地方" },
      { label: "高中年龄段参加规模", value: "日本 U18注册 135,458人（二次汇总）", note: "美国 高中参加者 903,952人（NFHS，定义不同，仅作参考值）" },
      { label: "顶点联赛的位置", value: "日本以学校（冬季杯等）为主轴", note: "德国NBBL/WNBL在俱乐部一侧。台湾HBL是能坐满体育馆的学校联赛" },
    ],
    competitionSlugs: ["winter-cup", "winter-cup-qualifiers", "inter-high", "nissin-top-league", "nissin-block-league", "nba-rising-stars-qualifiers", "bl-u18-series"],
    reading: [
      {
        href: "/zh-cn/media/nba-question",
        cat: "特辑",
        title: "日本能培养出NBA球员吗——土壤与现状之间",
        summary: "用土壤与到达点的数字，写这个年龄段前方出口的问题。",
      },
      {
        href: "/zh-cn/media/competitions/winter-cup",
        cat: "赛事索引／旗舰",
        title: "SoftBank冬季杯2026",
        summary: "学校路径的顶点。包括从都道府县代表决定战开始的连接在内予以记录。",
      },
      {
        href: "/zh-cn/media/competitions/nba-rising-stars-qualifiers",
        cat: "赛事索引／旗舰",
        title: "NBA新星邀请赛 日本预选赛",
        summary: "世界的尺子被带进国内的、2027年3月新设的赛事。",
      },
      {
        href: "/zh-cn/media/world-taiwan",
        cat: "世界青训图景",
        title: "台湾——学校联赛能坐满体育馆的地方",
        summary: "同为学校主轴的青训，台湾的HBL走到了哪里。与日本U18的结构对照着读。",
      },
    ],
    sources: [
      "U18注册构成（135,458人／学校99.5%／俱乐部一侧655人）：台湾SPARTANS篮球学院的汇总（二次汇总）。经由RBA《日本青少年篮球发展白皮书 2027》注1",
      "B.LEAGUE青训队数（U18 40支）：B.LEAGUE公布（2025年9月）",
      "FIBA青年世界排名（男子·女子）：FIBA官方排名页面（2027年1月1日确认。页面上没有更新日期的显示）",
      "FIBA U18亚洲杯2026·2024（男女）最终排名、U19世界杯2023·2025（男女）最终排名：FIBA官方新闻",
      "美国高中篮球参加者：NFHS《High School Athletics Participation Survey 2023-24》",
      "国际指标正本：WORLD_BENCHMARKS.md §2（成长现场数据层，2027年1月1日）",
    ],
  },
  {
    slug: "university",
    key: "university",
    cat: "大学",
    title: "大学——是成了通过点，还是终点。最“看不见”的年龄段",
    oneLine: "制度开始向通过点移动。但其体量，无法测量。",
    positionLine: "注册只占全体约2%，12,315人。全日本大学锦标赛女子的小组赛阶段，连转播都不存在。",
    lead: [
      "高中毕业的球员去哪里？日本的大学篮球长久以来是“目的地”：打四年，毕业，成为教师或进入一般企业就业。职业是例外性的出路。",
      "这一前提，正从制度一侧开始移动。特别指定球员与B.LEAGUE选秀——在校期间与职业相连接的机制已经进入。但这个年龄段，“没有公布的数字”比其他任何年龄段都多。",
    ],
    structure: [
      ["h", "651支球队的日常，与80支球队的顶点"],
      ["p", "统括机构是全日本大学篮球联盟（JUBF）。注册球队为男子361支、女子290支（2025年，JUBF公布）。全国9个地区的学生联盟运营联赛，关东联赛2025年迎来第101届，关西是第100届。顶点的全日本大学篮球锦标赛（Incolle）由男女各40所学校参加。那是只有注册球队约一成多一点能站上的舞台。日常，在地区联赛里。"],
      ["h", "入口是特待与推荐"],
      ["p", "从高中到大学的入口，体育推荐·特待生制度是粗的一条。但制度的设计各大学完全不同，人数与金额都没有全国层面的统计。强校高中（全国高中综合体育大会、冬季杯的上位学校）流向强校大学，这样的人流由教练之间的网络支撑。没有公开数据能为其实态作证。"],
      ["h", "出口的制度变了"],
      ["p", "特别指定球员，是保留所属学校注册的同时可以出战B.LEAGUE正式比赛的制度，使用者从2016-17赛季的32人增加到2019-20赛季的52人（FIBA公布资料）。但比这更新的赛季总数没有公布。B.LEAGUE会发布个别的加盟消息，却不发布汇总数字。"],
      ["p", "2026年，B.LEAGUE选秀开始（第一届在2026年1月29日，第二届在2027年1月28日）。大学生可以在校提交申请成为指名对象，一旦被指名，谈判权归属俱乐部。女子没有选秀，W League的提前注册（early entry，以预计毕业＋已获录用为前提、可在毕业前注册的制度，2016-17赛季引入）是连接的机制。"],
      ["h", "“能被看到的量”的不对称"],
      ["p", "全日本大学锦标赛到2024年赛事为止由Basketball LIVE转播，之后离开。2025年赛事，男子由J SPORTS点播独家转播全部48场比赛（付费），女子是UNIVAS官方YouTube会员限定转播16场比赛。2026年赛事，女子只有半决赛、三四名决赛与决赛共4场比赛，小组赛与四分之一决赛没有转播。与高中冬季杯男女全118场比赛都有转播相比，大学的顶点存在“想看也看不到”的比赛。地区联赛也分成关东（J SPORTS转播全部比赛）与关西（联盟YouTube免费转播全部比赛）等不同设计，能把全国束在一起的形态还没有。"],
    ],
    numbers: [
      { label: "JBA注册“大学”类别", value: "12,315人（男子8,055／女子4,260）", note: "2024年度·JBA官方资料。约占注册全体（约58万人）的2%" },
      { label: "JUBF注册球队", value: "男子361支／女子290支", note: "2025年，JUBF／乐天集团共同公布" },
      { label: "全日本大学锦标赛参赛", value: "男女各40所学校", note: "JBA／JUBF公布（2025年赛事）。小组赛＋决赛阶段淘汰赛" },
      { label: "特别指定球员使用者", value: "32人（2016-17）→52人（2019-20）", note: "FIBA公布资料。比这更新的赛季总数没有公布" },
      { label: "B.LEAGUE选秀", value: "第一届 2026年1月29日／第二届 2027年1月28日", note: "B.LEAGUE官方规程。大学生可以在校提交申请" },
      { label: "全日本大学锦标赛的转播（2025年）", value: "男子 全部48场（J SPORTS点播）／女子 16场（UNIVAS会员限定）", note: "到2024年赛事为止为Basketball LIVE。2026年赛事女子只有4场（基于联盟转播指南的报道）" },
      { label: "NCAA一级的日本球员", value: "男子6人·女子4人（共10人）", note: "2026-27赛季开幕时点，Denju的汇总（单一来源）。八村塁、渡边雄太、富永启生（经由初级学院）等是可逐个确认的实例" },
      { label: "特待生的人数与金额（全国）", value: "无统计", note: "各大学各自的制度。不存在全国层面的汇总公布" },
      { label: "各大学毕业出路的比例", value: "未公布", note: "不存在把职业／教师／一般就业汇总在一起的统计" },
    ],
    benchmarkIntro: [
      "大学篮球的世界中心是美国的NCAA。仅一级就有男子356支球队·5,769人、女子354支球队·5,153人（2024-25，NCAA参加统计）。NCAA自身公布的参考值是：高中篮球球员中能到达一级的约1.1%。靠奖学金聚集，每年通过选秀更替。NCAA的大学，被彻底设计成“通过点”。",
      "日本的大学是按相反的设计成长起来的。前提是学位与毕业后的出路，职业入行是例外。向这样的日本，进入了特别指定与选秀这两项“通过点”的制度。但奖学金的全国性机制、大学体育的转播权市场，日本都还没有。制度的引进与地基的缺席。这两者并存，就是这个年龄段的现状。",
    ],
    benchmarkRows: [
      { label: "大学竞技者数", value: "日本 JBA“大学”类别 12,315人", note: "NCAA竞技者35,926人（2023-24，一级至三级）。注册制度定义不同，作为参考比较并记" },
      { label: "顶层（一级）的规模", value: "日本无相应类别的公布", note: "NCAA一级 男子356支球队·5,769人／女子354支球队·5,153人（2024-25，NCAA参加统计）" },
      { label: "从高中起的到达率", value: "同一队列的追踪值未公布", note: "美国为高中→一级约1.1%（NCAA公布的参考值）。日本用U18注册13.5万人与大学注册1.2万人简单比较则不足一成，但那不是追踪值" },
      { label: "在校期间的职业连接", value: "特别指定球员 32人→52人（2019-20为公布上的最新）", note: "NCAA没有相当于“在校期间出战职业比赛”的制度（制度本身是另一回事）" },
      { label: "选秀的输送管道", value: "B.LEAGUE选秀2026年开始", note: "2025年NBA选秀59个指名中，经由国际联赛的是13人（CBS Sports的汇总＝二次汇总）。大半经由美国的大学" },
    ],
    benchmarkNote: "大学是否成了通过点。在制度上是“开始成为”，在数字上是“尚无法确证”。把这两点都写出来，就是这个年龄段的现状（详见当前位置②《大学篮球是成了“通过点”吗》）。",
    competitionSlugs: ["incolle-archive", "bl-draft"],
    reading: [
      {
        href: "/zh-cn/media/levels/u18",
        cat: "分年龄层级",
        title: "U18（高中·B联赛青训）——13万人的学校，与655人的高速路",
        summary: "大学入口前一个年龄段。特待与推荐的主舞台，是这里的全国赛事。",
      },
      {
        href: "/zh-cn/media/competitions/incolle-archive",
        cat: "赛事索引／移交的记录",
        title: "全日本大学篮球锦标赛（Incolle）",
        summary: "作为从Basketball LIVE移交出去的赛事，记录其经过。",
      },
      {
        href: "/zh-cn/media/levels/exit",
        cat: "分年龄层级",
        title: "出口——58万人前方，有多少人",
        summary: "大学前方的一个层级。选秀与特别指定所连接到的那一端的数字。",
      },
    ],
    sources: [
      "JBA注册球员数（“大学”类别12,315人＝男子8,055／女子4,260，2024年度）：日本篮球协会 官方资料（2025年3月1日时点）",
      "JUBF注册球队数（男子361／女子290，2025年）：乐天集团与全日本大学篮球联盟的共同公布资料",
      "第77届全日本大学锦标赛概况（男女各40所学校）：JBA／JUBF公布（2025年）",
      "特别指定球员数的推移（32人→52人）：FIBA公布资料。比这更新的总数没有公布一事，由大学台调查（2027年1月1日）确认",
      "B.LEAGUE选秀规程（特定新人球员·申请·抽选方式）：B.LEAGUE官方《特定新人球员选拔会议（选秀）规程》／官方选秀指南",
      "全日本大学锦标赛转播的移交（2025年·2026年）：J SPORTS官方网站的大学篮球指南、赛事转播指南，以及基于联盟指南的报道（2026年女子部分）",
      "NCAA参加统计（2024-25：一级男子356支球队·5,769人、女子354支球队·5,153人、高中→一级约1.1%）及竞技者总数35,926人（2023-24）：NCAA官方公布·汇总",
      "NCAA一级的日本球员数（男子6人·女子4人）：Denju的汇总（单一来源）",
      "大学台调查正本：UNIVERSITY_DESK.md／文章稿：UNIVERSITY_01.md《当前位置②——大学篮球是成了“通过点”吗》（成长现场媒体包，2027年1月1日）",
    ],
  },
  {
    slug: "exit",
    key: "exit",
    cat: "出口／职业·国家队·海外",
    title: "出口——58万人前方，有多少人",
    oneLine: "国家队处在世界前列。但个人的到达，还在以个位数计。",
    positionLine: "FIBA排名男子第22位·女子第9位。另一方面，NBA开幕名单上的日本人只有1人。",
    lead: [
      "这是梯子的最后一个层级。B.LEAGUE、W League、国家队（AKATSUKI JAPAN），以及海外。58万人的地基前方，出口有几个、有多粗。",
      "套上世界的尺子，出口有两张脸。国家队的到达点很高。FIBA成年世界排名男子第22位（亚洲·大洋洲区域内第2位）、女子第9位。另一方面，以个人抵达世界顶级联赛的人数，还在以个位数计的阶段。",
    ],
    structure: [
      ["h", "职业的入口有三个"],
      ["p", "进入B.LEAGUE的入口有选秀、特别指定球员（在校期间出战）、自由谈判三种。联赛从2026-27赛季起重组为PREMIER／ONE／NEXT三级。女子的出口是W League（Premier／Future／联合杯）。"],
      ["p", "天皇杯·皇后杯（全日本锦标赛）是职业与业余混合的唯一官方场合，大学与高中的球队会与职业队相遇。梯子的各个层级，一年只有一次站在同一块场地上，就是这项赛事。"],
      ["h", "名为海外的出口"],
      ["p", "在NBA打过球的日本球员累计4人（田卧勇太、渡边雄太、八村塁、河村勇辉）。2025-26赛季的NBA开幕名单上，国际球员达到135人·43个国家创历史新高，其中日本人只有八村塁1人。最多的加拿大有23人。"],
      ["p", "此外，在海外联赛打球的日本球员的官方名单，JBA与各联赛都不存在（2027年1月1日确认）。要给出人数只能逐个累积实例，现阶段不给出数字。出口的“海外”部分，还留着无法测量的领域。"],
    ],
    numbers: [
      { label: "FIBA成年世界排名（男子）", value: "第22位（573.9分）", note: "FIBA官方排名页面（2027年1月1日确认）。亚洲·大洋洲区域内第2位。第1位为美国" },
      { label: "FIBA成年世界排名（女子）", value: "第9位（572.9分）", note: "FIBA官方排名页面（2027年1月1日确认）。区域内次于澳大利亚、中国居第3位。第1位为美国" },
      { label: "在NBA打过球的日本球员（累计）", value: "4人", note: "田卧勇太（2004年，日本第一人）、渡边雄太（2018年）、八村塁（2019年选秀首轮第9位）、河村勇辉（2024年）。指日本国籍球员数" },
      { label: "NBA开幕名单上的日本人（2025-26）", value: "1人（八村塁）", note: "NBA官方发布。国际球员135人·43个国家为历史最多。最多为加拿大23人、法国19人、澳大利亚13人" },
      { label: "2023年世界杯日本代表平均身高", value: "192cm（参赛国中最矮）", note: "The Jordan Letters的汇总（单一来源）。尽管如此取得了亚洲球队中的最佳成绩" },
      { label: "在海外联赛的日本球员数", value: "无官方名单", note: "JBA与各联赛均未公布名单（2027年1月1日确认）。不给出数字" },
    ],
    benchmarkIntro: [
      "出口的相对位置，用“国家队的强度”与“个人到达的量”来看会不同。国家队男女都进入世界前列：男子区域内第2位，女子第9位。但看个人的到达，NBA的135名国际球员中日本只有1人。同一个“与世界的差距”，测量的地方不同，答案就不同。",
      "关于身高也如实写明。按年龄段·国家汇总平均身高的官方资料，在FIBA也未能确认存在。2023年世界杯的192cm是单一来源的数字，除此之外只有名单上的个人值。分层级的体格比较，现阶段做不出来。",
    ],
    benchmarkRows: [
      { label: "成年世界排名", value: "男子 第22位／女子 第9位", note: "FIBA官方（2027年1月1日确认）。男女第1位均为美国" },
      { label: "NBA开幕名单（2025-26）", value: "日本 1人", note: "国际球员135人·43个国家。加拿大23人、法国19人、澳大利亚13人、德国7人、塞尔维亚6人" },
      { label: "NBA到达（累计）", value: "日本球员 4人", note: "从2004年的田卧勇太到2024年的河村勇辉。首轮指名只有八村塁" },
      { label: "平均身高（2023年世界杯）", value: "192cm·参赛国中最矮（单一来源）", note: "不存在分年龄段的官方平均身高汇总。分层级的体格比较做不出来" },
    ],
    benchmarkNote: "出口的数字，是整条梯子的数字。58万人的地基，与NBA的1人。如何读这条坡度，是当前位置连载与NBA特辑的主题。",
    competitionSlugs: ["bl-premier", "bl-one", "bl-next", "bl-draft", "wl-premier", "akatsuki-men", "akatsuki-women", "tennohai-kogohai"],
    reading: [
      {
        href: "/zh-cn/media/nba-question",
        cat: "特辑",
        title: "日本能培养出NBA球员吗——土壤与现状之间",
        summary: "用土壤与到达点的数字，写出口最前端的这个问题。",
      },
      {
        href: "/zh-cn/media/position-01",
        cat: "数据专栏",
        title: "当前位置①——用世界的尺度，衡量日本的青训",
        summary: "写下从58万人到52人（特别指定）这条坡度的连载第一篇。",
      },
      {
        href: "/zh-cn/media/competitions",
        cat: "赛事索引",
        title: "赛事索引——日本青训的官方路径地图",
        summary: "出口赛事（B.LEAGUE、W League、国家队、天皇杯·皇后杯）的位置与转播范围。",
      },
    ],
    sources: [
      "FIBA成年世界排名（男子·女子）：FIBA官方排名页面（2027年1月1日确认。页面上没有更新日期的显示）",
      "日本人NBA球员（累计4人）：朝日新闻（将河村勇辉明记为“第4位日本人NBA球员”，2024年10月）／RealGM 各国NBA球员名单／Basketball-Reference 出生地别名单",
      "NBA开幕名单国际球员（2025-26，135人·43个国家）：NBA官方发布（2025年10月21日），经转载确认",
      "2023年世界杯日本代表平均身高（192cm）：The Jordan Letters的汇总（单一来源）。经由RBA《日本青少年篮球发展白皮书 2027》注2",
      "不存在海外联赛在籍日本球员的官方名单一事：WORLD_BENCHMARKS.md §4·§7（2027年1月1日确认）",
      "国际指标正本：WORLD_BENCHMARKS.md §4–§5（成长现场数据层，2027年1月1日）",
    ],
  },
];

export function levelCnBySlug(slug: string): LevelCn | undefined {
  return LEVELS_CN.find((l) => l.slug === slug);
}

function BlocksCn({ blocks }: { blocks: readonly LevelBlockCn[] }) {
  return (
    <>
      {blocks.map(([kind, text], i) =>
        kind === "h" ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>,
      )}
    </>
  );
}

function NumbersTableCn({ rows }: { rows: readonly LevelNumberCn[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>指标</th>
          <th>数字</th>
          <th>出处·性质</th>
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

export function LevelsHomeCn() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{MEDIA_BRAND_ROMAJI} — LEVELS</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>分年龄层级——梯子的全图</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>从U12，到出口。</p>
          <p className={styles.heroLead}>
            日本的青训是一条梯子：U12（迷你篮球）、U15（中学·俱乐部）、U18（高中·B联赛青训）、大学，以及出口（B.LEAGUE·国家队·海外）。这一页是把日本的结构、数字与世界的尺子并排放在每一个层级上的索引。
          </p>
          <p className={styles.heroMeta}>
            每个层级只展示三样东西。日本的结构。日本的数字（标注出处）。以及世界的尺子——FIBA国际赛事的结果与排名、与各国结构的比较。无法测量的层级，就写“无法测量”。那也是现状的一部分。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>THE LADDER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>五个层级，与各自的现状</h2>
          <ul className={styles.list}>
            {LEVELS_CN.map((l) => (
              <li key={l.slug} className={styles.item}>
                <span className={styles.itemCat}>{l.cat}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/zh-cn/media/levels/${l.slug}`}>{l.title}</Link>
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
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>尺子的做法</h2>
          <p className={styles.sectionLead}>
            与世界的相对位置，用两种尺子来量。到达点的尺子——FIBA分年龄国际赛事的结果与世界排名。结构的尺子——各国如何组织这个年龄段（由世界青训图景连载供给）。只有其中一种，位置是看不见的。
          </p>
          <p className={styles.sectionLead}>
            数字以一手资料（JBA、B.LEAGUE、FIBA、各国联盟、政府统计）为准，单一来源·二次汇总的，明记其性质。无法验证的数字不收录。没有公布值的项目，就写“未公布”。排名会变动，因此并记确认日期。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>数据专栏</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/position-01">当前位置①——用世界的尺度，衡量日本的青训</Link>
                </h3>
                <p className={styles.itemSummary}>58万人的地基与655人的细。这个索引的出发点——连载的第一篇。</p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>赛事索引</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/competitions">赛事索引——日本青训的官方路径地图</Link>
                </h3>
                <p className={styles.itemSummary}>把每个层级的顶点赛事，连同它在路径上的位置一起记录的索引。</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function LevelsNavCn({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>LEVELS</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>读其他层级</h2>
        <ul className={styles.list}>
          {LEVELS_CN.filter((l) => l.slug !== current).map((l) => (
            <li key={l.slug} className={styles.item}>
              <span className={styles.itemCat}>{l.cat}</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href={`/zh-cn/media/levels/${l.slug}`}>{l.title}</Link>
                </h3>
                <p className={styles.itemSummary}>{l.positionLine}</p>
              </div>
            </li>
          ))}
          <li className={styles.item}>
            <span className={styles.itemCat}>索引</span>
            <div>
              <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                <Link href="/zh-cn/media/levels">分年龄层级——梯子的全图</Link>
              </h3>
              <p className={styles.itemSummary}>从U12到出口，把五个层级的现状并排放在一张页上的索引。</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function LevelArticleCn({ level: l }: { level: LevelCn }) {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            分年龄层级 / {l.cat}
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>{l.title}</h1>
          <p className={styles.articleMeta}>
            发行：{MEDIA_BRAND_CN}（运营：Riot Basketball Academy）／ 2027年1月
            <br />
            文中数字全部标注出处，并区分了出处的性质（一手资料／二次汇总／单一来源）。
          </p>
          <p className={styles.disclosure}>
            披露：本文为RBA运营的媒体「{MEDIA_BRAND_CN}」的文章。编辑方针已在「
            <Link href="/ja/media/about">关于本媒体</Link>」（日文版）中公开。
          </p>
        </header>

        <div className={styles.body}>
          {l.lead.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>日本的结构</h2>
          <BlocksCn blocks={l.structure} />

          <h2>日本的数字</h2>
          <NumbersTableCn rows={l.numbers} />
          {l.numbersNote ? <p>{l.numbersNote}</p> : null}

          <h2>世界的尺子——相对位置</h2>
          {l.benchmarkIntro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <NumbersTableCn rows={l.benchmarkRows} />
          {l.benchmarkNote ? <p>{l.benchmarkNote}</p> : null}

          <h2>这个层级的赛事</h2>
          <p>赛事的位置与转播范围，以赛事索引为准。</p>
        </div>

        <ul className={styles.list}>
          {l.competitionSlugs.map((slug) => {
            const c = competitionCnBySlug(slug);
            if (!c) return null;
            return (
              <li key={slug} className={styles.item}>
                <span className={styles.itemCat}>
                  {catZhLocal(c.category)}／{TIER_LABEL_ZH[c.tier]}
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
          })}
        </ul>

        <div className={styles.body}>
          <h2>阅读顺序</h2>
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
          <h2 className={styles.serif}>出处</h2>
          <ol>
            {l.sources.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      </div>
      <LevelsNavCn current={l.slug} />
    </article>
  );
}
