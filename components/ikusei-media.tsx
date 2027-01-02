import Link from "next/link";
import Image from "next/image";
import styles from "./ikusei-media.module.css";

/*
 * BRAND NAME — 「育つ現場」 (SODATSU GENBA), formally decided by the user on
 * 2027-01-01 (see BRAND.md / DECISIONS.md in
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/).
 * Tagline: 「勝敗の前に、育ちを見よう。」
 * The former provisional name 「育成の現場」 is kept as a subtitle / SEO anchor
 * in the hub page metadata (app/ja/media/page.tsx).
 * To rename the media, change MEDIA_BRAND / MEDIA_BRAND_ROMAJI here and the
 * page metadata titles — nothing else in this file hard-codes the name.
 */
export const MEDIA_BRAND = "育つ現場";
export const MEDIA_BRAND_ROMAJI = "SODATSU GENBA";
export const MEDIA_TAGLINE = "勝敗の前に、育ちを見よう。";
export const MEDIA_DESCRIBE = "バスケットボールの育成を、データと現場の声で追う。";

const pillars = [
  {
    num: "PILLAR 01",
    title: "育成データと進路",
    text: "登録統計、進路の構造、制度の変化。出典を明記して積み上げる、このメディアの土台です。いちばん引用される資産にします。",
  },
  {
    num: "PILLAR 02",
    title: "指導者インタビュー",
    text: "学校、クラブ、Bユース、アカデミー。立場の違う指導者に、判断と制約を聞く。聞く相手は、RBAの関係者に限りません。",
  },
  {
    num: "PILLAR 03",
    title: "大会の記録",
    text: "育成年代の大会を、順位だけでなく「何が見えたか」で記録します。主催者と組んだ公式の記録も、ここに残ります。",
  },
  {
    num: "PILLAR 04",
    title: "保護者への解説",
    text: "進路、費用、地域移行、ケガと成長。家庭の判断に必要な情報を、煽らず、数字と一緒に届けます。",
  },
] as const;

/*
 * Parent guides. Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/EXPLAINER_01–04_*.md
 */
const guides = [
  {
    slug: "guide-pathways",
    no: "解説 ①",
    title: "進路——部活・クラブ・Bユース、3つの道は何が違うのか",
    audience: "小学校高学年〜中学生の保護者へ",
    summary:
      "部活・クラブ・Bユース。違いを見る物差しは、費用や練習の回数ではなく「誰が、どう教えているか」です。まず数字から、3つの道の違いを整理します。",
  },
  {
    slug: "guide-costs",
    no: "解説 ②",
    title: "費用——バスケにかかるお金の全体像",
    audience: "育成年代の保護者へ",
    summary: "相場の断定はしません。月謝の安さだけでは見えない全体像と、入る前に確認したい5項目を、地図として書きます。",
  },
  {
    slug: "guide-transition",
    no: "解説 ③",
    title: "地域移行——2026年から、部活はどう変わるのか",
    audience: "小中学生の保護者へ",
    summary: "「部活がなくなる」という不安に、決まっていることと、まだ決まっていないことを分けて、時系列で答えます。",
  },
  {
    slug: "guide-growth",
    no: "解説 ④",
    title: "ケガと成長——成長期の体との付き合い方",
    audience: "育成年代の保護者へ",
    summary: "IOCの合意声明をもとに、成熟の差と「休む日」の意味を書きます。今の順位は、才能の順位ではありません。",
  },
] as const;

export function MediaHome() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.mastTop}>
            <p className={styles.mastName}>{MEDIA_BRAND_ROMAJI}</p>
            <p className={styles.mastKind}>YOUTH BASKETBALL DEVELOPMENT MEDIA</p>
          </div>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>{MEDIA_BRAND}</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>{MEDIA_TAGLINE}</p>
          <p className={styles.heroLead}>
            日本のバスケットボールの「育成」を専門に取材するメディアです。学校の部活動、地域クラブ、Bリーグのユースチーム、アカデミー。子どもが育つ場所はひとつではありません。その全部を横断して、データと、現場の指導者の声で記録します。
          </p>
          <p className={styles.heroMeta}>
            読者は、進路を考える保護者と、日々の指導に立つコーチです。運営：Riot Basketball Academy（RBA、仙台）。このメディアはRBAが運営しています。運営者の開示と編集のルールは、先に公開しています。
          </p>
        </div>
      </header>

      <section className={styles.dataDesk} aria-label="数字で見る育成の現在地">
        <div className={styles.wrap}>
          <p className={styles.dataHead}>
            <span className={styles.dataHeadEn}>DATA DESK</span>
            <span className={`${styles.dataHeadJa} ${styles.serif}`}>数字で見る、育成の現在地</span>
          </p>
          <div className={styles.dataGrid}>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>約58万人</p>
              <p className={styles.dataLabel}>JBA登録選手（2024年度）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>135,458人</p>
              <p className={styles.dataLabel}>U18登録選手</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>655人</p>
              <p className={styles.dataLabel}>U18のうちBユース・クラブ側</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.dataNumSm} ${styles.serif}`}>29位・6位</p>
              <p className={styles.dataLabel}>FIBAユース世界ランキング（男子・女子）</p>
            </div>
          </div>
          <p className={styles.dataNote}>
            出典：JBA公式資料／台湾SPARTANSの集計／FIBA。各数値の出典と性質（一次資料／二次集計）は、関連記事の出典欄に明記しています。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>START HERE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>まず読む——育成の全体図</h2>
          <p className={styles.sectionLead}>
            はじめての方は、まずこの1本から。日本の育成がどういう構造で、どこへ向かっているのかを、データと制度から描いた創刊特集です。
          </p>
          <ul className={styles.list}>
            <li className={`${styles.item} ${styles.featureItem}`}>
              <figure className={styles.featureFigure}>
                <Image
                  src="/media/shizugawa-2026/team.webp"
                  alt="志津川育成CAMPの集合写真（2026年11月、宮城）"
                  fill
                  sizes="(max-width: 720px) 100vw, 1080px"
                  priority
                />
                <figcaption className={styles.featureCaption}>現場の記録——志津川育成CAMP（2026年11月・宮城）</figcaption>
              </figure>
              <div className={styles.featureBody}>
                <span className={styles.itemCat}>特集レポート</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href="/ja/media/report-2027">日本ユースバスケットボール育成レポート 2027（ミニ版）</Link>
                  </h3>
                  <p className={styles.itemSummary}>
                    U18登録選手の99.5%は学校の部活にいて、Bユースの路は655人。進路に迷う保護者にも、現場の指導者にも、全体図が要ります。数字の出典はすべて明記しました。
                  </p>
                </div>
                <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
              </div>
            </li>
            <li className={`${styles.item} ${styles.hasThumb}`}>
              <span className={styles.itemCat}>データ記事</span>
              <div className={styles.itemThumb}>
                <Image
                  src="/media/shizugawa-2026/court.webp"
                  alt="学校の体育館で行われる育成年代の試合（2026年11月、宮城・志津川）"
                  fill
                  sizes="(max-width: 720px) 100vw, 184px"
                />
              </div>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/position-01">現在地①——日本の育成を、世界の物差しで測る</Link>
                </h3>
                <p className={styles.itemSummary}>
                  登録選手58万人の土台と、Bユース・クラブ側655人の細さ。日本の育成は世界のどこにいるのかを、持ち上げではなく数字で示す連載の第1回です。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>データ記事</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/position-02">現在地②——大学バスケは「通過点」になったのか</Link>
                </h3>
                <p className={styles.itemSummary}>
                  連載「現在地」の第2回は、梯子の真ん中の階層です。登録651チームと1万2千人、特別指定選手とB.LEAGUEドラフト。制度は通過点に動き始めたのに、その「量」は測れない。その両方を書きます。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>特集</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/nba-question">日本からNBA選手は生まれるのか——土壌と現在地のあいだ</Link>
                </h3>
                <p className={styles.itemSummary}>
                  海外の指導者や保護者から、いちばん多く届く質問です。土壌の数字と、到達点の数字を並べて答えます。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>COMPETITIONS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>大会インデックス——公式ルートの地図</h2>
          <p className={styles.sectionLead}>
            バスケットボールLIVEが配信する大会を背骨に、U12→U15→U18→プロ・代表という日本の育成の公式ルートを、1枚の地図にしました。速報ではなく、大会と大会のあいだの「接続」を記録するインデックスです。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>大会カバレッジ</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/competitions">大会インデックス（年間カレンダー）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  全大会を月別・カテゴリー別に一覧。各大会の「進路のどこにあるか」と配信範囲、育つ現場のカバレッジ区分を示します。3x3は「配信なし」の空白として明示して載せています。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>旗艦カバレッジ</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/competitions/jr-winter-cup">京王 Jr.ウインターカップ2026-27——3つの路が、同じコートに立つ週</Link>
                </h3>
                <p className={styles.itemSummary}>
                  2027年1月4〜8日。部活・地域クラブ・Bユースが同じ土俵に立つ、U15日本一決定戦の予告編です。同じ週に神戸で行うRBA自身の国際交流との対比も、開示したうえで書きます。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={`${styles.item} ${styles.hasThumb}`}>
              <span className={styles.itemCat}>現場レポート</span>
              <div className={styles.itemThumb}>
                <Image
                  src="/media/saga-2026/group-1.jpg"
                  alt="佐賀WINTER CLINICの集合写真（2026年12月、佐賀）"
                  fill
                  sizes="(max-width: 720px) 100vw, 184px"
                  style={{ objectPosition: "50% 30%" }}
                />
              </div>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/saga-winter-clinic-2026">佐賀WINTER CLINIC——2日間、5つの部の記録</Link>
                </h3>
                <p className={styles.itemSummary}>
                  2026年12月28・29日、佐賀。県をまたいで集まった選手たちと、5つの部、361° Japanの表彰。当日の集合写真で、現場をそのまま記録します。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={`${styles.item} ${styles.hasThumb}`}>
              <span className={styles.itemCat}>現場レポート</span>
              <div className={styles.itemThumb}>
                <Image
                  src="/media/rtb-2027/newyear-sc-1.jpg"
                  alt="RTBのトレーニングルームで、バーの下でインバーテッドロウを行う選手と、フォームを見る選手たち（2027年1月2日、仙台）"
                  fill
                  sizes="(max-width: 720px) 100vw, 184px"
                />
              </div>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/rtb-newyear-sc-2027">年始は、体から始める——RTB新春S&amp;C、U12の午前の記録</Link>
                </h3>
                <p className={styles.itemSummary}>
                  2027年1月2日、仙台・RTB。ボールではなく体づくりから始まる新年。バーの下で自分の体重と向き合う選手と、互いのフォームを見る目を、当日の写真で記録します。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>LEVELS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>年代別レベル——梯子の全体図</h2>
          <p className={styles.sectionLead}>
            U12（ミニ）、U15（中学・クラブ）、U18（高校・Bユース）、大学、出口（B.LEAGUE・代表・海外）。全レベルに、日本の構造と数字と、世界の物差しを並べました。どの段が太く、どの段が細いのか。世界と比べて、どこにいるのか。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>全レベル索引</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/levels">年代別レベル——梯子の全体図</Link>
                </h3>
                <p className={styles.itemSummary}>
                  5つの段の現在地を1枚に。ユース世界ランキングは男子29位・女子6位。大学は、日本で一番「見えない」年代です。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>大学</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/levels/university">U18の先、大学という年代</Link>
                </h3>
                <p className={styles.itemSummary}>
                  インカレはバスケットボールLIVEの対象外。特待と推薦、特別指定選手。世界のNCAAと比べると、日本の大学の数字はほとんど公表されていません。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WORLD DESK</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>世界の育成事情</h2>
          <p className={styles.sectionLead}>
            日本を測るには、世界の物差しが先に要ります。土台、路、学校とクラブのバランス、家庭の負担、出口。同じ項目で、国ごとに育成の姿を記録する連載です。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>デスク</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world">世界・アジアデスク——日本の育成を、世界の側から見る</Link>
                </h3>
                <p className={styles.itemSummary}>
                  世界ランキングの中の日本の位置と、アジアの現場をまとめた窓口です。まず現在地を数字で置き、国ごとの構造と、RBAが実際に立っているアジアの現場を並べます。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第1回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-taiwan">台湾——学校リーグがアリーナを埋める国</Link>
                </h3>
                <p className={styles.itemSummary}>
                  日本にいちばん構造が近い国。體育班が専任コーチと訓練の上限を法規に書き、学校リーグのコーチにライセンスを求める。学校の中で専門化する完成形です。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第2回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-germany">ドイツ——学校ではなく、クラブが育てる国</Link>
                </h3>
                <p className={styles.itemSummary}>
                  土台は、ボランティアで回る2,123のクラブ。入口の広さはクラブの数が、指導の質は資格制度が担保する。日本と割り振りが逆の国です。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第3回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-korea">韓国——学校型のまま、地域移行を先に経験した隣国</Link>
                </h3>
                <p className={styles.itemSummary}>
                  日本と構造の近い隣国は、部活の地域移行にあたる動きを先に経験しました。2022年のU18アジアカップ決勝で日本を破った国の育成を、同じ項目で測ります。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>現場編</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-malaysia">マレーシア——ペナンの体育館で続く、指導の往復</Link>
                </h3>
                <p className={styles.itemSummary}>
                  ペナンとクアラルンプールで続けてきたクリニックと、州代表女子チームとの合同キャンプ。数字の前に、RBAが立ってきた現場の記録です。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>第4回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-china">中国——体育学校とアカデミーが並走する、巨大な育成圏</Link>
                </h3>
                <p className={styles.itemSummary}>
                  アジアカップで常に日本の前に立つ国。2027年2月には深圳のユースチームが来日します。巨大な育成圏の姿と、日本との接続を書きます。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>FOR PARENTS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>保護者のための解説</h2>
          <p className={styles.sectionLead}>
            進路、費用、地域移行、ケガと成長。家庭で判断するために必要なことを、煽らず、数字と一緒に書いた4本です。
          </p>
          <ul className={styles.list}>
            {guides.map((g) => (
              <li key={g.slug} className={styles.item}>
                <span className={styles.itemCat}>{g.no}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/ja/media/${g.slug}`}>{g.title}</Link>
                  </h3>
                  <p className={styles.itemSummary}>
                    {g.audience}。{g.summary}
                  </p>
                </div>
                <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>FOR COACHES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>指導者の方へ</h2>
          <p className={styles.sectionLead}>
            現場の指導者に向けた読み物と、RBAの指導者ネットワークの案内です。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>連載</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/interviews">指導者インタビュー——立場の違う4人に聞く</Link>
                </h3>
                <p className={styles.itemSummary}>
                  中学校の部活顧問、Bユースのコーチ、地域クラブの代表、高校の指導者。登場するのは全員、RBAの外の指導者です。「正解」ではなく「判断と制約」を聞きます。
                </p>
              </div>
              <span className={styles.itemState}>第1弾 取材準備中</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>案内</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/d-hub">D-HUB——指導者のネットワークと講習</Link>
                </h3>
                <p className={styles.itemSummary}>
                  RBAが運営する指導者ネットワーク「D-HUB」の案内ページです。講習や認定の情報は、こちらにまとめています。
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>MEDIA × NETWORK</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>読むメディアと、学ぶネットワーク</h2>
          <p className={styles.sectionLead}>
            {MEDIA_BRAND}とD-HUBは、役割の違う2つの入口です。読む場所と、参加する場所。その違いを、ここに整理します。
          </p>
          <div className={styles.duo}>
            <div className={styles.duoCard}>
              <p className={styles.duoRole}>読むメディア — MEDIA</p>
              <h3 className={`${styles.duoName} ${styles.serif}`}>{MEDIA_BRAND}</h3>
              <p className={styles.duoRomaji}>{MEDIA_BRAND_ROMAJI}</p>
              <p className={styles.duoText}>
                現場の記録・データ・インタビューを読む場所です。日本の育成の現在地を、数字と現場の声で伝えます。
              </p>
              <div className={styles.duoMeta}>
                <p className={styles.duoMetaRow}>
                  <span className={styles.duoMetaKey}>対象</span>
                  <span>保護者・選手・指導者——どなたでも</span>
                </p>
                <p className={styles.duoMetaRow}>
                  <span className={styles.duoMetaKey}>行為</span>
                  <span>読む</span>
                </p>
              </div>
              <p className={styles.duoFoot}>
                <Link className={styles.textLink} href="/ja/media/about">このメディアについて →</Link>
              </p>
            </div>
            <div className={styles.duoCard}>
              <p className={styles.duoRole}>学ぶネットワーク — NETWORK</p>
              <h3 className={`${styles.duoName} ${styles.serif}`}>D-HUB</h3>
              <p className={styles.duoRomaji}>COACH NETWORK</p>
              <p className={styles.duoText}>
                指導者が登録し、研修とつながりの中で学び合う、指導者のための仕組みです。読むだけでなく、参加して学ぶ場所です。
              </p>
              <div className={styles.duoMeta}>
                <p className={styles.duoMetaRow}>
                  <span className={styles.duoMetaKey}>対象</span>
                  <span>指導者</span>
                </p>
                <p className={styles.duoMetaRow}>
                  <span className={styles.duoMetaKey}>行為</span>
                  <span>参加・登録</span>
                </p>
              </div>
              <p className={styles.duoFoot}>
                <Link className={styles.textLink} href="/ja/d-hub">D-HUBを見る →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>IN OTHER LANGUAGES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>他の言語で読む</h2>
          <p className={styles.sectionLead}>
            日本の育成は、海外にも発信しています。英語では手紙形式のジャーナル、中国語では白皮書と連載を、それぞれの場所で出しています。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>ENGLISH</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <a href="https://japanyouthhoopsinsider.substack.com">Japan Youth Hoops（Substack）</a>
                </h3>
                <p className={styles.itemSummary}>
                  英語のジャーナルです。日本の育成の構造と現場を、手紙形式で海外の指導者・クラブ関係者に届けます。購読はSubstackのページから。
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>简体中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media">成长现场（簡体中文版）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  このメディアの簡体中文版です。「現在地」連載、世界の育成事情、大会インデックス、年代別レベル、指導者インタビューを、日本語版と同格で出しています。データの底本である
                  <a href="/downloads/japan-youth-basketball-whitepaper-2027-cn.pdf">白皮書『日本青少年篮球发展白皮书 2027』（PDF）</a>
                  もこちらから読めます。
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>繁體中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-tw/media">成長現場（繁體中文版）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  繁體中文版の玄関です。世界の育成事情・台湾編は、台湾の読者向けに台湾の語彙で書き直した繁體中文版を掲載しています。その他の連載は簡体中文版と相互に案内しています。
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>한국어</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ko/media">성장 현장（韓国語版）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  韓国語版の玄関です。現在地①、世界・アジアデスク、佐賀の現場レポートを韓国語で掲載しています。韓国の保護者と指導者に、日本の育成を直接届けるための版です。
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WHAT WE COVER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>4つの柱</h2>
          <p className={styles.sectionLead}>{MEDIA_DESCRIBE}扱う範囲は、この4つに絞ります。</p>
          <div className={styles.pillars}>
            {pillars.map((p) => (
              <div key={p.num} className={styles.pillar}>
                <p className={styles.pillarNum}>{p.num}</p>
                <h3 className={`${styles.pillarTitle} ${styles.serif}`}>{p.title}</h3>
                <p className={styles.pillarText}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.wrap}>
          <h2 className={`${styles.bandTitle} ${styles.serif}`}>運営者と、編集のルールについて</h2>
          <p className={styles.bandText}>
            運営者は、アカデミーのRBA自身です。自分たちの主催事業の扱い、広告と記事の区別、間違いの直し方、未成年者の写真の扱い。都合の悪いところも含めて、ルールは先に公開してから始めます。
          </p>
          <Link className={styles.textLink} href="/ja/media/about">
            このメディアについて・編集方針 →
          </Link>
        </div>
      </section>
    </div>
  );
}

export function MediaReportArticle() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            特集レポート / FLAGSHIP REPORT
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            日本ユースバスケットボール育成レポート 2027（ミニ版）
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。RBA自身の事業の宣伝ではなく、日本の育成全体の構造を扱います。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <figure className={styles.heroFigure}>
          <div className={styles.heroImgWrap}>
            <Image
              src="/media/shizugawa-2026/team.webp"
              alt="志津川育成CAMPの集合写真（2026年11月、宮城）"
              fill
              sizes="(max-width: 720px) 100vw, 1080px"
              priority
            />
          </div>
          <figcaption className={styles.photoCaption}>
            志津川育成CAMP（2026年11月、宮城）の集合写真。58万人の土台は、こうした地域の体育館に集まる選手たちでできています。撮影：RBA
          </figcaption>
        </figure>

        <div className={styles.body}>
          <h2>はじめに——なぜ「育成」だけを追うメディアを作るのか</h2>
          <p>
            日本のバスケの記事は、たいていプロの話です。Bリーグの試合結果、代表の発表、NBAの日本人選手。もちろん大事な話です。でも、選手がどう育つか、その過程だけを追うメディアは日本にありませんでした。
          </p>
          <p>
            まず数を見てください。JBAの登録選手は約58万人（2024年度、2025年3月1日時点・JBA公式資料）。その大半はU12・U15・U18、つまり育成年代です。58万人の日常が起きている場所——学校の部活動、地域クラブ、Bリーグのユースチーム、アカデミー——を横断して記録する場所がない。だから作ります。
          </p>
          <p>このレポートは、その創刊号です。日本の育成の全体図を、データと制度から描きます。良いところも、都合の悪いところも、両方書きます。</p>

          <h2>1. 全体図——「はしご」ではなく「2本の並行路」</h2>
          <p>
            日本の育成で一番多い誤解は、「ミニバス→中学→高校→大学→プロ」という一本のはしごだと思い込むことです。実態は、太さのまったく違う2本の並行路です。
          </p>
          <p>
            1本目は学校の路。U18の登録選手135,458人のうち、99.5%が学校のチームに所属しています（台湾SPARTANSバスケットボールアカデミーが自チームのコーチ陣向けに集計した統計。二次集計です）。八村塁はこの路の出身です。仙台の明成高校でウインターカップ3連覇を果たし、ゴンザガ大学を経て2019年のNBAドラフト9位。彼は商業アカデミーの卒業生ではなく、学校の体育館と教師コーチに育てられた選手です。
          </p>
          <p>
            2本目はクラブの路。BリーグのクラブはU15とU18のユースチームを持ち、その数はU15が51チーム、U18が40チーム（B.LEAGUE発表、2025年9月）。選抜され、専門コーチに教わり、週3回以上練習する、細くて速い路です。ただしU18年代でこの路にいる選手は655人。13万人超と655人。並べれば、細さが分かります。
          </p>
          <p>
            2本は大学で交わります。日本のエリート路線の主幹は「学校→大学→プロ」で、「特別指定選手」制度がその接続を早めています。在学中からBリーグの試合に出られるこの制度の利用者は、2016-17シーズンの32人から2019-20シーズンの52人へ増えました（FIBA公表資料）。
          </p>

          <h2>2. 数字で見る土台</h2>
          <table>
            <thead>
              <tr>
                <th>項目</th>
                <th>数値</th>
                <th>出典</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>JBA登録選手総数</td><td>約580,000人（2024年度）</td><td>JBA公式資料（2025年3月1日時点）</td></tr>
              <tr><td>U18登録選手</td><td>135,458人</td><td>台湾SPARTANSの集計（二次集計）</td></tr>
              <tr><td>うち学校チーム所属</td><td>99.5%</td><td>同上</td></tr>
              <tr><td>うちBユース／クラブ側</td><td>655人</td><td>同上</td></tr>
              <tr><td>B.LEAGUE U15ユース</td><td>51チーム</td><td>B.LEAGUE発表（2025年9月）</td></tr>
              <tr><td>B.LEAGUE U18ユース</td><td>40チーム</td><td>同上</td></tr>
              <tr><td>ウインターカップ出場</td><td>男女各60校</td><td>大会要項（白皮書2027で確認）</td></tr>
              <tr><td>特別指定選手</td><td>32人（2016-17）→52人（2019-20）</td><td>FIBA公表資料</td></tr>
            </tbody>
          </table>
          <p>
            読み方は2つ。まず、土台の広さです。58万人の底辺があるからこそ、172cmの河村勇輝のような選手が「例外」ではなく「確率の結果」として現れます。もうひとつは、細さの自覚。655人という数字は、クラブの路が「選ばれた子の路」だとはっきり示しています。進路を考えるなら、まずこの太さの違いからです。
          </p>

          <h2>3. ルールが選手を作る——2015年のマンツーマンの決定</h2>
          <p>
            2015年、日本は低年代の防守ルールを大きく変えました。U12とU15ではゾーンディフェンスを禁じ、マンツーマンを義務化したのです。当時、小学生の試合の約9割がゾーンだったと報じられています（SoraNews24の当時報道）。
          </p>
          <p>
            運用は本気です。試合にはマンツーマン・コミッショナーが置かれ、黄旗で警告、赤旗で違反を取ります。2回目の赤旗はフリースローとボール権のペナルティ。指導要領ではなく、罰則つきのルールとして回しています。JBAは年代別の指導方針を文書化し、2025年にはマンツーマン推進の新しい資料も出しました。ミニバスでは小さな5号球を使うなど、用具も発育段階に合わせています。
          </p>
          <p>
            なぜここまでするか。ゾーンは、大人が「今週末の試合に勝つ」ための近道だからです。弱い守備の子を隠せる。でもその借りは、16歳、18歳になって一対一で守らなければならなくなった時に、子どもが払います。日本の選択は、制限を子どもではなく大人にかけることでした。勝ち方の一部をルールで取り上げ、コーチに「教える」ことから逃げられなくした。
          </p>
          <p>
            反対の声もあります。中学の現場からは、マンツーマンの運用が硬直化し、ヘルプの判断まで「教え込まれなく」なっているのではないか、ゾーンへの対処を学ぶ機会が失われているのではないか、という指摘が出ています。ルールは大人を律しますが、大人の新しい怠け方（基準への適合が目的化すること）を生むこともある。この議論は日本の体育館の中で続いています。私たちの立場は単純で、「大人を制限して子どもを守るルールは残す。大人を守るために子どもを縛るルールは疑う」。この物差しは、どの国の制度にも当てはまります。
          </p>

          <h2>4. 部活という日常</h2>
          <p>育成の主戦場は、華やかな大会ではなく、放課後の体育館です。</p>
          <p>
            頻度は、中学で週5日、高校で週6日が最も一般的とされます（スポーツ庁のガイドラインを引用した公開解説による）。平日は2〜3時間。2018年以降は国のガイドラインが平日2時間・週末3時間の上限を示していますが、現場の実感との間には距離があります。
          </p>
          <p>
            教えるのは、たいてい学校の教師です。昼は数学や国語を教え、放課後に体育館に立つ。部活は基本的に無料で、在校生なら誰でも入れる。この「無料で、広くて、教師が回す」構造が、日本の底辺の広さを支えてきました。同時に、当たり外れの源でもあります。教える人の質が、通う学校次第で決まってしまう。
          </p>
          <p>
            そして選手は、自分たちで体育館を運営します。ボールを集め、モップをかけ、用具を片付け、整列して挨拶をする。1年生はまず運営の仕事から集団に入り、やがて教える側の先輩になる。外からは「文化」に見えますが、内側から見ればこれは人手の問題です。教師1人が40人を見る以上、選手が運営を担わなければ体育館は回らない。規律とは、義務のかたちなのです。
          </p>
          <p>
            この日常が美しく見えるとしたら、その土台には教師の無償の長時間労働があります。忘れてはいけないところです。次の章の改革は、まさにそこから始まっています。
          </p>

          <h2>5. 改革の只中——部活の地域移行、2026–2031</h2>
          <p>
            2026年度から2031年度は「改革実施期間」。部活を学校から地域クラブへ移す期間だと、国は位置づけました。まず休日から。次に平日へ。背景は2つあります。教師の働き方が限界に来ていることと、少子化でチームが組めない学校が増えていることです。2025年12月の合同ガイドラインには、地域クラブの組織のあり方、指導者の資格、保護者が費用を分担する仕組みが書かれました。
          </p>
          <p>
            先行する地域では、もう心配の声が上がっています。無料だった学校の部活が、月謝のかかる地域クラブになったら、払えない家庭の子どもはどこへ行くのか。送迎は誰がするのか。日本の育成の最大の強みは「無料の広い土台」でした。その土台が有料化し、細かく分かれていくなら、日本は近隣諸国と同じ姿——クラブ中心、家庭負担中心——に近づきます。それが衰退なのか進化なのか、答えは2031年の先にしか分かりません。
          </p>
          <p>
            海外の指導者や関係者にも、実務の話として効いてきます。今後10年、日本で交流の相手になるのは学校だけではなくなります。地域クラブが新しい受け皿になり、対戦相手になっていく。変化の地図を持っている側が、次の周期の人脈を作ります。
          </p>

          <h2>6. このレポートの限界と、これから</h2>
          <p>
            正直に書きます。このレポートの数字の一部（U18の内訳）は、公的機関の一次公表ではなく、海外アカデミーの集計に依っています。JBAの登録統計は公表されていますが、年代×所属形態の細かい内訳は、日本の公的資料の形では簡単には手に入りません。育成を語るための基礎データが、そもそも日本の公の場所にそろっていない。それ自体が、このメディアを作る理由のひとつです。
          </p>
          <p>2027年版でやることは、決めています。</p>
          <ul>
            <li>四半期ごとに、登録・進路・大会のデータを更新し、出典と集計方法を明記して公開する</li>
            <li>学校・クラブ・Bユース・アカデミーの指導者インタビューを隔週で積み上げる（第1弾の顔ぶれは本パックの取材計画に記載）</li>
            <li>地域移行の先行地域の追跡取材を行う</li>
            <li>年1回、このレポートの完全版を出す</li>
          </ul>
          <p>
            データの引用は自由です。ただし出典として「{MEDIA_BRAND}『日本ユースバスケットボール育成レポート 2027』」と明記してください。数字の誤りに気づいた方は、訂正窓口までご連絡ください。訂正は公開の記録として残します。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              JBA登録選手数（2024年度）：日本バスケットボール協会 公式資料（2025年3月1日時点）
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>U18登録内訳（135,458人／学校99.5%／クラブ側655人）：台湾SPARTANSバスケットボールアカデミーの集計。RBA『日本青少年篮球发展白皮书 2027』注1経由の二次集計</li>
            <li>B.LEAGUEユースチーム数（U15 51／U18 40）：B.LEAGUE発表（2025年9月）</li>
            <li>特別指定選手数の推移（32人→52人）：FIBA公表資料</li>
            <li>2015年マンツーマン義務化と当時のゾーン比率：RBA『日本青少年篮球发展白皮书 2027』第2章（JBA資料およびSoraNews24当時報道に基づく）</li>
            <li>部活動の頻度・ガイドライン上限、地域移行の改革実施期間と2025年12月合同ガイドライン：同白皮書第4・5章</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="report" />
    </article>
  );
}

/*
 * Scene report format #1 — photo-led record of a real RBA event.
 * Saga WINTER CLINIC, 2026-12-28/29. Facts verified against the on-site
 * records in ~/workspace/proactivity/saga-day2-pack-2026-12-28/ (report
 * draft + IG post draft): 5 sessions over 2 days, 48 players, participants
 * from Saga/Oita/Fukuoka/Nagasaki/Hiroshima, 361° Japan award boards.
 * The session-to-photo mapping was NOT confirmed on site, so captions
 * describe only what each photo shows. The Day-1 venue name is not public
 * and is not named here.
 */
export function MediaSagaReport() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            現場レポート / SCENE REPORT — SAGA
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            佐賀WINTER CLINIC——2日間、5つの部の記録
          </h1>
          <p className={styles.articleMeta}>
            2026年12月28日・29日／佐賀県内の体育館（2会場）
            <br />
            主催：Riot Basketball Academy／表彰サポート：361° Japan
          </p>
          <p className={styles.disclosure}>
            開示：これは、RBA自身が主催したクリニックの記録です。宣伝ではなく、当日の現場をそのまま残すための「現場レポート」として書きます。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={`${styles.body} ${styles.bodyWide}`}>
          <p>
            年末の佐賀で、2日間のクリニックを開いた。集まってくれたのは、佐賀の選手だけではない。大分、福岡、長崎、広島。県をまたいで、体育館に来てくれた。
          </p>
          <p>
            構成は、1日目が3つの部、2日目が2つの部。合わせて5つの部に、48人の選手が参加した。各部の終わりには、361° Japanの優秀賞を渡した。
          </p>

          <div className={styles.reportFacts} role="group" aria-label="開催記録">
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>日程</span>
              <span>2026年12月28日（月）・29日（火）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>会場</span>
              <span>佐賀県内の体育館（2会場）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>参加</span>
              <span>選手48人（佐賀・大分・福岡・長崎・広島から）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>構成</span>
              <span>全5部（1日目3部／2日目2部）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>表彰</span>
              <span>361°優秀賞（各部）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>主催</span>
              <span>Riot Basketball Academy</span>
            </p>
          </div>

          <figure className={`${styles.sceneFigure} ${styles.sceneFigureCenter}`}>
            <Image
              src="/media/saga-2026/group-2.jpg"
              alt="佐賀WINTER CLINICの集合写真（2026年12月29日、佐賀）"
              width={1108}
              height={1477}
              sizes="(max-width: 720px) 100vw, 600px"
              priority
            />
            <figcaption className={styles.photoCaption}>
              集合写真。手前のボードは、361°の優秀賞のもの。この2日間、各部の終わりに、この形で写真を撮った。
            </figcaption>
          </figure>

          <p>
            学年も、所属チームも、ばらばらです。それでも、同じ体育館で同じボールを追えば、名前を覚えるのに時間はかからない。クリニックの現場はいつも、そういう場所です。
          </p>

          <div className={styles.sceneGrid}>
            <figure className={styles.sceneFigure}>
              <Image
                src="/media/saga-2026/group-1.jpg"
                alt="佐賀WINTER CLINICの集合写真（2026年12月、佐賀）"
                width={1108}
                height={1477}
                sizes="(max-width: 720px) 100vw, 440px"
              />
              <figcaption className={styles.photoCaption}>各部の終わりの集合写真から。</figcaption>
            </figure>
            <figure className={styles.sceneFigure}>
              <Image
                src="/media/saga-2026/group-3.jpg"
                alt="佐賀WINTER CLINICの集合写真（2026年12月、佐賀）"
                width={1108}
                height={1477}
                sizes="(max-width: 720px) 100vw, 440px"
              />
              <figcaption className={styles.photoCaption}>表彰のボードと一緒に。渡す側より、持つ側の手が少し誇らしそうでした。</figcaption>
            </figure>
          </div>

          <p>
            1日目は、夜の部まで3つの部を通しで行いました。窓の外が真っ暗になっても、最後まで声は出ていました。
          </p>

          <figure className={`${styles.sceneFigure} ${styles.sceneFigureCenter}`}>
            <Image
              src="/media/saga-2026/group-4.jpg"
              alt="佐賀WINTER CLINIC、夜の体育館での集合写真（2026年12月、佐賀）"
              width={1108}
              height={1477}
              sizes="(max-width: 720px) 100vw, 600px"
            />
            <figcaption className={styles.photoCaption}>
              夜の体育館で。窓の外はもう真っ暗でした。
            </figcaption>
          </figure>

          <p>
            参加してくれた選手、送り出してくれた保護者の皆さま、共催の地元の皆さま、表彰を支えてくれた361° Japanの皆さま、ありがとうございました。現場の記録は、ここに残します。
          </p>
          <p className={styles.photoCaption}>
            写真はいずれも2026年12月28・29日、佐賀の会場で撮影した当日の集合写真です（撮影：RBA）。
          </p>
        </div>
      </div>
      <MediaNextNav current="saga-2026" />
    </article>
  );
}

/*
 * Scene report format #2 — photo-led record of an RBA base session.
 * RTB New Year S&C clinic, 2027-01-02 (U12 morning session), at Riot
 * Training Base, Sendai. The photo is the on-site record of the day;
 * the caption describes only what it shows. No participant is named.
 * Article text: ~/workspace/proactivity/rtb-newyear-article-2027-01-02/ARTICLE.md
 */
export function MediaRtbNewyearReport() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            現場レポート / SCENE REPORT — SENDAI RTB
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            年始は、体から始める——RTB新春S&amp;C、U12の午前の記録
          </h1>
          <p className={styles.articleMeta}>
            2027年1月2日（土）／Riot Training Base（仙台市若林区大和町）
            <br />
            主催：Riot Basketball Academy
          </p>
          <p className={styles.disclosure}>
            開示：これは、RBA自身が運営する施設でのセッションの記録です。宣伝ではなく、当日の現場をそのまま残すための「現場レポート」として書きます。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={`${styles.body} ${styles.bodyWide}`}>
          <p>
            正月2日。仙台のRTBに、U12の選手が集まった。私たちの新年は、ボールではなく体づくりから始まる。
          </p>

          <figure className={`${styles.sceneFigure} ${styles.sceneFigureCenter}`}>
            <Image
              src="/media/rtb-2027/newyear-sc-1.jpg"
              alt="RTBのトレーニングルームで、バーの下でインバーテッドロウを行う選手と、フォームを見る選手たち（2027年1月2日、仙台）"
              width={1206}
              height={904}
              sizes="(max-width: 720px) 100vw, 720px"
              priority
            />
            <figcaption className={styles.photoCaption}>
              インバーテッドロウ。バーの下に体を滑り込ませ、一直線のまま引き寄せる。両脇の選手は、組になった相手のフォームを見ている。
            </figcaption>
          </figure>

          <p>
            写真の種目はインバーテッドロウ。ラックに低くセットしたバーの下に体を滑り込ませ、体を一直線に保ったまま、バーへ胸を引き寄せる。自重で背中と体幹に効かせるトレーニングです。両脇では、組になった選手がフォームを見ている。
          </p>
          <p>
            育成年代の体づくりで、最初にやることは重さを増やすことではない。自分の体重を、正しい形で扱えるようになること。成長期は、骨が伸びる速さに筋肉や腱が追いつかない時期がある。扱う重量より先に、姿勢と関節の位置を体に覚えさせる。順番を間違えると、伸びる時期の体を壊す。
          </p>
          <p>
            見ている側も、ただ待っているわけではない。次は自分の番だ。体のラインがまっすぐ保てているか。引き寄せる位置は合っているか。人のフォームを見ることは、そのまま自分の確認になる。RTBのS&amp;Cでは、選手同士が互いの形を見る。この「見る目」は、コートで味方の動きを見る目と地続きです。
          </p>
          <p>
            バスケットの技術は、体が土台になる。走る、止まる、ぶつかる、跳ぶ。その全部を支える体がなければ、技術は積み上がらない。新年最初のセッションを体づくりに使うのは、その順番を年の初めに確認するためです。
          </p>

          <div className={styles.reportFacts} role="group" aria-label="開催記録">
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>日程</span>
              <span>2027年1月2日（土）・3日（日）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>会場</span>
              <span>Riot Training Base（仙台市若林区大和町）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>構成</span>
              <span>U12の部（10:00–12:30）／U15の部（14:00–16:30）</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>主催</span>
              <span>Riot Basketball Academy</span>
            </p>
          </div>

          <p>
            新春S&amp;Cクリニックは、1月3日も続く。U15の部は午後から。正月の静かな午前、バーの下で自分の体と向き合う選手がいる。それが、私たちの2027年の始まりです。
          </p>
          <p className={styles.photoCaption}>
            写真は2027年1月2日、RTBで撮影した当日のセッションの様子です（撮影：RBA）。
          </p>
        </div>
      </div>
      <MediaNextNav current="rtb-newyear-2027" />
    </article>
  );
}

export function MediaAbout() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>ABOUT / EDITORIAL POLICY</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>このメディアについて</h1>
          <p className={styles.heroLead}>
            {MEDIA_BRAND}は、日本のバスケットボールの「育成」を専門に取材するメディアです。学校の部活動、地域クラブ、Bリーグのユースチーム、アカデミー。子どもが育つ場所の全部を横断して、データと、現場の指導者の声で記録します。読者は、進路を考える保護者と、日々の指導に立つコーチです。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>DISCLOSURE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>運営者について（開示）</h2>
          <div className={styles.ruleList}>
            <p>このメディアは、Riot Basketball Academy（RBA、仙台）が運営しています。隠しません。</p>
            <p>
              RBAは育成年代の指導と国際交流を行うアカデミーであり、このメディアの発行人である西尾優人は、RBAの指導者です。つまり私たちは「外から眺める報道」ではなく、「現場にいる当事者による記録」です。強み（現場に入れること）と弱み（自分たちの宣伝に見えること）は、分かっています。だからルールを先に公開し、それに沿って運営します。
            </p>
            <p>
              {MEDIA_BRAND}は、日本を代表する育成世代のメディアパートナーになります。大会やクラブ、学校といった現場の担い手と並び、育成の記録と、進路を考えるための材料を積み上げます。その役割を引き受ける立場から書きます。
            </p>
            <p>
              編集の軸は、日本の育成を世界のバスケットボールとつないで見ること、そして日本の現在地を、データに基づいて正直に示すことです。持ち上げるための記事は書きません。現在地が分からなければ、次に何をすべきかも決められないからです。
            </p>
            <p>
              なお、RBAにはもうひとつ、指導者が登録し、研修とつながりの中で学び合うネットワーク「D-HUB」があります。{MEDIA_BRAND}は読むためのメディア、D-HUBは参加するための仕組み——役割の違う、2つの入口です。
              <Link className={styles.textLink} href="/ja/d-hub">D-HUBを見る →</Link>
            </p>
          </div>

          <p className={styles.sectionIndex} style={{ marginTop: 56 }}>RULES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>取材と掲載のルール</h2>
          <div className={styles.ruleList}>
            <h3>1. 自分たちの主催事業の扱い</h3>
            <p>
              RBAが主催・共催する大会やクリニックを取り上げる記事には、冒頭に「主催者発表」であることを明記します。独立した報道の体裁で自社の事業を紹介することはしません。大会の順位や育成データを扱う特集では、RBAのプログラムも他団体と同じ基準で並べるか、外す場合はその理由を書きます。
            </p>
            <h3>2. 広告と記事の区別</h3>
            <p>
              金銭や物品の提供を受けて掲載する内容には、記事の冒頭に「広告」または「PR」とはっきり表示します。表示は小さな文字やハッシュタグに埋もれさせません。広告の相手先を、通常の取材記事で優遇することも、ランキングやデータ特集に含めることもありません。
            </p>
            <h3>3. 間違いの直し方</h3>
            <p>
              誤りが分かったら、記事の末尾に「訂正」として、いつ・何を・どう直したかを日付つきで追記します。こっそり書き換えることはしません。訂正の一覧はこのページの下部にまとめ、誰でも確認できるようにします。誤りの指摘は48時間以内の確認を目標に受け付けます。
            </p>
            <h3>4. 批判的に書くときの約束</h3>
            <p>
              特定の団体や指導者の方針に疑問を呈する記事では、公表前に、関係する部分の原稿を相手方に示し、反論や補足があれば併記します。驚かせるための出し方はしません。
            </p>
            <h3>5. 何を取材し、何を取材しないか</h3>
            <p>
              毎年、取材した大会・団体の一覧と、選んだ理由を公表します。「知り合いだけを取り上げている」と言われないための、最低限の説明責任です。取材の申し出は常時受け付けます。掲載の対価を求めることはありません。
            </p>
            <h3>6. 未成年者の写真・映像について</h3>
            <p>
              育成年代の選手の写真・映像は、主催者の定めるルールと保護者の同意がある場合にだけ使います。公式大会では、肖像の権利は主催団体に帰属し、主催者が認めたメディアだけが利用できるのが原則です。私たちはその承認の範囲内でのみ撮影・掲載します。
            </p>
            <p>
              RBA主催の行事では、参加申込とは別に、メディア掲載への同意を保護者に確認します。同意しない場合でも、参加そのものに一切の不利益はありません。小学生（U12）の選手については、顔と氏名と学校名がそろう形での掲載は、保護者の明示的な同意がある場合に限ります。特定の選手個人の体格や体重への論評は書きません。
            </p>
            <h3>7. 個人情報と取材源</h3>
            <p>
              取材で得た個人情報は、記事の目的以外に使いません。匿名を条件に話してくださった方の情報は、たとえ推測が可能でも特定につながる書き方をしません。
            </p>
          </div>

          <p className={styles.sectionIndex} style={{ marginTop: 56 }}>CORRECTIONS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>訂正記録</h2>
          <div className={styles.ruleList}>
            <p>現在、訂正記録はありません。誤りがあれば、ここに日付順で追記します。</p>
          </div>
        </div>
      </section>

      <MediaNextNav current="about" />
    </div>
  );
}

/* ---------- shared "read next" navigation ---------- */

const nextItems = [
  {
    key: "hub",
    cat: "メディア",
    title: `${MEDIA_BRAND} トップ`,
    summary: "記事の一覧と、このメディアが扱う範囲。",
    href: "/ja/media",
  },
  {
    key: "report",
    cat: "特集レポート",
    title: "日本ユースバスケットボール育成レポート 2027（ミニ版）",
    summary: "日本の育成の全体図を、データと制度から描く創刊特集。",
    href: "/ja/media/report-2027",
  },
  {
    key: "position-01",
    cat: "データ記事",
    title: "現在地①——日本の育成を、世界の物差しで測る",
    summary: "58万人の土台と、655人の細さ。日本の育成の現在地を、世界の側から測る。",
    href: "/ja/media/position-01",
  },
  {
    key: "position-02",
    cat: "データ記事",
    title: "現在地②——大学バスケは「通過点」になったのか",
    summary: "651チームと1万2千人。特別指定とドラフトで動き始めた「出口」の制度と、測れない量の話。",
    href: "/ja/media/position-02",
  },
  {
    key: "nba-question",
    cat: "特集",
    title: "日本からNBA選手は生まれるのか——土壌と現在地のあいだ",
    summary: "海外からいちばん多く届く質問に、土壌と到達点の数字で答える。",
    href: "/ja/media/nba-question",
  },
  {
    key: "world-taiwan",
    cat: "世界の育成事情",
    title: "世界の育成事情① 台湾——学校リーグがアリーナを埋める国",
    summary: "日本にいちばん構造が近い国。體育班、コーチのライセンス、進学への直結——学校の中で専門化する完成形。",
    href: "/ja/media/world-taiwan",
  },
  {
    key: "world-germany",
    cat: "世界の育成事情",
    title: "世界の育成事情② ドイツ——学校ではなく、クラブが育てる国",
    summary: "会員28万8千人、クラブ2,123。クラブが育てる国は、入口の広さと指導の質をどう担保しているのか。",
    href: "/ja/media/world-germany",
  },
  {
    key: "world",
    cat: "世界・アジアデスク",
    title: "世界・アジアデスク——日本の育成を、世界の側から見る",
    summary: "世界ランキングの中の日本の位置と、アジアの現場をまとめた窓口。数字の現在地と、国ごとの構造を並べる。",
    href: "/ja/media/world",
  },
  {
    key: "world-position",
    cat: "世界デスク",
    title: "世界の中の日本の現在地——ランキングと、アジアの順位表で読む",
    summary: "ユース世界ランキングは男子29位・女子6位。アジアカップの順位表と並べると、男女で現在地が違うことが見えてくる。",
    href: "/ja/media/world-position",
  },
  {
    key: "world-korea",
    cat: "世界の育成事情",
    title: "世界の育成事情③ 韓国——学校型のまま、地域移行を先に経験した隣国",
    summary: "日本と構造の近い隣国。2022年のU18アジアカップ決勝の相手であり、日本の地域移行の先行事例として読める国。",
    href: "/ja/media/world-korea",
  },
  {
    key: "world-malaysia",
    cat: "世界の育成事情・現場編",
    title: "マレーシア——ペナンの体育館で続く、指導の往復",
    summary: "ペナンとクアラルンプールで続けてきたクリニックと、州代表女子との合同キャンプ。RBAが立ってきた現場の記録。",
    href: "/ja/media/world-malaysia",
  },
  {
    key: "world-china",
    cat: "世界の育成事情",
    title: "世界の育成事情④ 中国——体育学校とアカデミーが並走する、巨大な育成圏",
    summary: "アジアカップで常に日本の前に立つ国。2027年2月の深圳チーム来日と、中国語の白皮書という既存の接続から読む。",
    href: "/ja/media/world-china",
  },
  ...guides.map((g) => ({
    key: g.slug,
    cat: `保護者への${g.no}`,
    title: g.title,
    summary: `${g.audience}。${g.summary}`,
    href: `/ja/media/${g.slug}`,
  })),
  {
    key: "competitions",
    cat: "大会インデックス",
    title: "大会インデックス——日本の育成の公式ルート地図",
    summary: "バスケットボールLIVEの配信大会を背骨に、U12→U15→U18→プロ・代表の接続を描く。",
    href: "/ja/media/competitions",
  },
  {
    key: "saga-2026",
    cat: "現場レポート",
    title: "佐賀WINTER CLINIC——2日間、5つの部の記録",
    summary: "2026年12月28・29日、佐賀。県をまたいで集まった選手たちと、361° Japanの表彰を、当日の集合写真で記録する。",
    href: "/ja/media/saga-winter-clinic-2026",
  },
  {
    key: "rtb-newyear-2027",
    cat: "現場レポート",
    title: "年始は、体から始める——RTB新春S&C、U12の午前の記録",
    summary: "2027年1月2日、仙台・RTB。ボールではなく体づくりから始まる新年。バーの下で自分の体重と向き合う選手と、互いのフォームを見る目を、当日の写真で記録する。",
    href: "/ja/media/rtb-newyear-sc-2027",
  },
  {
    key: "levels",
    cat: "年代別レベル",
    title: "年代別レベル——梯子の全体図",
    summary: "U12から出口まで、全レベルに日本の数字と世界の相対位置を並べた索引。",
    href: "/ja/media/levels",
  },
  {
    key: "interviews",
    cat: "指導者インタビュー",
    title: "指導者インタビュー——立場の違う4人に聞く",
    summary: "RBAの外の指導者に、判断と制約を聞く連載。第1弾は取材準備中。",
    href: "/ja/media/interviews",
  },
  {
    key: "about",
    cat: "編集方針",
    title: "このメディアについて・編集方針",
    summary: "運営者の開示と、取材と掲載のルール。",
    href: "/ja/media/about",
  },
] as const;

export function MediaNextNav({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>CONTINUE</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>次に読む</h2>
        <ul className={styles.list}>
          {nextItems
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

/* ---------- parent guides ---------- */

function GuideShell({
  no,
  title,
  audience,
  current,
  children,
  endnote,
}: {
  no: string;
  title: React.ReactNode;
  audience: string;
  current: string;
  children: React.ReactNode;
  endnote: React.ReactNode;
}) {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            保護者への解説 {no} / FOR PARENTS
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>{title}</h1>
          <p className={styles.articleMeta}>
            対象：{audience}
            <br />
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）
          </p>
        </header>
        <div className={styles.body}>{children}</div>
        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          {endnote}
        </div>
      </div>
      <MediaNextNav current={current} />
    </article>
  );
}

export function MediaGuidePathways() {
  return (
    <GuideShell
      no="①"
      title={
        <>
          進路——部活・クラブ・Bユース、
          <br />
          3つの道は何が違うのか
        </>
      }
      audience="小学校高学年〜中学生の保護者"
      current="guide-pathways"
      endnote={
        <p>
          JBA登録資料（2024年度）、B.LEAGUE発表（2025年9月）、台湾SPARTANS集計のU18内訳。詳細は「
          <Link href="/ja/media/report-2027">日本ユースバスケットボール育成レポート 2027</Link>
          」を参照。
        </p>
      }
    >
      <p>
        中学校に入るとき、バスケットボールを続ける道は大きく3つあります。学校の部活動、地域のクラブチーム、そしてBリーグのユースチームです。3つの道に「正解」はありません。あるのは違いだけです。
      </p>

      <h2>まず数字から</h2>
      <p>
        U18の登録選手135,458人のうち、99.5%は学校のチームに所属しています。Bユースやクラブ側にいるのは655人。日本のバスケは今も、圧倒的に部活が本体です。八村塁も、学校（明成高校）の部活から育ちました。「プロになるには部活ではダメ」という言い方は、数字の上では成り立ちません。
      </p>

      <h2>3つの道の違い</h2>
      <p>
        <strong>学校の部活動</strong>
      </p>
      <ul>
        <li>
          <strong>教える人：</strong>学校の教師が中心。バスケ経験の有無は学校次第で、ここに一番ばらつきがあります
        </li>
        <li>
          <strong>費用：</strong>基本は無料に近く、家庭の負担は小さい
        </li>
        <li>
          <strong>練習：</strong>中学で週5日、高校で週6日が一般的とされる頻度。量は確保されます
        </li>
        <li>
          <strong>仲間：</strong>同じ学校の生徒。学校生活と一体です
        </li>
        <li>
          <strong>注意点：</strong>2026年度から、部活は地域クラブへの移行が進みます（
          <Link href="/ja/media/guide-transition">解説③</Link>
          で詳しく）。「3年間ずっと部活がある」前提が変わりつつあります
        </li>
      </ul>
      <p>
        <strong>地域クラブ</strong>
      </p>
      <ul>
        <li>
          <strong>教える人：</strong>専任の指導者がいるクラブもあれば、保護者やボランティアが中心のクラブもあります。見学で確認を
        </li>
        <li>
          <strong>費用：</strong>月謝・遠征費などがかかります。金額はクラブごとに大きく違います
        </li>
        <li>
          <strong>練習：</strong>週2〜4回が多く、部活より少ない分、1回の中身と自主練が問われます
        </li>
        <li>
          <strong>仲間：</strong>学校をまたいで集まります。学校の外に友達ができる。それは子どもにとって、けっこう大きなことです
        </li>
        <li>
          <strong>注意点：</strong>移籍のしやすさはクラブごとに違います。「やめたいと言い出しにくい」環境かどうか、入る前に親子で話しておく価値があります
        </li>
      </ul>
      <p>
        <strong>Bユース（Bリーグのユースチーム）</strong>
      </p>
      <ul>
        <li>全国でU15が51チーム、U18が40チーム（2025年9月時点）。選抜制で、誰でも入れる道ではありません</li>
        <li>
          <strong>教える人：</strong>資格を持つ専門コーチ。練習は週3回以上
        </li>
        <li>
          <strong>位置づけ：</strong>「選ばれた子の細い高速路」。U18でこの道にいるのは655人だけです
        </li>
        <li>
          <strong>注意点：</strong>落選しても、それは「向いていない」の宣告ではありません。日本の主幹ルートは学校→大学であり、大学で伸びる選手は毎年出ます。特別指定選手（在学中にBリーグの試合に出られる制度）も32人（2016-17）から52人（2019-20）へ増えていて、大学経由の道はむしろ太くなっています
        </li>
      </ul>

      <h2>親ができる、いちばん大事なこと</h2>
      <p>
        道を選ぶことより、「その道で、誰が、どう教えているか」を見ることです。練習を1回見れば、だいたい分かります。怒声で止める指導か、問いかけて考えさせる指導か。勝つための近道（小さい子を隠す、強い子だけ使う）を取るかどうか。そして、子ども本人が「明日も行きたい」と言っているか。
      </p>
      <p>
        もうひとつ。道は1本に絞らなくて構いません。部活に所属しながら週末だけクラブの練習に参加する子もいれば、中学は部活、高校から本格的にクラブという子もいます。日本の制度は「所属」の線引きが年々ゆるくなっています。13歳の時点で将来を確定させないこと。身長も、体つきも、気持ちも、これから大きく変わります。
      </p>
      <p>
        次回は「<Link href="/ja/media/guide-costs">費用</Link>」の話をします。バスケにかかるお金の全体像と、家庭で確認しておきたい項目をまとめます。
      </p>
    </GuideShell>
  );
}

export function MediaGuideCosts() {
  return (
    <GuideShell
      no="②"
      title="費用——バスケにかかるお金の全体像"
      audience="育成年代の保護者"
      current="guide-costs"
      endnote={
        <p>
          部活動地域移行の改革実施期間と2025年12月合同ガイドラインについては「
          <Link href="/ja/media/report-2027">日本ユースバスケットボール育成レポート 2027</Link>
          」第5章を参照。金額は出典のあるものだけを書き、各家庭の負担は所属先で大きく違うため、本稿は「相場の断定」ではなく「確認すべき項目の地図」として書いています。
        </p>
      }
    >
      <p>
        「バスケはお金がかからないスポーツ」と言われてきました。体育館とボールがあれば始められる。でも育成年代を通してみると、費用は道によって顔がまったく違います。
      </p>

      <h2>道ごとに違う、費用の構造</h2>
      <p>
        <strong>学校の部活動</strong>は、日本の育成の土台が広い理由そのものです。学校の施設を使い、教師が指導し、家庭の負担は用具と遠征の実費程度に収まってきました。「お金がないからバスケができない」という事態が起きにくい構造でした。
      </p>
      <p>
        <strong>地域クラブやアカデミー</strong>では、話が変わります。指導者の人件費と体育館の使用料を、参加する家庭が月謝のかたちで分け合うのが基本構造です。ここに遠征費、大会参加費、ユニフォーム代が積み上がります。金額そのものより、<strong>最初に全体像を示してもらえるかどうか</strong>を見てください。「月謝は安いけれど遠征のたびに追加で数万円」という形は、後から効いてきます。
      </p>
      <p>
        <strong>Bユース</strong>は選抜制で、クラブ側が育成コストを負担する設計が一般的ですが、遠征や合宿の自己負担の有無はクラブごとに異なります。合格したら、まず費用の全体像を確認してください。
      </p>

      <h2>2026年から、構造が変わります</h2>
      <p>
        部活動の地域移行（2026–2031年度の改革実施期間）で、無料だった学校の部活が、費用を家庭が分担する地域クラブへ、少しずつ置き換わります。2025年12月に示された合同ガイドラインでも、保護者の費用分担の仕組みが明記されました。
      </p>
      <p>
        先行地域ではすでに、「払える家庭と払えない家庭で、子どもの選択肢が分かれるのではないか」という心配が出ています。これは他人事ではありません。今小学生のお子さんが中学生になる頃には、多くの地域で「部活＝無料」の前提が崩れている可能性があります。
      </p>

      <h2>家庭で確認しておきたい5項目</h2>
      <p>入る前に、できれば書面で確認したい5つです。</p>
      <ol>
        <li>
          <strong>月額の固定費</strong>（月謝・会費）と、値上げのルールがあるか
        </li>
        <li>
          <strong>年間の変動費</strong>（遠征・合宿・大会参加費）の目安。前年度の実績を聞くのが確実です
        </li>
        <li>
          <strong>用具の指定</strong>（シューズ、ユニフォーム、チームウェアの購入が必須か）
        </li>
        <li>
          <strong>やめるときの条件</strong>（退会の申し出期限、月謝の扱い、移籍への対応）
        </li>
        <li>
          <strong>ケガをしたときの保険</strong>（スポーツ安全保険への加入有無と、誰が手続きするか）
        </li>
      </ol>
      <p>
        お金のことを聞くのは、失礼でも何でもありません。最初に全体像を示せる団体は、それだけで運営がまともな証拠です。逆に、総額を聞いても曖昧な答えしか返ってこない場合は、それ自体が判断材料です。
      </p>

      <h2>最後に——費用と「価値」の混同をしない</h2>
      <p>
        高い月謝が良い指導を保証するわけでも、無料の部活が劣るわけでもありません。日本のトップ選手の多くは、無料の部活から出ています。費用の話は「いくら払えば上手くなるか」ではなく、「この金額で、この家庭の3年間が無理なく回るか」という家計の話です。続かなければ、どんな環境も意味を持ちません。
      </p>
      <p>
        次回は<Link href="/ja/media/guide-transition">地域移行</Link>そのものについて、「2026年から何がどう変わるのか」を時系列で整理します。
      </p>
    </GuideShell>
  );
}

export function MediaGuideTransition() {
  return (
    <GuideShell
      no="③"
      title="地域移行——2026年から、部活はどう変わるのか"
      audience="小中学生の保護者"
      current="guide-transition"
      endnote={
        <p>
          「<Link href="/ja/media/report-2027">日本ユースバスケットボール育成レポート 2027</Link>
          」第5章（改革実施期間、2025年12月合同ガイドライン）。自治体ごとの最新情報は各教育委員会の発表を参照してください。
        </p>
      }
    >
      <p>
        「部活がなくなるらしい」。そんな話を聞いて、不安になっている保護者の方は少なくありません。分かっていることを、時系列で書きます。
      </p>

      <h2>決まっていること</h2>
      <ul>
        <li>
          国は<strong>2026年度から2031年度</strong>を、部活動を学校から地域へ移す「改革実施期間」と定めました
        </li>
        <li>
          移行は<strong>まず休日の活動から</strong>始まり、その後に平日へ広がります。一夜にして部活が消える、という話ではありません
        </li>
        <li>
          <strong>2025年12月の合同ガイドライン</strong>は、受け皿になる地域クラブの組織のあり方、指導者に求める資格、そして保護者が費用を分担する仕組みを示しました
        </li>
      </ul>

      <h2>なぜ移行するのか</h2>
      <p>
        理由は2つです。ひとつは、教師の働き方です。部活は、教師が授業のほかに無償で担ってきた長時間労働の上に成り立ってきました。その限界が来ています。もうひとつは少子化で、学校単独ではチームが組めない地域が増えていることです。「なくしたいから」ではなく、「このままでは続かないから」の改革です。
      </p>

      <h2>地域によって、進み方がまったく違います</h2>
      <p>
        移行の速度と形は、自治体ごとに決まります。先行地域（静岡県掛川市、兵庫県神戸市など）では具体的な運営が始まっています。まだ検討段階の地域も多い。「全国一斉に同じことが起きる」のではありません。<strong>お住まいの自治体の教育委員会が出している情報が、最終的な答えです。</strong>不安なときは、まず自治体の発表を確認してください。地域ごとの情報は、私たちも追って整理します。
      </p>

      <h2>変わること、変わらないこと</h2>
      <p>
        変わる可能性があるのは、<strong>場所</strong>（学校の体育館→地域の施設）、<strong>指導者</strong>（教師→地域の指導者）、<strong>費用</strong>（無料に近い形→家庭の分担あり）です。
      </p>
      <p>
        変わらないのは、子どもがバスケをする場所そのものはなくならない、ということです。移行の目的は「部活の受け皿を地域に作ること」であって、「活動をやめること」ではありません。ただし、移行期には「受け皿のクラブがまだない」「費用の分担方法が決まっていない」という空白が、地域によっては生じます。その空白に当たる学年が、自分の子どもかどうかは、自治体の計画を見れば分かります。
      </p>

      <h2>保護者が今できること</h2>
      <ol>
        <li>自治体の地域移行の計画（対象校・時期・受け皿）を確認する</li>
        <li>学校の部活が続く場合でも、休日の扱いがどうなるかを確認する</li>
        <li>
          地域クラブへの移行が決まったら、費用分担と指導者の体制を、早めに書面で確認する（
          <Link href="/ja/media/guide-costs">解説②</Link>の5項目がそのまま使えます）
        </li>
        <li>「移行するから今のうちに民間のクラブへ」という焦りで動かない。移行先の情報が出そろってからでも、判断は遅くありません</li>
      </ol>
      <p>
        この改革は、日本の育成の土台を作り替える、数十年に一度の変化です。良い変化になるかは、地域ごとの運営と、保護者が関心を持ち続けるかで決まります。決めるのは制度の文面ではなく、地域の現場です。
      </p>
    </GuideShell>
  );
}

export function MediaGuideGrowth() {
  return (
    <GuideShell
      no="④"
      title="ケガと成長——成長期の体との付き合い方"
      audience="育成年代の保護者"
      current="guide-growth"
      endnote={
        <p>
          IOC Consensus Statement on Youth Athletic Development, 2015（IOC青少年アスリート育成に関する合意声明）。RBA
          JOURNAL「育成を評価するための四つの視点」（2026-12-21公開）でも参照した一次文献に基づきます。本稿は一般的な情報提供であり、医学的な診断・治療の助言は行いません。個別の診断・治療については医師に相談してください。
        </p>
      }
    >
      <p>
        「もっと練習させた方がいいのでしょうか」。保護者からよく聞かれる質問です。答える前に、成長期の体について分かっていることを書きます。
      </p>

      <h2>成長は、まっすぐには進みません</h2>
      <p>
        国際オリンピック委員会（IOC）が2015年にまとめた青少年アスリート育成の合意声明は、発育・生物学的な成熟・競技経験・心理面の発達が互いに影響し合うこと、そして長期的な育ち方は一人ひとり違うことを指摘しています。同じ13歳でも、体が大人に近い子と、まだ子どもの体の子がいます。身長の伸びる時期も違えば、その間の動きのぎこちなさが出る時期も違います。
      </p>
      <p>
        だから、今の順位は「才能の順位」じゃなく、今の成熟の差を映している部分が大きい。早く体が育った子が有利なのは事実です。でもそれは、才能の順位ではありません。選抜の場面でも、成熟の差が結果に混ざることは、研究の世界では前提として扱われています。
      </p>

      <h2>「早く専門化すれば有利」とは限らない</h2>
      <p>
        ひとつの競技だけを、幼い頃から高頻度で続けることには、使いすぎによるケガと、燃え尽きのリスクが伴うことが、合意声明でも論じられています。逆に、複数の動きや競技を経験した子どもが、後から伸びる例は珍しくありません。
      </p>
      <p>
        日本の部活の頻度（中学で週5日、高校で週6日が一般的とされる）は、世界的に見ても高い水準です。この環境の強みは「量が確保されること」ですが、同じ動作の繰り返しによる負担と、回復の時間の不足は、指導する側が意識して設計しなければならない部分です。「休む日を作ること」は、サボりではなく練習計画の一部です。
      </p>

      <h2>家庭で見ておきたいサイン</h2>
      <p>専門的な診断は医師の仕事です。ここでは「受診を考える目安」だけを書きます。</p>
      <ul>
        <li>同じ場所の痛みが、数週間たっても引かない、繰り返す</li>
        <li>痛みをかばって、走り方やシュートの形が変わってきた</li>
        <li>朝の体調不良や食欲の落ち込みが続く</li>
        <li>「行きたくない」が、特定の練習日だけではなく続くようになった</li>
      </ul>
      <p>
        成長痛だと思っていたものが、別の問題だったということは現場でも起きます。迷ったら、整形外科（できればスポーツ診療に慣れた医師）に早めにかかるのが安全です。
      </p>

      <h2>親にできる、いちばん効くこと</h2>
      <p>
        特別なことではありません。睡眠と食事です。成長期の体は、練習そのものより、練習のあいだに回復し、伸びます。夜更かしの習慣は、それだけで練習の効果を削ります。
      </p>
      <p>
        もうひとつ。「今の結果で子どもの将来を決めつけないこと」。13歳の体格順位は、18歳の実力順位とかなり入れ替わります。日本の育成が大事にしてきたのも、実はそこです。選ぶ時期を遅らせる。多くの子に、長く続ける場所を用意する。その地味な設計が、172cmのガードを世界レベルまで押し上げました。
      </p>
      <p>
        次回は、<Link href="/ja/media/interviews">指導者へのインタビュー企画</Link>が始まります。現場の声を、そのまま届けます。
      </p>
    </GuideShell>
  );
}

/* ---------- coach interview series ---------- */

const interviewEpisodes = [
  {
    no: "第1回",
    slug: "01-junior-high-advisor",
    who: "公立中学校の部活動顧問（教師コーチ）",
    why: "日本の育成の本体（U18登録の99.5%が学校側）でありながら、メディアに声がいちばん届いていない立場。地域移行の当事者でもあります。",
  },
  {
    no: "第2回",
    slug: "02-b-youth-head-coach",
    who: "Bユース ヘッドコーチ",
    why: "655人しかいない「細い高速路」の内側にいる人。選抜する側の論理と責任は、この立場からしか聞けません。",
  },
  {
    no: "第3回",
    slug: "03-regional-club",
    who: "地域クラブ代表（地域移行の受け皿側）",
    why: "改革が成るかどうかは、この立場が続けられるかで決まります。お金と人の、いちばん生々しい話が出る回です。",
  },
  {
    no: "第4回",
    slug: "04-high-school-coach",
    who: "高校の指導者",
    why: "進路の最終判断の現場にいる人。特別指定・大学・その先への接続を、送り出す側の言葉で聞きます。",
  },
] as const;

const interviewCriteria = [
  "育成年代（U12–U18）の現場で、現在進行形で指導していること",
  "立場の異なる4類型（学校／Bユース／地域クラブ／高校）を1人ずつそろえ、制度の違いが声の違いとして読める構成にすること",
  "実績の大小では選ばない。「その立場でしか見えない制約と判断」を語れる人を選ぶ",
  "掲載前に原稿の該当部分を本人に確認してもらう（編集方針のルール4）。発言の趣旨を変える修正は受けないが、事実誤認は正す",
] as const;

export function MediaInterviews() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>INTERVIEW SERIES</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>指導者インタビュー</h1>
          <p className={styles.heroLead}>
            立場の違う指導者に、「正解」ではなく「判断と制約」を聞く連載です。登場するのは全員、RBAの外の指導者。第1弾は4回を隔週で公開します。締めの質問は全員共通——「育成で、いちばん変えたい大人の習慣は何ですか」。
          </p>
          <p className={styles.heroMeta}>
            選定の基準は、このページで先に公開しています。掲載のルールは「
            <Link href="/ja/media/about" style={{ color: "inherit" }}>
              このメディアについて・編集方針
            </Link>
            」のとおりです。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>SERIES 01</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>第1弾の顔ぶれ</h2>
          <p className={styles.sectionLead}>
            第1回は中学校の部活顧問から始めます。いちばん声が届いていない立場から聞くのが、この連載の順番です。
          </p>
          <ul className={styles.list}>
            {interviewEpisodes.map((e) => (
              <li key={e.no} className={styles.item}>
                <span className={styles.itemCat}>{e.no}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/ja/media/interviews/${e.slug}`}>{e.who}</Link>
                  </h3>
                  <p className={styles.itemSummary}>{e.why}</p>
                </div>
                <span className={styles.itemState}>取材準備中</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>HOW WE CHOOSE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>選ぶ基準</h2>
          <p className={styles.sectionLead}>
            「知り合いだけを取り上げている」と言われないために、誰を・なぜ聞くのかの基準を先に公開します（編集方針のルール5）。
          </p>
          <div className={styles.ruleList}>
            {interviewCriteria.map((c, i) => (
              <p key={c}>
                {i + 1}. {c}
              </p>
            ))}
          </div>
        </div>
      </section>

      <MediaNextNav current="interviews" />
    </div>
  );
}

/*
 * Data article series 「現在地」 #1. Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/DATA_POSITION_01.md
 */
export function MediaPositionArticle() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            データ記事 / POSITION 01
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            現在地①——日本の育成を、世界の物差しで測る
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>
            このメディアは、日本のバスケを持ち上げるためには作りませんでした。現在地を示すためです。持ち上げの言葉は、読んだ人を一瞬気持ちよくします。でも、自分の子が今どこに立っているのかは、そこからは分からない。進路も、練習の組み立ても、現在地が分からなければ決めようがありません。
          </p>
          <p>第1回は、土台の数字を並べます。日本の育成はどれだけ大きくて、どれだけ細いのか。世界の側から見ると、どこにいるのか。</p>

          <h2>土台は、58万人</h2>
          <p>
            JBAの登録選手は約58万人（2024年度、2025年3月1日時点・JBA公式資料）。その大半がU12・U15・U18の育成年代です。U18だけで135,458人（台湾SPARTANSバスケットボールアカデミーの集計。二次集計です）。
          </p>
          <p>
            58万人という数字は、アジアの中でも大きな方に入ります。学校の部活が基本無料で、在校生なら誰でも入れる。この入口の広さが、58万人の正体です。才能のある子だけを集めた数字ではない。この入口の広さが、日本の育成の土台です。
          </p>

          <h2>ただし、上の方は細い</h2>
          <p>
            U18登録選手135,458人のうち、学校のチームに所属しているのは99.5%。Bリーグのユースやクラブ側にいる選手は655人です（いずれもSPARTANSの集計。二次集計です）。
          </p>
          <p>
            Bリーグのユースチームは、U15が51チーム、U18が40チーム（B.LEAGUE発表、2025年9月）。専門のコーチがつき、週3回以上練習する環境は、全国にこれだけしかありません。13万人と655人。日本の育成は「広い土台と、細い高速路」の二重構造だと言ってきましたが、並べて測ると、細さの方は想像以上です。
          </p>
          <div className={styles.statGrid} role="group" aria-label="この記事の主要な数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>約58万人</p>
              <p className={styles.statLabel}>JBA登録選手（2024年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>135,458人</p>
              <p className={styles.statLabel}>U18登録選手</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>99.5%</p>
              <p className={styles.statLabel}>U18の学校チーム所属</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>655人</p>
              <p className={styles.statLabel}>Bユース・クラブ側</p>
            </div>
          </div>
          <p className={styles.statNote}>出典は記事末尾の出典欄に明記しています。</p>
          <figure className={styles.bodyFigure}>
            <Image
              src="/media/shizugawa-2026/court.webp"
              alt="学校の体育館で行われる育成年代の試合（2026年11月、宮城・志津川）"
              width={720}
              height={502}
              sizes="(max-width: 720px) 100vw, 720px"
            />
            <figcaption className={styles.photoCaption}>
              学校の体育館が、育成の主戦場です。志津川育成CAMPの試合から（2026年11月、宮城）。撮影：RBA
            </figcaption>
          </figure>
          <p>
            学校とクラブをつなぐ仕組みもあります。特別指定選手——在学中にBリーグの試合に出られる制度——の利用者は、2016-17シーズンの32人から2019-20シーズンの52人へ増えました（FIBA公表資料）。接続は太くなっている。ただ、52人です。58万人の先に52人。この勾配が、日本の現在地です。
          </p>

          <h2>世界の物差しで見ると</h2>
          <p>
            2023年のワールドカップで、日本代表は平均身長192cm、出場国の中でいちばん低いチームでした。それでいて、アジア勢では最良の成績を残しています（The Jordan Lettersの集計による単一出典の数字です）。
          </p>
          <p>
            個人の到達点も、学校の路から出ています。八村塁は仙台の明成高校でウインターカップ3連覇を果たし、ゴンザガ大学を経て、2019年のNBAドラフトで9位指名を受けました。河村勇輝は172cmです。その身長で世界のトップリーグに届いた事実は、「日本は体格で劣るから無理」という言い方を、少なくともガードについては否定しています。
          </p>
          <p>
            身長は事実です。でも判決ではない。192cmという平均は、日本が「大きな選手を集める競争」では勝てないことを示すと同時に、「小さい選手をどう育てるか」の設計で世界と戦ってきた証拠でもあります。どちらか片方だけを言うのは、正直ではありません。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>身長は事実です。でも判決ではない。</p>

          <h2>測れていない数字がある</h2>
          <p>
            正直に書きます。練習の日数、1回あたりの時間、家庭が負担している費用の実額。こうした「現場の数字」は、日本の公的な統計には、まとまった形では存在しません。JBAの登録統計は公表されていますが、年代と所属形態を掛け合わせた内訳は、公の資料の形では手に入らない（<Link href="/ja/media/report-2027">旗艦レポート2027</Link>で書いたとおりです）。
          </p>
          <p>
            つまり日本の育成は、土台の大きさは測れているのに、日常の姿は測れていない。その空白を埋めるために、このメディアは現場に直接聞くことにしました。RBAのInstagramのフォロワーに、練習日数、費用の実感、地域移行への受け止めを、順番に聞きます。
          </p>
          <p>
            断っておきます。回答者はRBAのフォロワーです。全国の保護者や指導者を無作為に抽出した標本ではありません。結果は「現場の声の集計」として、回答数と設問をそのまま付けて出します。標本の正直さまで含めて、データの扱い方です。
          </p>
          <p>
            次回は、海外の読者からいちばん多く届く質問を取り上げます。「<Link href="/ja/media/nba-question">日本から、NBA選手は生まれるのか</Link>」。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              JBA登録選手数（2024年度）：日本バスケットボール協会 公式資料（2025年3月1日時点）
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>U18登録内訳（135,458人／学校99.5%／クラブ側655人）：台湾SPARTANSバスケットボールアカデミーの集計。RBA『日本青少年篮球发展白皮书 2027』注1経由の二次集計</li>
            <li>B.LEAGUEユースチーム数（U15 51／U18 40）：B.LEAGUE発表（2025年9月）</li>
            <li>特別指定選手数の推移（32人→52人）：FIBA公表資料</li>
            <li>2023年ワールドカップ日本代表の平均身長（192cm・出場国中最少）およびアジア勢最良の成績：マレーシア The Jordan Letters の集計（単一出典）。RBA『日本青少年篮球发展白皮书 2027』注2経由</li>
            <li>八村塁の経歴（明成高校・ウインターカップ3連覇・ゴンザガ大学・2019年ドラフト9位）：RBA『日本青少年篮球发展白皮书 2027』第1章で確認</li>
            <li>河村勇輝の身長（172cm）：同白皮書 第3章</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="position-01" />
    </article>
  );
}

/*
 * NBA pillar, domestic version #1. Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/NBA_QUESTION_01.md
 */
export function MediaNbaArticle() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            特集 / THE NBA QUESTION
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            日本からNBA選手は生まれるのか——土壌と現在地のあいだ
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>
            海外の指導者や保護者と話すと、最後に必ずこの質問が来ます。「日本から、NBA選手は生まれるのか」。
          </p>
          <p>
            アジアの側から見れば、自然な疑問です。登録選手58万人（2024年度・JBA公式資料）。学校の体育館で、教師に教わって育つ国。その国から、世界のトップリーグの選手が出るのか。答えは、出ています。ただし、まだ一人ずつ名前を挙げて数える段階です。その落差こそが、この国の育成の現在地です。
          </p>

          <h2>土壌の話——生まれてもおかしくない側の数字</h2>
          <p>
            まず土壌から。日本の育成の底辺は、約58万人です。入口は学校の部活で、基本は無料、在校生なら誰でも入れます。お金のある家庭の子だけが集まる構造ではありません。
          </p>
          <p>
            量もあります。中学で週5日、高校で週6日の練習が最も一般的とされます（スポーツ庁のガイドラインを引用した公開解説による）。平日2〜3時間。世界の育成年代と比べても、体育館にいる時間は長い方です。
          </p>
          <p>
            質の側にも、ひとつ特徴があります。2015年、日本はU12とU15でゾーンディフェンスを禁じ、マンツーマンを義務化しました（当時、小学生の試合の約9割がゾーンだったと報じられています）。大人が勝つための近道を、ルールで先に塞いだ。一対一で守れない選手は、上の年代で必ず困ります。その「困る時期」を先送りしない設計が、10年以上続いています。
          </p>
          <p>土壌の数字だけ並べれば、「もっと出てきてよい」というのが、私たちの正直な読みです。</p>

          <h2>到達点の話——出たのは、学校の路から</h2>
          <p>
            では到達点です。八村塁。仙台の明成高校でウインターカップ3連覇、ゴンザガ大学を経て、2019年のNBAドラフト9位。商業アカデミーの卒業生ではありません。学校の体育館と教師コーチに育てられた選手です。
          </p>
          <p>
            河村勇輝は172cmです。2023年のワールドカップでは、平均身長192cm、出場国でいちばん低い日本代表の中心にいました（平均身長は The Jordan Letters の集計による単一出典）。小さいガードが世界と戦える形を、日本の部活の日常の中から作った。それも到達点のひとつです。
          </p>
          <p>
            ただし、ここで話を止めると持ち上げになります。到達例は、まだ八村と河村の名前を挙げて語る段階にある。58万人の土壌からすれば、点は点でしかありません。
          </p>

          <h2>落差はどこにあるか</h2>
          <p>
            路の細さです。U18の登録選手135,458人のうち、Bユースやクラブ側にいるのは655人（台湾SPARTANSの集計。二次集計です）。BリーグのユースはU15が51チーム、U18が40チーム（B.LEAGUE発表、2025年9月）。専門コーチのいる環境は、最初から狭い。
          </p>
          <p>
            日本の主幹ルートは「学校→大学→プロ」です。大学で4年かけて育てる設計だから、18歳の時点の完成度では測れません。特別指定選手（在学中にBリーグの試合に出られる制度）は32人（2016-17）から52人（2019-20）へ増えました（FIBA公表資料）。接続は太くなっている。それでも52人です。世界のスカウトの目に届く場所に立つ選手の絶対数が、まだ少ない。
          </p>
          <p>
            身長の問題も、なかったことにはしません。平均192cmは事実です。大きな選手の層は薄い。日本が戦えるのは、ガードの育成と、チームとしての設計の部分です。得意な場所がはっきりしているのは弱さではありません。ただ、到達点の「数」を増やすには、細い路のどこを太くするのかは、感情ではなく数字で決める話です。
          </p>

          <h2>結論の代わりに</h2>
          <p>
            「生まれるのか」という問いへの答えは、出た、です。問うべきは次で、「なぜ、もっと出ないのか」。土壌の数字は足りています。足りていないのは、655人の細さの先にある接続と、指導の質のばらつきです。教える人の質が通う学校次第で決まる構造では、確率はいつまでも上がりません。
          </p>
          <p>
            指導者は指導力ないなら意味がない。土壌が良い国の育成は、最後はそこに行き着きます。この問いは、海外向けの連載でも同じ数字で追います。日本語版はここが第1回です。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              JBA登録選手数 約580,000人（2024年度）：日本バスケットボール協会 公式資料（2025年3月1日時点）
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>八村塁の経歴（明成高校・ウインターカップ3連覇・ゴンザガ大学・2019年ドラフト9位）、河村勇輝の身長（172cm）：RBA『日本青少年篮球发展白皮书 2027』第1章・第3章</li>
            <li>2023年ワールドカップ日本代表の平均身長（192cm・出場国中最少）：マレーシア The Jordan Letters の集計（単一出典）。同白皮書 注2経由</li>
            <li>U18登録内訳（135,458人／クラブ側655人）：台湾SPARTANSバスケットボールアカデミーの集計。同白皮書 注1経由の二次集計</li>
            <li>B.LEAGUEユースチーム数（U15 51／U18 40）：B.LEAGUE発表（2025年9月）</li>
            <li>特別指定選手数の推移（32人→52人）：FIBA公表資料</li>
            <li>部活動の頻度（中学週5日・高校週6日）：スポーツ庁のガイドラインを引用した公開解説。同白皮書 第4章</li>
            <li>2015年マンツーマン義務化と当時のゾーン比率（約9割）：同白皮書 第2章（JBA資料およびSoraNews24当時報道に基づく）</li>
            <li>NBA到達例の扱い：本稿では、パック内で出典を確認できた到達例として八村塁と河村勇輝を名指しで扱った。歴史上の総数は、確認できる一次資料が手元にないため、本稿では断定していない</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="nba-question" />
    </article>
  );
}

/*
 * World desk profile #1 — Taiwan, Japanese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN.md
 * Simplified Chinese edition: /zh-cn/media/world-taiwan (ikusei-media-cn.tsx).
 * Traditional Chinese edition: /zh-tw/media/world-taiwan (ikusei-media-tw.tsx).
 */
export function MediaWorldTaiwan() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界の育成事情 / WORLD 01 — TAIWAN
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            世界の育成事情① 台湾——学校リーグがアリーナを埋める国
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
            <br />
            連載「世界の育成事情」：同じ項目で、国ごとの育成の姿を記録します。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>台湾の高校バスケの決勝は、アリーナで開かれます。</p>
          <p>
            HBL（高級中等學校籃球聯賽＝高校バスケットボールリーグ）の決勝は、台北アリーナ（台北小巨蛋）が会場です。2024-25シーズンからは、決勝が有料チケット制になりました（教育部発表）。2019年の決勝ではアリーナが満員になり、当時の総統が女子決勝を観戦しています（Taipei Timesの報道による単一出典の数字です）。
          </p>
          <p>
            学校の部活の決勝が、1万人規模の会場を埋める。日本と似た学校中心の国で、学校スポーツの届き方がここまで違う。台湾は、日本の物差しとして最初に測るべき国です。
          </p>

          <h2>土台の数字は、連盟ではなく学校リーグが持っている</h2>
          <p>
            最初に正直に書きます。台湾のバスケットボール協会（CTBA）が公表する「登録選手総数」は、確認できませんでした。協会の規程上の任務には選手の登録制度が含まれますが、総数の一次公表は見つからなかった。
          </p>
          <p>代わりに裾野を示すのは、学校リーグの参加数です。</p>
          <p>
            小学生の全国リーグ（EBL）では、2023年度に県市予選から441チームが参加し、全国決勝には105チーム・選手1,764人が進みました（教育部體育署ニュースリリース）。中学生のJHBLは、2023年度に甲級・乙級あわせて470校が参加しています（教育部體育署主催の会議資料による）。高校のHBL乙級（2部相当）は、2024年度に全国349チームが参加しました（高中體總の記者会見を報じた報道による単一出典です）。
          </p>
          <p>
            土台の測り方が、日本と違います。日本はJBAの登録統計が「58万人」という1つの数字を持っている。台湾は、学年ごとの学校リーグの参加数が、それぞれ別々に積み上がっている。どちらが正しい測り方かではなく、「誰が数えているか」が構造を映します。台湾で育成を数えているのは、連盟ではなく教育行政です。
          </p>

          <h2>路は1本、学校の中をまっすぐ上がる</h2>
          <p>
            台湾の育成の路は、学校リーグのピラミッドです。小学校のEBL、中学校のJHBL、高校のHBL、大学のUBA。下から上まで、学年＝カテゴリーでつながっています（台湾の学校制度は6-3-3-4制。教育部統計）。
          </p>
          <p>
            運営の担い手が、日本と違います。HBLとJHBLは教育部が主催し、高級中等學校體育總會（高中體總）が運営します（各リーグの競賽規程）。UBAは大專院校體育總會、EBLは少年籃球發展協會。つまり学校リーグは、バスケ協会ではなく、教育行政と学校体育の団体が回している。CTBAの仕事は、代表チームと、選手登録・指導者資格の制度側です。
          </p>
          <p>
            ピラミッドの頂点は狭く設計されています。HBL甲級（1部）は男子16チーム、女子12チームが上限で、超えれば予選を行います（HBL競賽規程）。JHBL甲級も同じ上限です。頂点の狭さ自体は日本と似ていますが、台湾ではその狭さが規程の数字で見えます。
          </p>
          <p>
            選手の集中を防ぐ仕組みもあります。JHBL・HBLでは選手は在籍校の学籍が必須で、転校生は転校先で1年以上の学籍が必要とされてきました（監察院の調査報告）。強豪校への選手の吸い上げを、学籍のルールで抑える設計です。
          </p>

          <h2>学校の中に「スポーツクラス」がある</h2>
          <p>台湾の育成でいちばん日本と違うのは、體育班（スポーツクラス）です。</p>
          <p>
            小・中・高校は、法規に基づいて、学校の中にスポーツ専門のクラスを置けます（教育部「高級中等以下學校體育班設立辦法」）。設置は小学5年生から。1クラス15人以上、各校に専任の運動コーチを最低1人置くこと。訓練は1日3時間が原則として上限で、学校代表としての大会出場は年間30日まで。2021年度時点で、體育班は全国705校・1,986クラス・38,097人です（教育年報。全競技の合計で、バスケだけの内訳は公表されていません）。
          </p>
          <p>
            日本の部活は「放課後に、教師が顧問として見る」形が基本です。台湾の體育班は、学校の中にいながら、専任コーチと訓練時間の上限を法規で決めている。学校型でありながら、指導の専門性と過剰な訓練への歯止めを、制度の側が先に引いている。
          </p>
          <p>
            リーグの成績は、進学にも直結します。HBL・JHBLの最上位グループで8位以内に入ると、大学進学のスポーツ優遇制度（升學甄試）の申請資格が得られます（監察院の調査報告が関係法規を引用）。学校スポーツで結果を出すことが、そのまま進路の材料になる。この接続の明快さが、HBLの熱を支える土台の1つです。
          </p>
          <p>
            指導者の資格も、学校リーグに及んでいます。2024年度から、JHBL・HBLのコーチとアシスタントには、CTBAのC級コーチライセンス（有効期限内）の保持が参加登録の要件になりました（教育部の公文を転載した学校公文書）。学校の先生が「顧問だから見る」のではなく、資格を持つ者が見る。日本で地域移行と並んで議論されている論点が、台湾では学校リーグの内側で先に制度化されています。
          </p>

          <h2>クラブは、ピラミッドの外にある</h2>
          <p>
            民間のクラブやアカデミーは存在します。たとえばEMPOWER（引爆）は、8〜15歳を対象に週単位でチーム練習と試合を回すクラブ体系を、台湾の7県市で展開しています（事業者自身の公表）。プロクラブ傘下の育成例もあります。台中の夢想家青年隊は、プロチームと市政府の協力で2020年に創設され、基金会が運営しています（台中市政府発表）。
          </p>
          <p>
            ただし、学校リーグへの参加資格は学校チームに限られます。民間のクラブは、公式の育成ピラミッドの外側の補完層です。日本の地域クラブが部活の受け皿として制度の中に入ろうとしているのとは、位置づけが逆です。
          </p>
          <p>
            プロリーグ側にも、リーグ一律のユースアカデミー制度は、一次資料では確認できませんでした。台湾のプロは複数リーグが併存し、育成は球団や基金会ごとの取り組みに分かれています。
          </p>

          <h2>家庭の負担は、公表統計がない</h2>
          <p>
            学校チームについて「家庭がいくら負担するか」の公式統計は、確認できませんでした。規程で分かるのは、HBL・JHBL甲級の予選段階は参加校の自己負担で、補助はない、という点までです（HBL競賽規程）。本戦の運営費は、教育行政から運営団体への一部補助とスポンサーでまかなわれます（監察院の調査報告）。
          </p>
          <p>
            民間の価格は、事業者の公表値で実例が見えます。EMPOWERのクラブ（8〜15歳）は月額NT$3,400〜5,000を公表しています（事業者公式サイト。1事業者の価格であり、台湾の平均ではありません）。学校の路が公的に支えられ、その外側に民間の有料市場がある。負担の二層構造は日本と似ていますが、学校側の負担額そのものは、台湾でも公の数字になっていません。
          </p>

          <h2>出口——大学リーグから、日本のBリーグへ</h2>
          <p>
            台湾の育成からNBAに届いた選手は、確認できませんでした。林書豪（ジェレミー・リン）は台湾系アメリカ人ですが、育ったのは米国の学校と大学です。台湾の学校システムの産物としては数えません。
          </p>
          <p>
            実際の出口は、アジアのトップリーグです。ガードの劉錚は台湾のSBLから中国のCBAに進み、上海でプレーしています（FIBA選手プロフィール）。陳盈駿もCBAで複数シーズンを主力として過ごしました（国際成績データベースによる二次資料。本人は米国の大学を経由しています）。
          </p>
          <p>
            そして2024年、政治大学をUBA4連覇に導いた游艾喆が、滋賀レイクスと契約してBリーグに入りました（FIBA公式ロスター／中央通訊社）。台湾の大学リーグの頂点から、日本のプロへ。学校→大学→プロという台湾の路が、日本の路と直接つながった実例です。
          </p>

          <h2>日本との違い／持ち帰れるもの</h2>
          <p>
            台湾は、日本にいちばん構造が近い国です。学校が育成の中心で、民間の市場がその外側にある。その台湾と日本で違うのは、主に2点です。
          </p>
          <p>
            1つは、<strong>学校の中での専門化の進め方</strong>。台湾は體育班という形で、専任コーチの配置と訓練時間の上限を法規に書き、リーグのコーチには連盟ライセンスを求めた。日本の部活改革が「誰が教えるのか」「どれだけやるのか」を現場の判断に残してきた部分を、台湾は制度で先に決めています。
          </p>
          <p>
            もう1つは、<strong>学校スポーツの見せ方と進路への接続</strong>。HBL決勝のアリーナ開催と有料化、リーグ成績と進学優遇の直結。学校スポーツを「教育の一環」として守るだけでなく、社会に見える形にし、進路の通貨として通用させる設計が、熱の正体です。
          </p>
          <p>
            持ち帰れるのは、この2つの設計です。地域移行で受け皿を学校の外に作る日本にとって、台湾は「学校の中に残す場合の完成形」の物差しになります。外に出すか、中で専門化するか。台湾編は、その比較の片側を固定する記事です。
          </p>

          <table>
            <thead>
              <tr>
                <th>項目</th>
                <th>台湾</th>
                <th>日本</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>育成の主役</td>
                <td>学校リーグ（EBL→JHBL→HBL→UBA）</td>
                <td>学校の部活動</td>
              </tr>
              <tr>
                <td>運営の担い手</td>
                <td>教育行政＋学校体育団体（連盟は代表・資格制度）</td>
                <td>学校＋学校体育団体、登録はJBA</td>
              </tr>
              <tr>
                <td>土台の数字</td>
                <td>連盟の登録総数は未公表。JHBL 470校（2023年度）等、リーグ参加数で測る</td>
                <td>JBA登録 約58万人（2024年度）</td>
              </tr>
              <tr>
                <td>学校内の専門化</td>
                <td>體育班：専任コーチ配置・訓練1日3時間上限を法規で規定</td>
                <td>顧問は教員が中心。専門コーチの配置は学校による</td>
              </tr>
              <tr>
                <td>指導者資格</td>
                <td>学校リーグのコーチにCTBA C級以上が要件（2024年度〜）</td>
                <td>部活顧問に資格要件はない</td>
              </tr>
              <tr>
                <td>上の年代の頂点</td>
                <td>HBL甲級 男子16／女子12チーム</td>
                <td>インターハイ／ウインターカップは全国大会方式</td>
              </tr>
              <tr>
                <td>出口の実例</td>
                <td>UBA→Bリーグ（游艾喆）、SBL→CBA（劉錚）</td>
                <td>学校→大学→Bリーグが主幹ルート</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              HBL決勝の会場（台北アリーナ）・テレビ／配信中継・有料チケット化（2024-25）：教育部ニュースリリース
              https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=37C3B3C3FCA53AA2 ／有料化の詳細は民視新聞網の報道
            </li>
            <li>
              2019年決勝の満員・総統観戦：Taipei Times（2019年3月18日）。観客数「約15,000人」は単一出典
              https://www.taipeitimes.com/News/sport/archives/2019/03/18/2003711708
            </li>
            <li>
              EBL参加規模（予選441チーム、決勝105チーム・1,764人、2023年度）：教育部體育署ニュースリリース（2024年5月1日）
              https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&sms=169B8E91BB75571F&s=25D6C906706D8C72
            </li>
            <li>
              JHBL参加校数470校（2023年度）：教育部體育署主催「中等學校籃球聯賽轉學生學籍規定座談會」会議紀錄（2024年1月29日）
              https://www.ldsh.ilc.edu.tw/var/file/15/1015/attach/54/pta_117469_1667458_17378.pdf
            </li>
            <li>
              HBL乙級349チーム（2024年度）：高中體總の記者会見を報じたNOWnews（単一出典）
              https://www.nownews.com/news/6680675
            </li>
            <li>
              HBLの主催・学校単位・甲級の上限（男子16／女子12）：中華民國高級中等學校體育總會『112學年度高級中等學校籃球聯賽競賽規程』
              https://www.ctssf.org.tw/files/message/1526/112%E5%AD%B8%E5%B9%B4%E5%BA%A6%E9%AB%98%E7%B4%B2%E7%9A%84%E4%B8%AD%E7%AD%89%E5%AD%B8%E6%A0%A1%E7%B1%83%E7%90%83%E8%81%AF%E8%B3%BD%E7%AB%B6%E8%B3%BD%E8%A6%8F%E7%A8%8B-%E5%A2%9E%E8%A8%82%E9%98%B2%E8%B3%B2%E6%A2%9D%E6%AC%BE%E6%A0%B8%E5%AE%9A%E7%89%88.pdf
            </li>
            <li>
              JHBLの主催・運営委託、転校生の学籍要件、リーグ成績と進学優遇（升學甄試）の接続：監察院「調査報告」
              https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/71204
            </li>
            <li>
              UBAの主催・構成：中華民國大專院校體育總會『111學年度籃球運動聯賽競賽規程』
              https://www.ctusf.org.tw/upload/news/20220913094924_1.pdf
            </li>
            <li>
              體育班の設置要件（小学5年〜、専任コーチ、訓練1日3時間上限、出場年30日まで）：教育部『高級中等以下學校體育班設立辦法』
              https://edu.law.moe.gov.tw/LawContentHistory.aspx?hid=134105&id=GL001107
            </li>
            <li>
              體育班の規模（705校・1,986クラス・38,097人、2021年度・全競技）：中華民國教育年報111（教育部體育署『110學年度學校體育統計年報』引用）
              https://teric.naer.edu.tw/wSite/PDFReader?xmlId&fileName=1720599004152&format=pdf
            </li>
            <li>
              学校リーグのコーチへのCTBA C級ライセンス要件（2024年度〜）：教育部の公文を転載した学校公文書（鼓山高中）
              https://www.kusjh.kh.edu.tw/news_s/14688
            </li>
            <li>
              EMPOWERのクラブ体系と公表価格（月額NT$3,400〜5,000）：EMPOWER公式サイト
              https://www.empower.com.tw/club-team/spark/
            </li>
            <li>
              夢想家青年隊（2020年創設、市政府＋プロチーム＋基金会）：台中市政府ニュース
              https://www.taichung.gov.tw/8868/8872/9962/1541262/
            </li>
            <li>
              CTBAの任務（登録・資格・代表）：中華民國籃球協會章程
              https://ctba.meetagile.com/files/message/1518/%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%B1%83%E7%90%83%E5%8D%94%E6%9C%83%E7%AB%A0%E7%A8%8B1061220%E4%BF%AE%E8%A8%82%20(1).pdf
            </li>
            <li>
              劉錚の経歴・所属：FIBA選手プロフィール
              https://www.fiba.basketball/en/player/210539/Cheng-Liu
            </li>
            <li>
              游艾喆の滋賀レイクス契約（2024年）：FIBA公式ロスター／中央通訊社（Taiwan News転載）
              https://www.taiwannews247.com/first-time-a-taiwanese-graduate-joins-japans-pro-hoops-basketball-league-this-is-an-original-article-from-cna-focus-taiwan/
            </li>
            <li>日本側の数字：JBA登録 約58万人（2024年度・JBA公式資料）——現在地①（<Link href="/ja/media/position-01">DATA_POSITION_01</Link>）の出典表に同じ</li>
          </ol>
          <h2 className={styles.serif}>確認できなかったこと（本文に入れていない）</h2>
          <ul>
            <li>CTBAの登録選手・登録チームの総数（一次公表なし）</li>
            <li>学校チームにおける家庭の負担額の公式統計（なし。規程上の「予選は参加校の自己負担」まで）</li>
            <li>體育班のうちバスケットボール専攻の校数・人数（公表は全競技合計のみ）</li>
            <li>HBL決勝の公式入場者数（主催発表なし。報道の数字は単一出典として本文に明記）</li>
          </ul>
        </div>
      </div>
      <MediaNextNav current="world-taiwan" />
    </article>
  );
}

/*
 * World desk profile #2 — Germany, Japanese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_02_GERMANY.md
 * Simplified Chinese edition: /zh-cn/media/world-germany (ikusei-media-cn.tsx).
 */
export function MediaWorldGermany() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界の育成事情 / WORLD 02 — GERMANY
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            世界の育成事情② ドイツ——学校ではなく、クラブが育てる国
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
            <br />
            連載「世界の育成事情」：同じ項目で、国ごとの育成の姿を記録します。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>ドイツの子は、放課後に学校の体育館へは行かない。近所のスポーツクラブに行く。</p>
          <p>
            バスケを始める。続けていく。上を目指す。その全部が、地域のクラブ（フェアアイン）の中で起きます。学校のチームという受け皿は、育成の主役ではありません。日本の部活とは、構造が正反対です。
          </p>

          <h2>土台は、28万8千人。その6割が18歳以下</h2>
          <p>
            ドイツバスケットボール連盟（DBB）の会員は288,444人（2025年1月1日時点、ドイツオリンピックスポーツ連盟＝DOSBの会員調査『Bestandserhebung 2025』）。クラブ・部門の数は2,123です。
          </p>
          <p>
            年齢別の内訳を同じ調査から積み上げると、18歳以下は169,590人。全会員の約59%を、育成年代が占めます（DOSBの年齢区分表からの合算。連盟が小計として公表している数字ではありません）。
          </p>
          <p>
            28万8千人という規模は、ドイツの全スポーツ連盟の中で16番目です（同調査の連盟別ランキング）。サッカーの800万人には遠く及ばない。ドイツでもバスケは最大の競技ではない。それでも2023年、この国の代表はワールドカップで優勝しました。土台の大きさと到達点は、単純には比例しない。その実例がドイツです。
          </p>

          <h2>育てるのは、ボランティアのクラブ</h2>
          <p>
            ドイツのスポーツクラブは、ボランティアで回っています。DOSBによれば、クラブスポーツ全体で約200万人が役職を持つボランティアとして関わり、コーチの80%はボランティアです（全競技の数字。バスケだけの内訳は公表されていません）。
          </p>
          <p>
            指導の資格は連盟が握っています。DBBの指導者ライセンスはC・B・Aの3段階で、Cは州連盟、BとAはDBB自身が交付します（DBB『指導者・研修規程』）。ライセンスには有効期間があり、更新には研修の受講が要ります。ボランティアの熱意に任せきりにせず、資格の階段で質を担保する。この組み合わせが、クラブ型の土台です。
          </p>
          <p>
            学校のバスケが無いわけではありません。「ユーゲント・トレイニアート（Jugend trainiert für Olympia）」という学校対抗の全国大会があり、バスケも実施競技です（主催はドイツ学校スポーツ財団ほか）。ただしこれは大会です。年間を通して子どもを預かり、練習を積ませる仕組みは、学校には置かれていない。日本の部活にあたる「学校が育てる日常」は、ドイツにはありません。
          </p>

          <h2>年代の区切りは、日本と驚くほど似ている</h2>
          <p>低年齢の扱いを見ると、別の顔が見えます。</p>
          <p>
            DBBのミニバスケットボール規則（2024年版）では、U8からU12が「ミニ」の範囲です。リングの高さはU10・U12で2.60m（大人用は3.05m）、ボールはU10・U12で5号。試合形式はU10・U12で4対4。そして全員に最低限の出場時間が義務づけられ、守備はマンツーマンが原則です。
          </p>
          <p>
            低年齢では全員を出し、守備のごまかしを規則で外す。日本が2015年にマンツーマンを義務化したときの発想と、驚くほど近い。ただし担い手が違います。日本では学校の教師が、ドイツではクラブの資格持ちコーチが、その規則を現場で運用する。
          </p>
          <p>
            年代が上がると、路はリーグの形になります。U16のJBBLは56チーム、U19のNBBLは40チーム（いずれも2025-26シーズン、リーグ公式発表）。女子のU18リーグ、WNBLは24チームです（DBB）。3つのリーグはDBBと男子プロリーグの共同事業として運営され、ドイツ選手権の決勝大会（TOP4）を一緒に開きます。
          </p>

          <h2>プロのクラブには、育成が義務づけられている</h2>
          <p>
            男子トップリーグ（easyCredit BBL）のライセンス規程（2026-27シーズン版）は、「適切な育成の実施」をライセンスの要件に挙げています。BBL自身は2019年の公表で、加盟クラブにはNBBL（U19）とJBBL（U16）のチーム保有、専任の育成コーチの配置、小学校での活動などが求められると説明しました（2019年時点のリーグ公表。現在の規程は要件の原則を確認済みで、細部の最新版は未確認です）。
          </p>
          <p>
            実例として大きいのが、ベルリンのALBAです。クラブ自身の公表では、育成プログラム「ALBA JUGEND」に参加する子どもは10,000人、提携校は160校、クラブのリーグ参加チームは89チーム（クラブ自己申告の数字です）。ALBAは学校にコーチを派遣してバスケを広げる活動もしています。ただしその受け皿は、あくまでクラブのチームです。学校は入口で、育てる場所はクラブ。この役割分担が徹底しています。
          </p>

          <h2>家庭の負担は、公表値がない</h2>
          <p>正直に書きます。ドイツの育成で「家庭がいくら払うか」の全国的な公表値は、DBBにもDOSBにも存在しません。</p>
          <p>
            確認できるのは個別のクラブの料金表だけです。一例として、ベルリンのあるクラブ（BERLIN BASKETS e.V.）は、20歳以下の月会費を17ユーロと公表しています（2025年の料金規程）。これは1クラブの料金であって、ドイツの平均ではありません。クラブ型の国では、負担の実像はクラブごとに違いすぎて、国の数字にならない。日本のフォロワー調査で埋めようとしている「現場の数字」の空白は、形を変えてドイツにもあります。
          </p>

          <h2>出口——2部のクラブから、世界の頂点まで</h2>
          <p>
            到達点は、数字が証明しています。2023年のワールドカップで、ドイツは決勝でセルビアを83対77で破り、初優勝しました。決勝で28得点を挙げたデニス・シュルーダーが大会MVPです（FIBA）。
          </p>
          <p>
            その前の世代の象徴、ダーク・ノヴィツキーは、ドイツ2部のクラブからNBAに進みました。ドラフト9位指名は1998年、NBAのMVPは2007年、優勝は2011年（FIBAの回顧記事）。トップリーグのクラブではなく、地方のクラブの体育館から、世界最高の選手が出た。クラブ型の路は、細い場所からでも頂点までつながっています。
          </p>

          <h2>日本との違い／持ち帰れるもの</h2>
          <p>
            違いは1点に集約されます。<strong>日本は学校が育て、ドイツはクラブが育てる。</strong>
          </p>
          <p>
            日本では、入口の広さ（部活は基本無料で、誰でも入れる）は学校が担保し、指導の質は教師個人に委ねられてきました。ドイツでは、入口はクラブの数（2,123）が担保し、指導の質は資格制度が担保する。どちらも「広さ」と「質」を別々の仕組みで支えていますが、割り振りが逆です。
          </p>
          <p>
            地域移行で日本が直面している問いは、ドイツでは最初から問いの形が違いました。「学校の先生が担ってきたものを、誰が担うのか」ではなく、「クラブが担う前提で、質をどう揃えるか」。ドイツの答えは、資格の階段と、プロクラブへの育成義務でした。
          </p>
          <p>
            持ち帰れるのは、この2つの道具です。地域クラブに受け皿を移すなら、指導者の資格をどう設計し、上のカテゴリーのクラブに何を義務づけるか。ドイツの数字は、その設計が28万人規模で実際に回っていることを示しています。
          </p>

          <table>
            <thead>
              <tr>
                <th>項目</th>
                <th>ドイツ</th>
                <th>日本</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>育成の主役</td>
                <td>地域クラブ（フェアアイン）</td>
                <td>学校の部活動</td>
              </tr>
              <tr>
                <td>登録・会員</td>
                <td>DBB会員 288,444人（DOSB 2025年調査）</td>
                <td>JBA登録 約58万人（2024年度）</td>
              </tr>
              <tr>
                <td>指導者</td>
                <td>DBBライセンス C／B／A、更新制</td>
                <td>学校は教員が顧問。資格は路によって異なる</td>
              </tr>
              <tr>
                <td>低年齢の規則</td>
                <td>ミニ規則（U8–U12）：低いリング、全員出場、マンツーマン</td>
                <td>ミニバス規則＋2015年マンツーマン義務化</td>
              </tr>
              <tr>
                <td>上の年代のリーグ</td>
                <td>JBBL（U16）56／NBBL（U19）40／WNBL（女子U18）24</td>
                <td>BユースはU15 51／U18 40チーム（B.LEAGUE 2025年9月発表）</td>
              </tr>
              <tr>
                <td>プロ側の育成義務</td>
                <td>BBLライセンスの要件に育成を含む</td>
                <td>Bリーグの育成はクラブ側の取り組みが中心</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              DBB会員数 288,444人（2025年1月1日時点）・クラブ/部門数 2,123・連盟別ランキング16位：ドイツオリンピックスポーツ連盟（DOSB）『Bestandserhebung 2025』
              https://cdn.dosb.de/user_upload/www.dosb.de/uber_uns/Bestandserhebung/Bestandserhebung_2025.pdf
            </li>
            <li>18歳以下 169,590人：同調査の年齢区分表（6歳以下／7–14歳／15–18歳）からの編集部合算。連盟公表の小計ではない</li>
            <li>
              ボランティア数（約200万人）・コーチの80%がボランティア：DOSB「Volunteer work and community involvement」（全競技の数字）
              https://www.dosb.de/en/topics/people-and-sports-clubs/volunteer-work-and-community-involvement
            </li>
            <li>
              指導者ライセンス C／B／A の段階と交付主体：DBB『Lehr- und Trainerordnung（指導者・研修規程）』
              https://www.basketball-bund.de/wp-content/uploads/sites/2/2022/07/DBB-Lehr-und-Trainerordnung.pdf
            </li>
            <li>
              学校大会「Jugend trainiert für Olympia」（バスケは実施競技）：ドイツ学校スポーツ財団『Ausschreibung 2025/26』
              https://www.jugendtrainiert.com/fileadmin/Content/Ausschreibung/2025_26/Ausschreibung_2025-26.pdf
            </li>
            <li>
              ミニバスケットボール規則（U8–U12、2024年版）：DBB規則（ヘッセン州連盟掲載版）
              https://www.hbv-basketball.de/wp-content/uploads/2024/01/Spielregeln-Minibasketball-U8-U12-2024.pdf
            </li>
            <li>
              JBBL 56チーム／NBBL 40チーム（2025-26）・両リーグとWNBLの共同決勝大会（TOP4）：NBBL公式サイト
              https://www.nbbl-basketball.de/
            </li>
            <li>
              WNBL 24チーム：DBB公式サイト（2025-26シーズン中間報告）
              https://www.basketball-bund.de/wettbewerbe/wnbl/wnbl-news/zwischenfazit-und-ausblick-auf-restprogramm/
            </li>
            <li>
              BBLライセンス規程（2026-27）における育成要件：easyCredit BBL『Lizenzstatut 2026/2027』§2・§8
              https://cms.easycredit-bbl.de/wp-content/uploads/2026/01/easyCredit-BBL-Lizenzstatut-2026_2027.pdf
            </li>
            <li>
              BBL加盟クラブの育成要件の具体（NBBL/JBBL保有、専任コーチ等）：easyCredit BBL 公表記事（2019年7月）
              https://www.easycredit-bbl.de/de/n/news/2019/juli/ausbildungspraemien-2019
            </li>
            <li>
              ALBA JUGEND の規模（参加10,000人・提携160校・89チーム）：ALBA BERLIN クラブ公式（自己申告）
              https://www.albaberlin.de/news/details/das-delow-ding
            </li>
            <li>
              月会費17ユーロの例：BERLIN BASKETS e.V. 料金規程（2025年）。1クラブの料金であり全国値ではない
              https://www.berlin-baskets.de/wp-content/uploads/2025/07/Gebuehrenordnung_BERLINBASKETS_neu.pdf
            </li>
            <li>
              2023年ワールドカップ優勝（決勝 セルビア戦83–77、シュルーダーがMVP）：FIBA
              https://www.fiba.basketball/en/news/basketballworldcup-2023-news-dennis-schroder-carries-germany-to-first-ever-world-cup-title
            </li>
            <li>
              ノヴィツキーの経歴（ドイツ2部からNBA、1998年ドラフト9位、2007年MVP、2011年優勝）：FIBA 回顧記事
              https://www.fiba.basketball/en/news/news-nowitzki-savors-rise-of-germany-national-team-growth-of-fiba-ball
            </li>
            <li>日本側の数字：JBA登録 約58万人（2024年度・JBA公式資料）、B.LEAGUE U15 51／U18 40チーム（B.LEAGUE発表、2025年9月）——現在地①（<Link href="/ja/media/position-01">DATA_POSITION_01</Link>）の出典表に同じ</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="world-germany" />
    </article>
  );
}

/*
 * Data article series 「現在地」 #2 — the university level.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/UNIVERSITY_01.md
 * Research base: UNIVERSITY_DESK.md (same folder). Numbers are limited to
 * what the desk note verified, with sources and their nature stated.
 * Simplified Chinese edition: /zh-cn/media/position-02 (ikusei-media-cn.tsx).
 */
export function MediaPosition02Article() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            データ記事 / POSITION 02
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            現在地②——大学バスケは「通過点」になったのか
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>
            <Link href="/ja/media/position-01">第1回</Link>では、土台の数字を並べました。登録選手約58万人、その大半は育成年代で、上の方は細い。今回は、その「上の方」の真ん中にある階層、大学バスケを見ます。
          </p>
          <p>
            高校を卒業した選手は、どこへ行くのか。大学は今、日本のバスケの梯子のどこに位置しているのか。通過点なのか、終点なのか。それを、制度と数字で確かめます。
          </p>

          <h2>大学バスケの姿——651チームと、1万2千人</h2>
          <p>
            日本の大学バスケを統括するのは、全日本大学バスケットボール連盟（JUBF）です。登録チームは男子361、女子290（2025年、JUBF発表）。全国を9地区に分け、地区ごとの学生連盟がリーグ戦を運営しています。関東のリーグ戦は2025年で第101回、関西は第100回。学校の部活の延長ではなく、百年単位の歴史を持つ学生競技の世界です。
          </p>
          <p>
            JBAの登録で「大学」の区分にいる選手は12,315人（2024年度、JBA公式資料）。約58万人の登録全体から見れば、およそ2%です。U18の登録が13万人を超えることと並べると、高校から大学へ競技登録を続ける選手は、単純比較で1割に満たない計算になります（年度も集計の方法も違う数字の単純比較です。同一の集団を追跡した統計は、公表されていません）。
          </p>
          <p>
            頂点の大会はインカレです。男女各40校が地区予選を勝ち抜いて集まり、グループステージと決勝トーナメントで大学日本一を決める（2025年大会）。登録651チームのうち、インカレの舞台に立つのは男女80チーム。大学バスケの日常は地区リーグにあり、頂点はその先の細い部分にあります。この形は、下の階層で見た「広い土台と細い高速路」と同じです。
          </p>

          <h2>変わったのは「出口」の制度</h2>
          <p>
            長く、日本の大学バスケは「目的地」でした。4年間プレーして、卒業して、教員になるか、一般企業に就職するか。プロは、その先にある例外的な進路でした。
          </p>
          <p>その前提が、制度の側から動き始めています。</p>
          <p>
            一つは特別指定選手です。在学のまま、所属する大学に登録を残して、Bリーグの公式戦に出られる。利用者は2016-17シーズンの32人から、2019-20シーズンの52人へ増えました（FIBA公表資料）。大学にいながら、プロの試合を経験できる。これはもう「卒業してからプロ」ではありません。
          </p>
          <p>
            もう一つは、2026年に始まったB.LEAGUEドラフトです。第1回は2026年1月29日に開かれ、第2回は2027年1月28日の予定。B.PREMIERへの新人入団は原則としてドラフト経由になり、大学生は在学のまま志望届を出して指名の対象になります（B.LEAGUE公式規程）。指名されれば、交渉権はクラブに帰属する。大学4年生の進路は、「卒業後に自由に交渉するもの」から「在学中に決まるもの」へ変わりました。
          </p>
          <p>
            女子の側にも接続の制度はあります。Wリーグにはドラフトはなく、チームからの打診で入団が決まりますが、卒業見込みの学生が内定先に卒業前から登録できるアーリーエントリーが2016-17シーズンからあります。男子の特別指定と違い、学校側の登録を外してから使う制度で、「在学中にプロを経験する」設計は男子の方が先行しています。
          </p>
          <p>
            制度だけ見れば、大学は「通過点」になりつつある。ただし、数字の裏づけには限界があります。特別指定選手の利用者数は、2019-20シーズンの52人を最後に、シーズン総数の公式な集計が公表されていません。Bリーグは個別の加入発表は出しますが、束ねた数字は出していない。接続が太くなっているのかどうかを、公表データだけでは追いきれないのです。
          </p>

          <h2>「見られる量」にも、細さはある</h2>
          <p>もう一つ、記録しておくべき変化があります。インカレの配信です。</p>
          <p>
            インカレは2024年大会までバスケットLIVEで扱われていました。2025年大会から移っています。男子はJ SPORTSオンデマンドが全48試合を独占配信し、女子はUNIVAS公式YouTubeのメンバーシップ限定で、2回戦以降の16試合が配信されました（大会配信案内）。2026年大会では、男子は同じく全48試合が配信された一方、女子は準決勝・3位決定戦・決勝の4試合のみで、グループステージと準々決勝には配信がありませんでした（連盟の配信案内に基づく報道による）。
          </p>
          <p>
            高校のウインターカップは、男女全118試合が配信されます。大学の頂点の大会で、女子の序盤戦の映像が存在しない。この非対称は、競技力の話ではありません。次の階層を目指す中高生が「大学バスケの日常」を目にする機会そのものの話です。
          </p>
          <p>
            地区リーグの姿も一様ではありません。関東の男子1部はJ SPORTSオンデマンドで全試合が見られます。関西の男子1部は、連盟の公式YouTubeで全試合が無料配信されています。同じ大学バスケでも、地区によって「見られるかどうか」の設計が違う。全国を束ねる配信の形は、まだありません。
          </p>

          <h2>世界の物差し——NCAAは、通過点として設計されている</h2>
          <p>
            大学バスケの世界の中心は、アメリカのNCAAです。ディビジョンIの男子は356チーム・5,769人、女子は354チーム・5,153人（2024-25、NCAAの参加統計）。アメリカの高校バスケ選手からディビジョンIに届くのは約1.1%で、その先にNBAドラフトがあります。NCAAの大学は、奨学金で選手を集め、毎年ドラフトで入れ替わることを前提にした、徹底して「通過点」の設計です。68チームが一発勝負でぶつかるマーチマッドネスは、その通過点を国民的な興行に変える装置でもあります。
          </p>
          <p>
            日本の大学は、その逆の設計で育ってきました。学位と、卒業後の進路が前提にある。だからこそ、部活の4年間は「競技者としての最後の時間」にもなり得たし、教員や一般企業への就職という、競技の外の出口が太かった。
          </p>
          <p>
            その日本の大学から、世界の通過点に直接入った例はあります。八村塁は明成高校からゴンザガ大学へ進み、2019年のNBAドラフトで9位指名を受けました。富永啓生は2年制のジュニアカレッジ（レンジャー・カレッジ）を経てネブラスカ大学へ編入し、卒業後はGリーグを経てBリーグに戻っています（ネブラスカ大学公式プロフィール）。2026-27シーズンの開幕時点では、NCAAディビジョンIに日本人選手が男子6人・女子4人の計10人いるという集計があります（Denjuの集計による単一出典の数字です）。
          </p>
          <p>
            10人です。日本の大学登録1万2千人と並べると、海外の大学へ渡る道は、まだ「制度」ではなく「個人の到達」の集まりです。
          </p>

          <h2>測れていない数字がある</h2>
          <p>正直に書きます。大学バスケには、公表されていない数字が下の階層以上に多い。</p>
          <p>
            スポーツ推薦や特待生の制度は、大学ごとに設計がまったく違い、人数も金額も、全国を束ねた統計は存在しません。どれだけの選手が、どれだけの支援を受けて大学で競技を続けているのかは、外からは分からない。地区リーグの観客数や配信の視聴数も公表されていません。大学ごとの卒業後の進路——プロ、教員、一般就職の割合——を束ねたデータもありません。
          </p>
          <p>
            つまり大学バスケは、制度の変化は追えるのに、その変化の「量」が追えない階層です。特別指定も、ドラフトも、始まったことは事実です。でも、それが梯子の太さをどれだけ変えたのかは、今の公表データでは測れません。
          </p>
          <p>
            大学は通過点になったのか。答えは、制度の上では「なり始めている」、数字の上では「まだ確かめようがない」です。その両方を書くことが、この階層の現在地です。
          </p>
          <p>
            次回は、この梯子を外から見たときの話——海外の大学・クラブが日本の育成をどう見ているかを取り上げます。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              JUBF登録チーム数（男子361／女子290、2025年）：楽天グループと全日本大学バスケットボール連盟の共同発表資料
              https://corp.rakuten.co.jp/news/update/2025/0121_01.html
            </li>
            <li>
              JBA登録選手数（「大学」区分12,315人＝男子8,055／女子4,260、2024年度・2025年3月1日時点）：日本バスケットボール協会 公式資料
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>第77回インカレ大会概要（男女各40校・グループステージ＋決勝トーナメント）：JBA／全日本大学バスケットボール連盟発表（2025年）</li>
            <li>特別指定選手数の推移（32人→52人、2016-17→2019-20）：FIBA公表資料</li>
            <li>
              B.LEAGUEドラフト（第1回2026年1月29日・大学生の志望届・指名と交渉権）：B.LEAGUE公式「特定新人選手選択会議（ドラフト）規程」
              https://www.bleague.jp/files/user/about/pdf/r-50.pdf ／ 公式ドラフト案内 https://www.bleague.jp/draft2026/about/
            </li>
            <li>Wリーグ アーリーエントリー（2016-17シーズン導入）：Wリーグ登録規程に基づく公開情報</li>
            <li>インカレ配信の移管（2025年：男子J SPORTSオンデマンド全48試合、女子UNIVAS公式YouTubeメンバーシップ16試合／2026年：女子は準決勝以降4試合のみ）：J SPORTS公式サイトの大学バスケ案内、および大会配信案内に基づく報道</li>
            <li>関東大学リーグ戦の配信（男子1部全試合、J SPORTSオンデマンド）：J SPORTS公式の年間配信予定</li>
            <li>関西学生リーグ戦の配信（男子1部全試合を連盟公式YouTubeで無料配信）：関西学生バスケットボール連盟／FASTBREAKSの配信案内</li>
            <li>NCAA参加統計（2024-25：ディビジョンI男子356チーム・5,769人、女子354チーム・5,153人、高校→ディビジョンI約1.1%）：NCAA Sports Sponsorship and Participation Rates Report およびNCAA公表資料に基づく集計</li>
            <li>
              富永啓生の経歴（レンジャー・カレッジ→ネブラスカ大学）：ネブラスカ大学公式プロフィール
              https://huskers.com/sports/mens-basketball/roster/player/keisei-tominaga
            </li>
            <li>
              NCAAディビジョンIの日本人選手数（2026-27開幕時点：男子6人・女子4人）：Denjuの集計（単一出典）
              https://denju.io/news/ncaa-season-opens-with-six-japanese-mens-players-and-four-womens-players-6d387782-18ad-4caa-9f63-b2567d7e1cd1
            </li>
            <li>八村塁の経歴（明成高校・ゴンザガ大学・2019年ドラフト9位）：RBA『日本青少年篮球发展白皮书 2027』第1章で確認（現在地① 出典6と同一）</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="position-02" />
    </article>
  );
}
