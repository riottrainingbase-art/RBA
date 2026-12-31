import Link from "next/link";
import styles from "./ikusei-media.module.css";

/*
 * PROVISIONAL BRAND NAME — 「育成の現場」 is the recommended candidate only.
 * The final brand name is the user's decision (see BRAND.md / DECISIONS.md in
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/).
 * To rename the media, change MEDIA_BRAND / MEDIA_BRAND_ROMAJI here and the
 * page metadata titles — nothing else in this file hard-codes the name.
 */
export const MEDIA_BRAND = "育成の現場";
export const MEDIA_BRAND_ROMAJI = "IKUSEI GENBA";
export const MEDIA_TAGLINE = "バスケットボールの育成を、データと現場の声で追う。";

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

const articles = [
  {
    cat: "特集レポート",
    title: "日本ユースバスケットボール育成レポート 2027（ミニ版）",
    summary:
      "U18登録選手の99.5%は学校の部活にいて、Bユースの路は655人。日本の育成の全体図を、データと制度から描く創刊特集。",
    href: "/ja/media/report-2027",
    live: true,
  },
  {
    cat: "保護者への解説",
    title: "進路——部活・クラブ・Bユース、3つの道は何が違うのか",
    summary: "部活・クラブ・Bユース。違いを見る物差しは、費用や練習の回数ではなく「誰が、どう教えているか」です。",
    href: null,
    live: false,
  },
  {
    cat: "保護者への解説",
    title: "費用——バスケにかかるお金の全体像",
    summary: "相場の断定はしません。入る前に確認したい5項目を、地図として書きます。",
    href: null,
    live: false,
  },
  {
    cat: "保護者への解説",
    title: "地域移行——2026年から、部活はどう変わるのか",
    summary: "決まっていることと、まだ決まっていないことを分けて、時系列で書きます。",
    href: null,
    live: false,
  },
  {
    cat: "保護者への解説",
    title: "ケガと成長——成長期の体との付き合い方",
    summary: "IOCの合意声明をもとに、成熟の差と「休む日」の意味を書きます。",
    href: null,
    live: false,
  },
  {
    cat: "指導者インタビュー",
    title: "第1弾（全4回）——中学校の部活顧問／Bユースコーチ／地域クラブ代表／高校の指導者",
    summary: "立場の違う4人に、「判断と制約」を聞く。登場するのは全員、RBAの外の指導者です。",
    href: null,
    live: false,
  },
] as const;

export function MediaHome() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{MEDIA_BRAND_ROMAJI} — YOUTH BASKETBALL DEVELOPMENT MEDIA</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>{MEDIA_BRAND}</h1>
          <p className={styles.heroLead}>
            日本のバスケットボールの「育成」を専門に取材するメディアです。学校の部活動、地域クラブ、Bリーグのユースチーム、アカデミー。子どもが育つ場所はひとつではありません。その全部を横断して、データと、現場の指導者の声で記録します。
          </p>
          <p className={styles.heroMeta}>
            運営：Riot Basketball Academy（RBA、仙台）。このメディアはRBAが運営しています。運営者の開示と編集のルールは、先に公開しています。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>LATEST</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>創刊ラインナップ</h2>
          <p className={styles.sectionLead}>
            最初に出すのは、育成の全体図を描くレポートです。保護者への解説と指導者インタビューが続きます。
          </p>
          <ul className={styles.list}>
            {articles.map((a) => (
              <li key={a.title} className={styles.item}>
                <span className={styles.itemCat}>{a.cat}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    {a.href ? <Link href={a.href}>{a.title}</Link> : a.title}
                  </h3>
                  <p className={styles.itemSummary}>{a.summary}</p>
                </div>
                <span className={`${styles.itemState} ${a.live ? styles.itemStateLive : ""}`}>
                  {a.live ? "公開中" : "準備中"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WHAT WE COVER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>4つの柱</h2>
          <p className={styles.sectionLead}>{MEDIA_TAGLINE}扱う範囲は、この4つに絞ります。</p>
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
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。RBA自身の事業の宣伝ではなく、日本の育成全体の構造を扱います。編集方針は「このメディアについて」に公開しています。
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
    </div>
  );
}
