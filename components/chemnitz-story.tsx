import Image from "next/image";
import styles from "./chemnitz-story.module.css";

export type ChemnitzLocale = "ja" | "en" | "zh-cn" | "zh-tw" | "ko" | "mn";

type Section = { heading: string; paragraphs: string[] };
type Fact = [string, string];
type Content = {
  langLabel: string;
  kicker: string;
  title: string;
  lead: string;
  dateLine: string;
  heroAlt: string;
  heroCaption: string;
  sections: Section[];
  midAlt: string;
  midCaption: string;
  factsTitle: string;
  factsSub: string;
  facts: Fact[];
  factsNote: string;
  timelineTitle: string;
  timeline: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  ctaUnited: string;
  ctaContact: string;
  unitedHref: string;
  contactHref: string;
  contactExternal?: boolean;
};

const storyPaths: Record<ChemnitzLocale, string> = {
  ja: "/ja/stories/chemnitz",
  en: "/stories/chemnitz",
  "zh-cn": "/zh-cn/stories/chemnitz",
  "zh-tw": "/zh-tw/stories/chemnitz",
  ko: "/ko/stories/chemnitz",
  mn: "/mn/stories/chemnitz",
};
const langNames: [ChemnitzLocale, string][] = [
  ["ja", "日本語"],
  ["en", "English"],
  ["zh-cn", "简体中文"],
  ["zh-tw", "繁體中文"],
  ["ko", "한국어"],
  ["mn", "Монгол"],
];

const content: Record<ChemnitzLocale, Content> = {
  ja: {
    langLabel: "日本語",
    kicker: "RBA STORIES / CHEMNITZ, GERMANY",
    title: "ケムニッツから日本へ。そして日本から、ケムニッツへ。",
    lead: "2026年10月、ドイツ・ケムニッツのユース選手たちが日本にやって来た。その橋渡しをしたのは、一人のコーチの、故郷への思いだった。2027年6月、今度はRBA UNITEDがケムニッツへ向かう。",
    dateLine: "2026年12月26日 ／ RIOT BASKETBALL ACADEMY",
    heroAlt: "RBAのクリニックでプレーする育成年代の選手たち",
    heroCaption: "RBAの活動でプレーする育成年代の選手たち（日本）",
    sections: [
      {
        heading: "ケムニッツの少年たちが、日本に来た",
        paragraphs: [
          "2026年10月、ドイツ・ケムニッツのクラブ、ESV Lok Chemnitzのユース選手たちが来日し、約2週間にわたって日本に滞在した。さいたま市の大宮北高校などで日本の選手たちとコートに立ち、練習と交流試合を重ねた。",
          "言葉も文化も違う相手とのバスケットボール。彼らにとっては初めての日本、迎える側にとっても初めてのドイツのチームだった。",
        ],
      },
      {
        heading: "橋渡しをした人",
        paragraphs: [
          "この遠征を支えたのが、Torsten Loibl（トルステン・ロイブル）氏。ケムニッツ出身で、現在はレバンガ北海道のヘッドコーチを務める。故郷の子どもたちに日本を見せたい——その思いが、この交流を動かした。",
          "ケムニッツの地元紙 Freie Presse は2026年11月12日、記者 Paul Steinbach による記事「Von Chemnitz nach Japan（ケムニッツから日本へ）」で、この遠征を報じた。",
        ],
      },
      {
        heading: "11月25日、セミナーで語られたこと",
        paragraphs: [
          "Loibl氏は2026年11月25日、RBAのオンラインセミナーで講師を務めた。テーマは「現代バスケットボールにおけるシューターの育成と活用」。",
          "選手同士の交流から始まった関係は、指導者の学びへと広がった。ドイツと日本の育成をつなぐ対話は、今も続いている。",
        ],
      },
      {
        heading: "第二の故郷",
        paragraphs: [
          "ケムニッツはLoibl氏の故郷であり、RBA代表の西尾にとっても「第二の故郷」と呼ぶ場所である。",
          "交流は一度きりのイベントでは続かない。人のつながりから始まったものだからこそ、次はこちらがケムニッツへ行く番だ。",
        ],
      },
      {
        heading: "2027年6月、RBA UNITEDがケムニッツへ",
        paragraphs: [
          "2027年6月25日から27日、ケムニッツで第5回 Noah-Berge-Cup が開かれる。主催は NINERS Chemnitz e.V.。U12・U13男子の大会で、選手の所属クラブは不問——UNITEDの「所属を変えずに挑戦する」という形のまま出場できる。",
          "RBAはこの大会にUNITEDとして出場を予定し、メンバーを募集している。参加チームは主催者が2027年1月に選考して通知する。日本側の参加費や正式な参加条件は、確定した段階で改めて案内する。",
        ],
      },
    ],
    midAlt: "RBA UNITEDのユースカップでプレーする選手たち",
    midCaption: "RBA UNITEDの活動でプレーする選手たち（日本）",
    factsTitle: "第5回 Noah-Berge-Cup 大会概要",
    factsSub: "NOAH-BERGE-CUP 2027 / FACTS",
    facts: [
      ["日程", "2027年6月25日（金）〜27日（日）。金曜14:00に初戦開始、日曜の午後早めに終了"],
      ["会場", "ドイツ・ケムニッツ市内の3会場（いずれも徒歩圏内）"],
      ["主催", "NINERS Chemnitz e.V.（NINERS Academy）"],
      ["カテゴリー", "U12男子（2015年以降生まれ）／U13男子（2014年以降生まれ）、5対5。日本の学年では2014年生まれが中学1年生、2015年生まれが小学6年生にほぼ相当する（学年は目安。対象は生年月日で判定される）"],
      ["選手資格", "所属クラブ不問。どの選手でも出場できる"],
      ["試合数", "近年の実績で1チーム7〜8試合"],
      ["配信", "全試合を NINERS Academy の YouTube チャンネルでライブ配信"],
      ["参加費（主催者公表）", "1人 €181（2泊）／€239（3泊）。コーチも同額。チーム費 €300／チーム。宿泊、食事（土曜のバーベキュー夕食を含む）、大会Tシャツ等を含む"],
      ["登録と選考", "チーム登録の締切は2026年12月31日23:59（主催者）。参加チームは2027年1月に主催者が選考・通知し、請求書の支払いをもって参加が確定する"],
    ],
    factsNote: "参加費は主催者が公表している大会参加費です。RBAの日本側参加費（渡航費等を含む総額）は未定で、確定後に案内します。",
    timelineTitle: "これまでと、これから",
    timeline: [
      ["2026.10", "ESV Lok Chemnitz のユース選手たちが来日（約2週間）"],
      ["2026.11.12", "Freie Presse が記事「Von Chemnitz nach Japan」を掲載"],
      ["2026.11.25", "Torsten Loibl 氏がRBAオンラインセミナーに講師として登壇"],
      ["2026.12.31", "Noah-Berge-Cup チーム登録締切（23:59）"],
      ["2027.01", "主催者が参加チームを選考・通知"],
      ["2027.06.25–27", "第5回 Noah-Berge-Cup（ケムニッツ）"],
    ],
    ctaTitle: "ケムニッツで、UNITEDの一員としてプレーする。",
    ctaBody: "所属チームはそのままに、期間限定のチームで世界に挑戦する。それがRBA UNITEDです。ケムニッツ大会への参加に興味のある選手・保護者は、UNITEDのページをご覧のうえ、お気軽にお問い合わせください。",
    ctaUnited: "RBA UNITED を見る",
    ctaContact: "問い合わせる",
    unitedHref: "/ja/united",
    contactHref: "/ja/contact",
  },
  en: {
    langLabel: "English",
    kicker: "RBA STORIES / CHEMNITZ, GERMANY",
    title: "From Chemnitz to Japan — and back again.",
    lead: "In October 2026, a group of youth players from Chemnitz, Germany, came to Japan. The bridge was built by one coach's attachment to his hometown. In June 2027, RBA UNITED travels the other way — to Chemnitz.",
    dateLine: "26 December 2026 / RIOT BASKETBALL ACADEMY",
    heroAlt: "Youth players playing at an RBA clinic",
    heroCaption: "Youth players in action at an RBA programme in Japan",
    sections: [
      {
        heading: "The boys from Chemnitz came to Japan",
        paragraphs: [
          "In October 2026, youth players from ESV Lok Chemnitz, a club in Chemnitz, Germany, travelled to Japan and stayed for about two weeks. They shared the court with Japanese players at Omiya Kita High School in Saitama City and elsewhere, through practices and exchange games.",
          "Basketball across a language and a culture. For them, it was their first time in Japan. For the hosts, it was their first German team.",
        ],
      },
      {
        heading: "The man who built the bridge",
        paragraphs: [
          "The trip was supported by Torsten Loibl — born in Chemnitz and now head coach of Levanga Hokkaido. He wanted the children of his hometown to see Japan. That wish set this exchange in motion.",
          "On 12 November 2026, Chemnitz's local newspaper Freie Presse reported on the trip in an article by Paul Steinbach titled “Von Chemnitz nach Japan” (“From Chemnitz to Japan”).",
        ],
      },
      {
        heading: "25 November: the seminar",
        paragraphs: [
          "On 25 November 2026, Loibl lectured at an RBA online seminar. The theme was the development and use of shooters in modern basketball.",
          "A relationship that began with players exchanging visits grew into coaches learning from each other. The dialogue between German and Japanese development continues.",
        ],
      },
      {
        heading: "A second hometown",
        paragraphs: [
          "Chemnitz is Loibl's hometown. It is also what RBA director Masato Nishio calls his own “second hometown”.",
          "An exchange does not last if it is a one-off event. Because this one began with people, the next step is ours: this time, we go to Chemnitz.",
        ],
      },
      {
        heading: "June 2027: RBA UNITED goes to Chemnitz",
        paragraphs: [
          "From 25 to 27 June 2027, Chemnitz hosts the 5th Noah-Berge-Cup, organised by NINERS Chemnitz e.V. It is a boys' U12 and U13 tournament, and a player's home-club affiliation does not matter — exactly the UNITED model: play without changing your club.",
          "RBA plans to enter as UNITED and is now recruiting players. The organiser selects and notifies the participating teams in January 2027. The Japan-side participation fee and final conditions will be announced once they are confirmed.",
        ],
      },
    ],
    midAlt: "Players playing at an RBA UNITED youth cup",
    midCaption: "Players in action with RBA UNITED in Japan",
    factsTitle: "5th Noah-Berge-Cup — tournament facts",
    factsSub: "NOAH-BERGE-CUP 2027 / FACTS",
    facts: [
      ["Dates", "Friday 25 – Sunday 27 June 2027. First games at 14:00 on Friday; ends early Sunday afternoon"],
      ["Venues", "Three venues in Chemnitz, Germany — all within walking distance of each other"],
      ["Organiser", "NINERS Chemnitz e.V. (NINERS Academy)"],
      ["Categories", "Boys U12 (born 2015 or later) / Boys U13 (born 2014 or later), 5-on-5. In Japanese school terms, players born in 2014 are roughly first-year junior-high students and those born in 2015 roughly sixth-year elementary students (school year is a guide only; eligibility is by date of birth)"],
      ["Eligibility", "No home-club affiliation requirement. Any player may take part"],
      ["Games", "7–8 games per team in recent editions"],
      ["Streaming", "All games are livestreamed on the NINERS Academy YouTube channel"],
      ["Fee (published by the organiser)", "€181 per person (2 nights) / €239 per person (3 nights). Coaches pay the same. Team fee €300 per team. Includes lodging, meals (including the Saturday barbecue dinner), tournament T-shirt and more"],
      ["Registration & selection", "Team registration closes 31 December 2026, 23:59 (organiser). The organiser selects and notifies teams in January 2027; participation is confirmed on payment of the invoice"],
    ],
    factsNote: "The fee above is the tournament participation fee published by the organiser. RBA's Japan-side participation fee (total including travel) is not yet set and will be announced once confirmed.",
    timelineTitle: "The story so far — and what comes next",
    timeline: [
      ["Oct 2026", "ESV Lok Chemnitz youth players visit Japan (about two weeks)"],
      ["12 Nov 2026", "Freie Presse publishes “Von Chemnitz nach Japan”"],
      ["25 Nov 2026", "Torsten Loibl lectures at the RBA online seminar"],
      ["31 Dec 2026", "Noah-Berge-Cup team registration deadline (23:59)"],
      ["Jan 2027", "Organiser selects and notifies participating teams"],
      ["25–27 Jun 2027", "5th Noah-Berge-Cup, Chemnitz"],
    ],
    ctaTitle: "Play in Chemnitz — as part of UNITED.",
    ctaBody: "Keep your home team, and take on the world with a time-limited team. That is RBA UNITED. Players and parents interested in the Chemnitz tournament are welcome to read the UNITED page and contact us.",
    ctaUnited: "Explore RBA UNITED",
    ctaContact: "Contact RBA",
    unitedHref: "/united",
    contactHref: "/contact",
  },
  "zh-cn": {
    langLabel: "简体中文",
    kicker: "RBA STORIES / CHEMNITZ, GERMANY",
    title: "从开姆尼茨到日本，再从日本到开姆尼茨。",
    lead: "2026年10月，来自德国开姆尼茨的青少年球员来到日本。牵起这条线的，是一位教练对故乡的情感。2027年6月，这一次轮到RBA UNITED前往开姆尼茨。",
    dateLine: "2026年12月26日 / RIOT BASKETBALL ACADEMY",
    heroAlt: "在RBA训练营中打球的青少年球员",
    heroCaption: "在日本参加RBA活动的青少年球员",
    sections: [
      {
        heading: "开姆尼茨的少年们，来到了日本",
        paragraphs: [
          "2026年10月，德国开姆尼茨俱乐部ESV Lok Chemnitz的青少年球员来到日本，停留了约两周。他们在埼玉市大宫北高中等地与日本球员同场训练，并进行了多场交流比赛。",
          "跨越语言与文化的篮球。对他们来说，这是第一次来到日本；对接待方来说，这也是第一次迎接来自德国的球队。",
        ],
      },
      {
        heading: "牵线的人",
        paragraphs: [
          "支持这次远征的，是Torsten Loibl（托尔斯滕·洛伊布尔）。他出生于开姆尼茨，现任Levanga北海道队主教练。他希望让故乡的孩子们亲眼看看日本——正是这份心意，推动了这次交流。",
          "2026年11月12日，开姆尼茨本地报纸《Freie Presse》刊登了记者Paul Steinbach撰写的报道《Von Chemnitz nach Japan（从开姆尼茨到日本）》，介绍了这次远征。",
        ],
      },
      {
        heading: "11月25日，研讨会上的分享",
        paragraphs: [
          "2026年11月25日，Loibl担任了RBA线上研讨会的讲师，主题是“现代篮球中投手的培养与运用”。",
          "从球员之间的交流出发，这段关系延伸到了教练之间的学习。连接德国与日本青训的对话，仍在继续。",
        ],
      },
      {
        heading: "第二故乡",
        paragraphs: [
          "开姆尼茨是Loibl的故乡，也是RBA代表西尾口中的“第二故乡”。",
          "一次性的活动无法让交流延续。正因为这段关系始于人与人之间的连接，下一步轮到我们前往开姆尼茨。",
        ],
      },
      {
        heading: "2027年6月，RBA UNITED前往开姆尼茨",
        paragraphs: [
          "2027年6月25日至27日，开姆尼茨将举办第五届Noah-Berge-Cup，由NINERS Chemnitz e.V.主办。这是男子U12、U13组别的比赛，球员无需变更所属俱乐部——正符合UNITED“不转会、照样挑战”的模式。",
          "RBA计划以UNITED身份参赛，现正招募球员。参赛球队将由主办方在2027年1月选拔并通知。日本方面的参加费用与正式条件，将在确定后另行公布。",
        ],
      },
    ],
    midAlt: "在RBA UNITED青少年杯赛中打球的球员",
    midCaption: "在日本参加RBA UNITED活动的球员",
    factsTitle: "第五届 Noah-Berge-Cup 赛事概要",
    factsSub: "NOAH-BERGE-CUP 2027 / FACTS",
    facts: [
      ["日期", "2027年6月25日（周五）至27日（周日）。周五14:00开始首场比赛，周日下午早些时候结束"],
      ["场馆", "德国开姆尼茨市内3个场馆（均在步行距离内）"],
      ["主办方", "NINERS Chemnitz e.V.（NINERS Academy）"],
      ["组别", "男子U12（2015年及以后出生）/ 男子U13（2014年及以后出生），5对5。按日本学年大致对应：2014年出生约为初一，2015年出生约为小学六年级（学年仅供参考，资格以出生日期判定）"],
      ["参赛资格", "不限所属俱乐部，任何球员均可参加"],
      ["比赛场次", "按近年惯例，每队7–8场比赛"],
      ["直播", "全部比赛在NINERS Academy的YouTube频道直播"],
      ["参加费（主办方公布）", "每人€181（2晚）/ €239（3晚），教练同价；每队另付团队费€300。包含住宿、餐饮（含周六烧烤晚餐）、赛事T恤等"],
      ["报名与选拔", "球队报名截止时间为2026年12月31日23:59（主办方）。参赛球队由主办方在2027年1月选拔并通知，缴纳账单后正式确认参赛"],
    ],
    factsNote: "以上参加费为主办方公布的赛事参加费。RBA日本方面的参加费（含差旅费的总金额）尚未确定，将在确认后公布。",
    timelineTitle: "一路走来，与接下来",
    timeline: [
      ["2026.10", "ESV Lok Chemnitz青少年球员到访日本（约两周）"],
      ["2026.11.12", "《Freie Presse》刊登报道《Von Chemnitz nach Japan》"],
      ["2026.11.25", "Torsten Loibl担任RBA线上研讨会讲师"],
      ["2026.12.31", "Noah-Berge-Cup球队报名截止（23:59）"],
      ["2027.01", "主办方选拔并通知参赛球队"],
      ["2027.06.25–27", "第五届Noah-Berge-Cup（开姆尼茨）"],
    ],
    ctaTitle: "在开姆尼茨，作为UNITED的一员打球。",
    ctaBody: "不离开现在的球队，以期间限定的团队挑战世界——这就是RBA UNITED。对开姆尼茨赛事感兴趣的球员与家长，欢迎查看UNITED页面并与我们联系。",
    ctaUnited: "查看 RBA UNITED",
    ctaContact: "联系我们",
    unitedHref: "/united",
    contactHref: "https://form.typeform.com/to/upvFgxrc",
    contactExternal: true,
  },
  "zh-tw": {
    langLabel: "繁體中文",
    kicker: "RBA STORIES / CHEMNITZ, GERMANY",
    title: "從開姆尼茨到日本，再從日本到開姆尼茨。",
    lead: "2026年10月，來自德國開姆尼茨的青少年球員來到日本。牽起這條線的，是一位教練對故鄉的情感。2027年6月，這一次輪到RBA UNITED前往開姆尼茨。",
    dateLine: "2026年12月26日 / RIOT BASKETBALL ACADEMY",
    heroAlt: "在RBA訓練營中打球的青少年球員",
    heroCaption: "在日本參加RBA活動的青少年球員",
    sections: [
      {
        heading: "開姆尼茨的少年們，來到了日本",
        paragraphs: [
          "2026年10月，德國開姆尼茨俱樂部ESV Lok Chemnitz的青少年球員來到日本，停留了約兩週。他們在埼玉市大宮北高中等地與日本球員同場訓練，並進行了多場交流比賽。",
          "跨越語言與文化的籃球。對他們來說，這是第一次來到日本；對接待方來說，這也是第一次迎接來自德國的球隊。",
        ],
      },
      {
        heading: "牽線的人",
        paragraphs: [
          "支持這次遠征的，是Torsten Loibl（托爾斯滕·洛伊布爾）。他出生於開姆尼茨，現任Levanga北海道隊主教練。他希望讓故鄉的孩子們親眼看看日本——正是這份心意，推動了這次交流。",
          "2026年11月12日，開姆尼茨本地報紙《Freie Presse》刊登了記者Paul Steinbach撰寫的報導《Von Chemnitz nach Japan（從開姆尼茨到日本）》，介紹了這次遠征。",
        ],
      },
      {
        heading: "11月25日，研討會上的分享",
        paragraphs: [
          "2026年11月25日，Loibl擔任了RBA線上研討會的講師，主題是「現代籃球中投手的培養與運用」。",
          "從球員之間的交流出發，這段關係延伸到了教練之間的學習。連結德國與日本青訓的對話，仍在繼續。",
        ],
      },
      {
        heading: "第二故鄉",
        paragraphs: [
          "開姆尼茨是Loibl的故鄉，也是RBA代表西尾口中的「第二故鄉」。",
          "一次性的活動無法讓交流延續。正因為這段關係始於人與人之間的連結，下一步輪到我們前往開姆尼茨。",
        ],
      },
      {
        heading: "2027年6月，RBA UNITED前往開姆尼茨",
        paragraphs: [
          "2027年6月25日至27日，開姆尼茨將舉辦第五屆Noah-Berge-Cup，由NINERS Chemnitz e.V.主辦。這是男子U12、U13組別的比賽，球員無需變更所屬俱樂部——正符合UNITED「不轉隊、照樣挑戰」的模式。",
          "RBA計畫以UNITED身分參賽，現正招募球員。參賽球隊將由主辦方在2027年1月選拔並通知。日本方面的參加費用與正式條件，將在確定後另行公布。",
        ],
      },
    ],
    midAlt: "在RBA UNITED青少年盃賽中打球的球員",
    midCaption: "在日本參加RBA UNITED活動的球員",
    factsTitle: "第五屆 Noah-Berge-Cup 賽事概要",
    factsSub: "NOAH-BERGE-CUP 2027 / FACTS",
    facts: [
      ["日期", "2027年6月25日（週五）至27日（週日）。週五14:00開始首場比賽，週日下午早些時候結束"],
      ["場館", "德國開姆尼茨市內3個場館（均在步行距離內）"],
      ["主辦方", "NINERS Chemnitz e.V.（NINERS Academy）"],
      ["組別", "男子U12（2015年及以後出生）/ 男子U13（2014年及以後出生），5對5。按日本學年大致對應：2014年出生約為國一，2015年出生約為小學六年級（學年僅供參考，資格以出生日期判定）"],
      ["參賽資格", "不限所屬俱樂部，任何球員均可參加"],
      ["比賽場次", "按近年慣例，每隊7–8場比賽"],
      ["直播", "全部比賽在NINERS Academy的YouTube頻道直播"],
      ["參加費（主辦方公布）", "每人€181（2晚）/ €239（3晚），教練同價；每隊另付團隊費€300。包含住宿、餐飲（含週六燒烤晚餐）、賽事T恤等"],
      ["報名與選拔", "球隊報名截止時間為2026年12月31日23:59（主辦方）。參賽球隊由主辦方在2027年1月選拔並通知，繳納帳單後正式確認參賽"],
    ],
    factsNote: "以上參加費為主辦方公布的賽事參加費。RBA日本方面的參加費（含差旅費的總金額）尚未確定，將在確認後公布。",
    timelineTitle: "一路走來，與接下來",
    timeline: [
      ["2026.10", "ESV Lok Chemnitz青少年球員到訪日本（約兩週）"],
      ["2026.11.12", "《Freie Presse》刊登報導《Von Chemnitz nach Japan》"],
      ["2026.11.25", "Torsten Loibl擔任RBA線上研討會講師"],
      ["2026.12.31", "Noah-Berge-Cup球隊報名截止（23:59）"],
      ["2027.01", "主辦方選拔並通知參賽球隊"],
      ["2027.06.25–27", "第五屆Noah-Berge-Cup（開姆尼茨）"],
    ],
    ctaTitle: "在開姆尼茨，作為UNITED的一員打球。",
    ctaBody: "不離開現在的球隊，以期間限定的團隊挑戰世界——這就是RBA UNITED。對開姆尼茨賽事感興趣的球員與家長，歡迎查看UNITED頁面並與我們聯絡。",
    ctaUnited: "查看 RBA UNITED",
    ctaContact: "聯絡我們",
    unitedHref: "/zh-tw/united",
    contactHref: "/zh-tw/contact",
  },
  ko: {
    langLabel: "한국어",
    kicker: "RBA STORIES / CHEMNITZ, GERMANY",
    title: "켐니츠에서 일본으로. 그리고 일본에서 켐니츠로.",
    lead: "2026년 10월, 독일 켐니츠의 유소년 선수들이 일본에 왔습니다. 그 다리를 놓은 것은 한 코치의 고향에 대한 마음이었습니다. 2027년 6월, 이번에는 RBA UNITED가 켐니츠로 향합니다.",
    dateLine: "2026년 12월 26일 / RIOT BASKETBALL ACADEMY",
    heroAlt: "RBA 클리닉에서 플레이하는 육성 연령대 선수들",
    heroCaption: "일본에서 열린 RBA 프로그램에서 플레이하는 육성 연령대 선수들",
    sections: [
      {
        heading: "켐니츠의 소년들이 일본에 오다",
        paragraphs: [
          "2026년 10월, 독일 켐니츠의 클럽 ESV Lok Chemnitz 유소년 선수들이 일본을 방문해 약 2주간 머물렀습니다. 사이타마시 오미야키타 고등학교 등에서 일본 선수들과 함께 코트에 서서 연습과 교류 경기를 거듭했습니다.",
          "언어도 문화도 다른 상대와의 농구. 그들에게는 처음인 일본이었고, 맞이하는 쪽에게도 처음인 독일 팀이었습니다.",
        ],
      },
      {
        heading: "다리를 놓은 사람",
        paragraphs: [
          "이 원정을 뒷받침한 사람은 Torsten Loibl(토르스텐 로이블)입니다. 켐니츠 출신으로 현재 레반가 홋카이도의 헤드코치를 맡고 있습니다. 고향 아이들에게 일본을 보여주고 싶다는 그 마음이 이 교류를 움직였습니다.",
          "켐니츠의 지역지 Freie Presse는 2026년 11월 12일, 기자 Paul Steinbach가 쓴 기사 “Von Chemnitz nach Japan(켐니츠에서 일본으로)”에서 이 원정을 보도했습니다.",
        ],
      },
      {
        heading: "11월 25일, 세미나에서 나눈 이야기",
        paragraphs: [
          "Loibl은 2026년 11월 25일 RBA 온라인 세미나의 강사를 맡았습니다. 주제는 “현대 농구에서 슈터의 육성과 활용”이었습니다.",
          "선수들의 교류에서 시작된 관계는 코치들의 배움으로 넓어졌습니다. 독일과 일본의 육성을 잇는 대화는 지금도 이어지고 있습니다.",
        ],
      },
      {
        heading: "두 번째 고향",
        paragraphs: [
          "켐니츠는 Loibl의 고향이며, RBA 대표 니시오에게도 “두 번째 고향”이라 부르는 곳입니다.",
          "교류는 한 번의 이벤트로는 이어지지 않습니다. 사람과 사람의 연결에서 시작됐기에, 다음은 우리가 켐니츠로 갈 차례입니다.",
        ],
      },
      {
        heading: "2027년 6월, RBA UNITED가 켐니츠로",
        paragraphs: [
          "2027년 6월 25일부터 27일까지 켐니츠에서 제5회 Noah-Berge-Cup이 열립니다. 주최는 NINERS Chemnitz e.V.입니다. 남자 U12·U13 대회로, 선수의 소속 클럽은 묻지 않습니다. UNITED의 “소속을 바꾸지 않고 도전한다”는 방식 그대로 출전할 수 있습니다.",
          "RBA는 이 대회에 UNITED로 출전을 예정하고 있으며, 현재 멤버를 모집하고 있습니다. 참가 팀은 주최 측이 2027년 1월에 선발해 통지합니다. 일본 측 참가비와 공식 참가 조건은 확정되는 대로 안내하겠습니다.",
        ],
      },
    ],
    midAlt: "RBA UNITED 유스컵에서 플레이하는 선수들",
    midCaption: "일본에서 열린 RBA UNITED 활동에서 플레이하는 선수들",
    factsTitle: "제5회 Noah-Berge-Cup 대회 개요",
    factsSub: "NOAH-BERGE-CUP 2027 / FACTS",
    facts: [
      ["일정", "2027년 6월 25일(금)~27일(일). 금요일 14:00 첫 경기 시작, 일요일 이른 오후 종료"],
      ["장소", "독일 켐니츠 시내 3개 경기장 (모두 도보 거리)"],
      ["주최", "NINERS Chemnitz e.V. (NINERS Academy)"],
      ["카테고리", "남자 U12(2015년 이후 출생) / 남자 U13(2014년 이후 출생), 5대5. 일본 학년으로는 2014년생이 중학교 1학년, 2015년생이 초등학교 6학년에 대략 해당합니다(학년은 참고용이며, 자격은 생년월일로 판단합니다)"],
      ["참가 자격", "소속 클럽 불문. 어떤 선수든 출전할 수 있습니다"],
      ["경기 수", "최근 대회 기준 팀당 7~8경기"],
      ["중계", "전 경기를 NINERS Academy 유튜브 채널에서 라이브 스트리밍"],
      ["참가비(주최 측 공표)", "1인 €181(2박) / €239(3박). 코치도 동일. 팀비 €300/팀. 숙박, 식사(토요일 바비큐 저녁 포함), 대회 티셔츠 등 포함"],
      ["등록과 선발", "팀 등록 마감은 2026년 12월 31일 23:59(주최 측). 참가 팀은 2027년 1월에 주최 측이 선발·통지하며, 청구서 결제 시 참가가 확정됩니다"],
    ],
    factsNote: "참가비는 주최 측이 공표한 대회 참가비입니다. RBA의 일본 측 참가비(항공료 등을 포함한 총액)는 미정이며, 확정 후 안내하겠습니다.",
    timelineTitle: "지금까지, 그리고 앞으로",
    timeline: [
      ["2026.10", "ESV Lok Chemnitz 유소년 선수들 일본 방문(약 2주)"],
      ["2026.11.12", "Freie Presse, 기사 “Von Chemnitz nach Japan” 게재"],
      ["2026.11.25", "Torsten Loibl, RBA 온라인 세미나 강사"],
      ["2026.12.31", "Noah-Berge-Cup 팀 등록 마감(23:59)"],
      ["2027.01", "주최 측이 참가 팀을 선발·통지"],
      ["2027.06.25–27", "제5회 Noah-Berge-Cup(켐니츠)"],
    ],
    ctaTitle: "켐니츠에서, UNITED의 일원으로 플레이하세요.",
    ctaBody: "소속 팀은 그대로, 기간 한정 팀으로 세계에 도전하는 것. 그것이 RBA UNITED입니다. 켐니츠 대회 참가에 관심 있는 선수와 보호자는 UNITED 페이지를 확인하고 언제든 문의해 주세요.",
    ctaUnited: "RBA UNITED 보기",
    ctaContact: "문의하기",
    unitedHref: "/ko/united",
    contactHref: "/ko/contact",
  },
  mn: {
    langLabel: "Монгол",
    kicker: "RBA STORIES / CHEMNITZ, GERMANY",
    title: "Хемницээс Япон руу. Японоос Хемниц руу.",
    lead: "2026 оны 10-р сард Германы Хемниц хотын өсвөрийн тамирчид Японд ирлээ. Энэ гүүрийг нэгэн дасгалжуулагчийн төрөлх хотдоо гэсэн сэтгэл барьсан юм. 2027 оны 6-р сард энэ удаад RBA UNITED Хемниц рүү явна.",
    dateLine: "2026 оны 12-р сарын 26 / RIOT BASKETBALL ACADEMY",
    heroAlt: "RBA-ийн дасгал сургуулилтад тоглож буй өсвөрийн тамирчид",
    heroCaption: "Японд болсон RBA-ийн хөтөлбөрт оролцож буй өсвөрийн тамирчид",
    sections: [
      {
        heading: "Хемницийн хөвгүүд Японд ирлээ",
        paragraphs: [
          "2026 оны 10-р сард Германы Хемниц хотын ESV Lok Chemnitz клубын өсвөрийн тамирчид Японд ирж, хоёр орчим долоо хоног байрлалаа. Тэд Сайтама хотын Омия Кита ахлах сургууль зэрэг газруудад Японы тамирчидтай хамт талбайд гарч, дасгал сургуулилт болон нөхөрсөг тоглолтуудыг хийсэн.",
          "Хэл ч, соёл ч өөр өрсөлдөгчтэй хийсэн сагсан бөмбөг. Тэдний хувьд Японд анх удаа ирсэн нь, хүлээн авсан талын хувьд ч Германы багийг анх удаа угтсан нь байлаа.",
        ],
      },
      {
        heading: "Гүүрийг барьсан хүн",
        paragraphs: [
          "Энэ аяллыг дэмжсэн хүн бол Torsten Loibl (Торстен Лойбл). Хемницээс гаралтай тэрээр одоо Levanga Hokkaido багийн ахлах дасгалжуулагч. Төрөлх хотынхоо хүүхдүүдэд Японыг үзүүлэхийг хүссэн тэр сэтгэл нь энэ солилцоог хөдөлгөсөн юм.",
          "Хемницийн орон нутгийн Freie Presse сонин 2026 оны 11-р сарын 12-нд сэтгүүлч Paul Steinbach-ийн “Von Chemnitz nach Japan” (Хемницээс Япон руу) нийтлэлээрээ энэ аяллын талаар мэдээлсэн.",
        ],
      },
      {
        heading: "11-р сарын 25: семинар",
        paragraphs: [
          "2026 оны 11-р сарын 25-нд Loibl RBA-ийн онлайн семинарт лекц уншлаа. Сэдэв нь “Орчин үеийн сагсан бөмбөгт шидэгчийг хөгжүүлэх ба ашиглах нь” байв.",
          "Тамирчдын солилцооноос эхэлсэн харилцаа дасгалжуулагчдын суралцах үйл явц болон өргөжлөө. Герман, Японы хөгжлийн тогтолцоог холбосон яриа одоо ч үргэлжилж байна.",
        ],
      },
      {
        heading: "Хоёр дахь төрөлх хот",
        paragraphs: [
          "Хемниц бол Loibl-ийн төрөлх хот. Мөн RBA-ийн захирал Масато Нишиогийн “хоёр дахь төрөлх хот” хэмээн нэрлэдэг газар юм.",
          "Солилцоо нэг удаагийн арга хэмжээгээр үргэлжилдэггүй. Энэ нь хүмүүсийн холбооноос эхэлсэн учраас дараагийн алхам нь биднийх: энэ удаад бид Хемниц рүү явна.",
        ],
      },
      {
        heading: "2027 оны 6-р сар: RBA UNITED Хемниц рүү",
        paragraphs: [
          "2027 оны 6-р сарын 25–27-нд Хемниц хотод NINERS Chemnitz e.V.-ийн зохион байгуулдаг 5 дахь удаагийн Noah-Berge-Cup болно. Энэ нь хөвгүүдийн U12, U13 насны тэмцээн бөгөөд тамирчны харьяалагддаг клуб хамаарахгүй — яг UNITED загвар: клубээ солихгүйгээр тоглох боломжтой.",
          "RBA энэ тэмцээнд UNITED нэрээр оролцохоор төлөвлөж байгаа бөгөөд одоо тамирчдаа элсүүлж байна. Зохион байгуулагч нь оролцох багуудыг 2027 оны 1-р сард сонгон шалгаруулж мэдэгдэнэ. Япон талын оролцооны төлбөр болон эцсийн нөхцөлийг баталгаажсан үед нь зарлана.",
        ],
      },
    ],
    midAlt: "RBA UNITED өсвөрийн цомын тэмцээнд тоглож буй тамирчид",
    midCaption: "Японд болсон RBA UNITED-ийн үйл ажиллагаанд оролцож буй тамирчид",
    factsTitle: "5 дахь Noah-Berge-Cup — тэмцээний мэдээлэл",
    factsSub: "NOAH-BERGE-CUP 2027 / FACTS",
    facts: [
      ["Хугацаа", "2027 оны 6-р сарын 25 (Баасан) – 27 (Ням). Баасан гарагт 14:00 цагаас эхний тоглолтууд, Ням гарагийн үдээс хойш эрт дуусна"],
      ["Байршил", "Германы Хемниц хот дахь 3 спортын ордон (бүгд бие биенээсээ явган зайд)"],
      ["Зохион байгуулагч", "NINERS Chemnitz e.V. (NINERS Academy)"],
      ["Ангилал", "Хөвгүүдийн U12 (2015 он ба түүнээс хойш төрсөн) / U13 (2014 он ба түүнээс хойш төрсөн), 5x5. Японы сургуулийн тогтолцоогоор 2014 онд төрсөн нь дунд сургуулийн 1-р анги, 2015 онд төрсөн нь бага сургуулийн 6-р ангид ойролцоогоор тохирно (анги нь зөвхөн лавлагаа; шалгуурыг төрсөн огноогоор тогтооно)"],
      ["Оролцох эрх", "Харьяалагдах клубын шаардлага байхгүй. Аль ч тамирчин оролцож болно"],
      ["Тоглолт", "Сүүлийн жилүүдийн жишгээр баг тус бүр 7–8 тоглолт"],
      ["Шууд дамжуулалт", "Бүх тоглолтыг NINERS Academy-ийн YouTube сувгаар шууд дамжуулна"],
      ["Төлбөр (зохион байгуулагчийн зарласан)", "Нэг хүнд €181 (2 шөнө) / €239 (3 шөнө). Дасгалжуулагч ч мөн адил. Багийн төлбөр €300. Байр, хоол (Бямба гарагийн шарсан махны оройн хоол орно), тэмцээний футболк зэрэг багтсан"],
      ["Бүртгэл ба сонгон шалгаруулалт", "Багийн бүртгэл 2026 оны 12-р сарын 31-ний 23:59 цагт хаагдана (зохион байгуулагч). Зохион байгуулагч нь 2027 оны 1-р сард багуудыг сонгон мэдэгдэх бөгөөд нэхэмжлэхийг төлснөөр оролцоо баталгаажна"],
    ],
    factsNote: "Дээрх төлбөр нь зохион байгуулагчийн зарласан тэмцээний оролцооны төлбөр юм. RBA-ийн Япон талын оролцооны төлбөр (аяллын зардал орсон нийт дүн) хараахан тогтоогдоогүй бөгөөд баталгаажсан үед нь зарлана.",
    timelineTitle: "Өнөөг хүртэлх түүх — цаашид юу болох вэ",
    timeline: [
      ["2026.10", "ESV Lok Chemnitz-ийн өсвөрийн тамирчид Японд айлчиллаа (хоёр орчим долоо хоног)"],
      ["2026.11.12", "Freie Presse “Von Chemnitz nach Japan” нийтлэлийг нийтэллээ"],
      ["2026.11.25", "Torsten Loibl RBA-ийн онлайн семинарт лекц уншлаа"],
      ["2026.12.31", "Noah-Berge-Cup багийн бүртгэлийн эцсийн хугацаа (23:59)"],
      ["2027.01", "Зохион байгуулагч оролцох багуудыг сонгон мэдэгдэнэ"],
      ["2027.06.25–27", "5 дахь удаагийн Noah-Berge-Cup, Хемниц"],
    ],
    ctaTitle: "Хемницэд UNITED-ийн нэг хэсэг болон тоглоорой.",
    ctaBody: "Төрөлх багаа хадгалж, хугацаа хязгаартай багаар дэлхийд сорилт хийнэ. Энэ бол RBA UNITED. Хемницийн тэмцээнийг сонирхож буй тамирчид болон эцэг эхчүүд UNITED хуудсыг үзэж, бидэнтэй холбогдоорой.",
    ctaUnited: "RBA UNITED-г үзэх",
    ctaContact: "Холбоо барих",
    unitedHref: "/united",
    contactHref: "https://form.jotform.com/263084520901047",
    contactExternal: true,
  },
};

export function ChemnitzStory({ locale }: { locale: ChemnitzLocale }) {
  const c = content[locale];
  return (
    <article className={styles.article} lang={locale === "zh-cn" ? "zh-Hans" : locale === "zh-tw" ? "zh-Hant-TW" : locale}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>{c.kicker}</p>
          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.lead}>{c.lead}</p>
          <p className={styles.meta}>{c.dateLine}</p>
          <nav className={styles.langs} aria-label="Languages">
            {langNames.map(([loc, name]) => (
              <a key={loc} href={storyPaths[loc]} aria-current={loc === locale ? "true" : undefined}>
                {name}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <figure className={styles.photo}>
        <Image src="/rba-court-hero.png" alt={c.heroAlt} width={1672} height={941} priority />
        <figcaption className={styles.caption}>{c.heroCaption}</figcaption>
      </figure>
      <div className={styles.body}>
        {c.sections.slice(0, 4).map((s) => (
          <section key={s.heading} className={styles.section}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </section>
        ))}
        <figure style={{ margin: "0 0 clamp(36px,5vw,56px)" }}>
          <Image src="/journal/rba-united-yaima-cup-2026.jpg" alt={c.midAlt} width={1200} height={800} style={{ width: "100%", height: "auto", display: "block" }} />
          <figcaption className={styles.caption}>{c.midCaption}</figcaption>
        </figure>
        {c.sections.slice(4).map((s) => (
          <section key={s.heading} className={styles.section}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </section>
        ))}
        <section className={styles.facts} aria-label={c.factsTitle}>
          <p className={styles.factsSub}>{c.factsSub}</p>
          <h2>{c.factsTitle}</h2>
          <dl>
            {c.facts.map(([term, def]) => (
              <div key={term} style={{ display: "contents" }}>
                <dt>{term}</dt>
                <dd>{def}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.factsNote}>{c.factsNote}</p>
        </section>
        <h2 className={styles.timelineTitle}>{c.timelineTitle}</h2>
        <ol className={styles.timeline}>
          {c.timeline.map(([when, what]) => (
            <li key={when}>
              <time>{when}</time>
              <span>{what}</span>
            </li>
          ))}
        </ol>
        <section className={styles.cta}>
          <h2>{c.ctaTitle}</h2>
          <p>{c.ctaBody}</p>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={c.unitedHref}>{c.ctaUnited}</a>
            <a
              className={styles.ctaDark}
              href={c.contactHref}
              {...(c.contactExternal ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {c.ctaContact}
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}

export const chemnitzStoryPaths = storyPaths;
