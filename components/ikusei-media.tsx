import Link from "next/link";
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
          <p className={styles.kicker}>{MEDIA_BRAND_ROMAJI} — YOUTH BASKETBALL DEVELOPMENT MEDIA</p>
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

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>START HERE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>まず読む——育成の全体図</h2>
          <p className={styles.sectionLead}>
            はじめての方は、まずこの1本から。日本の育成がどういう構造で、どこへ向かっているのかを、データと制度から描いた創刊特集です。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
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
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>データ記事</span>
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

      <section className={styles.section}>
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
                  <Link href="/zh-cn/international/japan-youth-hoops">中国語版（簡体字）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  白皮書『日本青少年篮球发展白皮书 2027』と連載は、<Link href="/zh-cn/international/japan-youth-hoops">中国語版ページ</Link>と<Link href="/zh-cn/journal">中文ジャーナル</Link>で発信しています。
                  <a href="/downloads/japan-youth-basketball-whitepaper-2027-cn.pdf">白皮書（PDF・简体中文）をダウンロード</a>
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>繁體中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-tw/international/japan-youth-hoops">中国語版（繁体字）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  繁体字でも同じ内容を、<Link href="/zh-tw/international/japan-youth-hoops">中国語版ページ（繁体字）</Link>と<Link href="/zh-tw/journal">中文ジャーナル（繁体字）</Link>で発信しています。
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
            2本目はクラブの路。BリーグのクラブはU15とU18のユースチームを持ち、その数はU15が51チーム、U18が40チーム（B.LEAGUE発表、2025年9月）。選抜され、専門コーチに教わり、週3回以上の練習が求められる、細くて速い路です。ただしU18年代でこの路にいる選手は655人。13万人超と655人。並べれば、細さが分かります。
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
            海外の指導者や関係者にも、実務の話として効いてきます。今後10年、日本で交流の相手になるのは学校だけではなくなります。地域クラブが新しい受け皿になり、対戦相手になっていく。変化の地図を持っている側が、次の周期の人脈を作ります。私たちはこの経過を追い続けます。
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
              {MEDIA_BRAND}が目指すのは、日本を代表する育成世代のメディアパートナーになることです。大会やクラブ、学校といった現場の担い手と並び、育成の記録と、進路を考えるための材料を積み上げていく。その役割を引き受ける立場から書きます。
            </p>
            <p>
              編集の軸は、日本の育成を世界のバスケットボールとつないで見ること、そして日本の現在地を、データに基づいて正直に示すことです。持ち上げるための記事は書きません。現在地が分からなければ、次に何をすべきかも決められないからです。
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
    key: "nba-question",
    cat: "特集",
    title: "日本からNBA選手は生まれるのか——土壌と現在地のあいだ",
    summary: "海外からいちばん多く届く質問に、土壌と到達点の数字で答える。",
    href: "/ja/media/nba-question",
  },
  ...guides.map((g) => ({
    key: g.slug,
    cat: `保護者への${g.no}`,
    title: g.title,
    summary: `${g.audience}。${g.summary}`,
    href: `/ja/media/${g.slug}`,
  })),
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
        中学校に入るとき、バスケットボールを続ける道は大きく3つあります。学校の部活動、地域のクラブチーム、そしてBリーグのユースチームです。大事なのは「どれが正解か」ではなく、それぞれ何が違うのかを知ることです。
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
          <strong>教える人：</strong>資格を持つ専門コーチ。週3回以上の練習が求められます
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
        もうひとつ。道は1本に絞らなくて構いません。部活に所属しながら週末だけクラブの練習に参加する子もいれば、中学は部活、高校から本格的にクラブという子もいます。日本の制度は「所属」の線引きが年々ゆるくなっています。大事なのは、13歳の時点で将来を確定させないこと。身長も、体つきも、気持ちも、これから大きく変わります。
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
        <strong>地域クラブやアカデミー</strong>では、話が変わります。指導者の人件費と体育館の使用料を、参加する家庭が月謝のかたちで分け合うのが基本構造です。ここに遠征費、大会参加費、ユニフォーム代が積み上がります。金額そのものより大事なのは、<strong>最初に全体像を示してもらえるかどうか</strong>です。「月謝は安いけれど遠征のたびに追加で数万円」という形は、後から効いてきます。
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
        「部活がなくなるらしい」。そんな話を聞いて、不安になっている保護者の方は多いと思います。分かっていることを、時系列で書きます。
      </p>

      <h2>決まっていること</h2>
      <ul>
        <li>
          <strong>2026年度から2031年度</strong>が、部活動を学校から地域へ移す「改革実施期間」と位置づけられました
        </li>
        <li>
          移行は<strong>まず休日の活動から</strong>始まり、その後に平日へ広がります。一夜にして部活が消える、という話ではありません
        </li>
        <li>
          <strong>2025年12月に示された合同ガイドライン</strong>で、受け皿になる地域クラブの組織のあり方、指導者に求める資格、そして保護者が費用を分担する仕組みが示されました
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
        この改革は、日本の育成の土台を作り替える、数十年に一度の変化です。良い変化になるかは、地域ごとの運営と、保護者が関心を持ち続けるかで決まります。現場の経過は、追い続けます。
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
    who: "公立中学校の部活動顧問（教師コーチ）",
    why: "日本の育成の本体（U18登録の99.5%が学校側）でありながら、メディアに声がいちばん届いていない立場。地域移行の当事者でもあります。",
  },
  {
    no: "第2回",
    who: "Bユース ヘッドコーチ",
    why: "655人しかいない「細い高速路」の内側にいる人。選抜する側の論理と責任は、この立場からしか聞けません。",
  },
  {
    no: "第3回",
    who: "地域クラブ代表（地域移行の受け皿側）",
    why: "改革が成るかどうかは、この立場が続けられるかで決まります。お金と人の、いちばん生々しい話が出る回です。",
  },
  {
    no: "第4回",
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
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>{e.who}</h3>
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
            58万人という数字は、アジアの中でも大きな方に入ります。学校の部活が基本無料で、在校生なら誰でも入れる。この入口の広さが、58万人の正体です。才能のある子だけを集めた数字ではない。ここは、日本の育成を語るときの出発点になります。
          </p>

          <h2>ただし、上の方は細い</h2>
          <p>
            U18登録選手135,458人のうち、学校のチームに所属しているのは99.5%。Bリーグのユースやクラブ側にいる選手は655人です（いずれもSPARTANSの集計。二次集計です）。
          </p>
          <p>
            Bリーグのユースチームは、U15が51チーム、U18が40チーム（B.LEAGUE発表、2025年9月）。専門のコーチがつき、週3回以上の練習が求められる環境は、全国にこれだけしかありません。13万人と655人。日本の育成は「広い土台と、細い高速路」の二重構造だと言ってきましたが、並べて測ると、細さの方は想像以上です。
          </p>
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
