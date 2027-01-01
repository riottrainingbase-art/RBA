import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND, MEDIA_BRAND_ROMAJI, MediaNextNav } from "./ikusei-media";

/*
 * World / Asia desk — Japanese edition.
 * Hub: /ja/media/world. Pieces: world-position (rankings position paper),
 * world-korea (profile #3), world-malaysia (field note), world-china
 * (profile #4). Taiwan (#1) and Germany (#2) live in ikusei-media.tsx.
 *
 * Fact base: RBA編集部「世界ベンチマーク・データ層」(2027年1月1日確認).
 * Every number in this file carries its source inline or in the 出典
 * section. Single-source and secondary figures are flagged in the text.
 * Opponent team names and venues of inbound exchanges are never named.
 * No sales solicitation closes any piece in this file.
 */

export function MediaWorldHub() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.mastTop}>
            <p className={styles.mastName}>{MEDIA_BRAND_ROMAJI}</p>
            <p className={styles.mastKind}>WORLD / ASIA DESK</p>
          </div>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>世界・アジアデスク</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>日本の育成を、世界の側から測る。</p>
          <p className={styles.heroLead}>
            このデスクの仕事は、日本の育成を世界の側から測ることです。持ち上げはしません。FIBAのランキングとアジアの大会結果、国ごとの育成の構造、そしてRBA自身がアジアの体育館で見てきた現場。その4つを同じ物差しで並べ、日本の位置を数字で示します。
          </p>
          <p className={styles.heroMeta}>
            運営：Riot Basketball Academy（RBA、仙台）。RBA自身の活動を扱う記事は、当事者の記録として開示します。数字の出典は各記事の末尾に明記し、単一出典と二次集計は本文の中で区別します。
          </p>
        </div>
      </header>

      <section className={styles.dataDesk} aria-label="FIBAランキングで見る日本の現在地">
        <div className={styles.wrap}>
          <p className={styles.dataHead}>
            <span className={styles.dataHeadEn}>RANKINGS DESK</span>
            <span className={`${styles.dataHeadJa} ${styles.serif}`}>ランキングで見る、現在地</span>
          </p>
          <div className={styles.dataGrid}>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>29位</p>
              <p className={styles.dataLabel}>FIBAユース世界ランキング（男子）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>6位</p>
              <p className={styles.dataLabel}>FIBAユース世界ランキング（女子）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>22位</p>
              <p className={styles.dataLabel}>FIBAシニア世界ランキング（男子）</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>9位</p>
              <p className={styles.dataLabel}>FIBAシニア世界ランキング（女子）</p>
            </div>
          </div>
          <p className={styles.dataNote}>
            出典：FIBA公式ランキングページ（2027年1月1日確認。ページに更新日の表示はありません）。読み解きは「世界の中の日本の現在地」にまとめました。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>START HERE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>まず読む——物差しの側から</h2>
          <p className={styles.sectionLead}>
            最初は、日本の位置を数字で固定する1本から。続いて、構造の違う2つの国を測ります。似ている国と、正反対の国。両方を置くと、日本の輪郭が見えます。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>世界デスク</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-position">世界の中の日本の現在地——ランキングと、アジアの順位表で読む</Link>
                </h3>
                <p className={styles.itemSummary}>
                  ユースは男子29位、女子6位。シニアは男子22位、女子9位。アジアカップの順位表を並べると、男女で現在地が違うことが数字で分かります。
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
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>ASIA FIELD</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>アジアの現場から</h2>
          <p className={styles.sectionLead}>
            RBAは、アジアの現場に足があります。台湾ではパートナーのアカデミーと組み、2026年12月の沖縄キャンプで台湾のユースチームを受け入れました。マレーシアではペナンとクアラルンプールで何度もクリニックを開き、ペナン州代表の女子チームとは合同キャンプも行いました。韓国では2027年にソウル・京畿道でのクリニック開催を決め、中国・深圳のユースチームは2027年2月に来日します。ここはRBA自身の活動の記録です。当事者として書きます。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>第3回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-korea">韓国——学校型のまま、地域移行を先に経験した隣国</Link>
                </h3>
                <p className={styles.itemSummary}>
                  学校スポーツの構造が日本に似て、学校クラブから地域クラブへの移行は日本より先に進んだ国。日本の部活動地域移行の先行事例として読みます。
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
                  ペナンとクアラルンプールで続くクリニック、州代表女子との合同キャンプ、U15女子への継続支援。統計ではなく、現場の記録で書く1本です。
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
                  アジアの順位表では常に日本の前にいる国。体育学校、クラブ、アカデミーが並走する構造と、2027年2月の深圳チームの来日交流を記録します。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>公開中</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>NEXT</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>これから</h2>
          <p className={styles.sectionLead}>
            連載「世界の育成事情」の第1期は、台湾・ドイツ・韓国・中国と、現場編のマレーシアまで出そろいました。次の国は順次追加します。国別プロフィールは年1回、連盟の公表に合わせて数字を差し替えます。差し替えは各記事の訂正欄に残します。
          </p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>IN OTHER LANGUAGES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>他の言語で読む</h2>
          <p className={styles.sectionLead}>
            世界デスクは、日本語だけでは閉じません。測る相手の言語でも出します。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>简体中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media/world">世界／亚洲专栏（簡体中文版）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  世界デスクの簡体中文版です。中国の読者には、日本の育成のデータが白皮書『日本青少年篮球发展白皮书 2027』の形ですでに届いています。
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
                  繁體中文版の玄関です。台湾編は、台湾の読者向けに台湾の語彙で書き直した版を掲載しています。
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>한국어</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ko/media/world">세계 데스크（韓国語版）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  世界デスクの韓国語版です。韓国編は、韓国の指導者が日本の現在地を読める形でも出します。
                </p>
              </div>
            </li>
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
          </ul>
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

/*
 * World desk position paper — Japan's place in the FIBA rankings and the
 * Asia Cup tables. Numbers: FIBA official ranking pages and FIBA official
 * event news, checked 2027-01-01 (ranking pages carry no update date).
 */
export function MediaWorldPosition() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界デスク / WORLD POSITION
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            世界の中の日本の現在地——ランキングと、アジアの順位表で読む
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
            日本の育成を語る前に、順位を固定します。FIBAの公式ランキングで、日本はどこにいるのか。アジアカップの順位表で、誰の後ろにいるのか。感想ではなく、表で読みます。
          </p>

          <h2>ランキング——男子ユース29位、女子ユース6位</h2>
          <p>
            FIBAユース世界ランキング（2027年1月1日確認。ページに更新日の表示はありません）で、男子の日本は29位、439.5点。アジア・オセアニア地域では6番目です。上位はアメリカ835.5点、スペイン742.2点、フランス706.3点、オーストラリア691.0点、トルコ683.4点。日本の439.5点との差は、順位以上に開いています。
          </p>
          <p>
            女子は違います。6位、658.2点。地域では2番目です。上位はアメリカ781.0点、スペイン756.3点、オーストラリア714.2点、カナダ714.0点、フランス712.0点。女子の日本は、世界の上位グループの中に名前があります。
          </p>
          <p>
            シニアも同じ構図です。男子は22位、573.9点。地域ではオーストラリア（7位、844.3点）に次ぐ2番目。女子は9位、572.9点。地域ではオーストラリア（5位、723.7点）、中国（7位）に次ぐ3番目です。
          </p>
          <div className={styles.statGrid} role="group" aria-label="FIBA公式ランキングにおける日本の順位">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>29位</p>
              <p className={styles.statLabel}>ユース男子（439.5点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>6位</p>
              <p className={styles.statLabel}>ユース女子（658.2点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>22位</p>
              <p className={styles.statLabel}>シニア男子（573.9点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>9位</p>
              <p className={styles.statLabel}>シニア女子（572.9点）</p>
            </div>
          </div>
          <p className={styles.statNote}>出典：FIBA公式ランキングページ（2027年1月1日確認）。詳細は記事末尾の出典欄に明記しています。</p>

          <h2>アジアの順位表——男子は4強の外、女子は表彰台</h2>
          <p>
            ランキングは過去の大会結果の積み上げです。その材料になった直近のアジアカップを見ます。男子から。
          </p>
          <p>
            U16アジアカップ2025（ウランバートル）で、日本は4位でした。3位決定戦はニュージーランドに92対93。優勝はオーストラリア（4連覇、決勝は中国に85対58）、2位中国、3位ニュージーランド。U18アジアカップ2026（アフマダーバード）では、日本は5位。イランを88対83で破って順位を決めました。ただしU19ワールドカップ2027への出場枠は上位4チームまでです。優勝オーストラリア、2位中国、3位ニュージーランド、4位韓国。日本は1枠差で、世界大会の出場権を逃しました。
          </p>
          <p>
            世界大会に出た世代もあります。U19ワールドカップ2023で日本は8位、2勝5敗。準々決勝進出はこの大会で日本の過去最高成績です（FIBA公式ニュース）。ただし2025年大会には出場できていません。出た世代と、出られなかった世代が交互に来ています。
          </p>
          <p>
            女子の表は、色が違います。U16アジアカップ2025（スレンバン、ディビジョンA）で日本は3位。中国を71対58で破りました。大会MVPは竹内美亜。優勝はオーストラリア（決勝86対50、ニュージーランド）、2位ニュージーランド、4位中国。U18女子アジアカップ2026（スレンバン）では、日本は決勝まで進み、オーストラリアに82対83で敗れて2位。MVPはここでも竹内美亜でした。2024年大会（深圳）でも日本は3位で、韓国を69対54で破っています。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>
            男女で現在地が違う。男子は「あと1枠」の場所にいて、女子はアジアの表彰台が日常です。
          </p>
          <p>
            数字はそう言っています。男子ユースは、アジアの4強の線のすぐ下にいます。2026年のU18は5位で、世界への枠まで1つ。女子ユースは、表彰台とMVPが続く側にいます。この差を「日本は強い」「日本は弱い」の一言で潰すと、現場の判断を間違えます。年代と性別ごとに、現在地は別です。
          </p>

          <h2>物差しは揃った</h2>
          <p>
            この記事で固定したのは、順位だけです。なぜ男子は4強の外にいるのか。なぜ女子は表彰台に居続けられるのか。理由は順位表には書いてありません。国ごとの育成の構造を読むしかない。
          </p>
          <p>
            世界デスクは、その順番で読みます。構造が日本にいちばん近い<Link href="/ja/media/world-taiwan">台湾編</Link>、学校型のまま地域移行を先に経験した<Link href="/ja/media/world-korea">韓国編</Link>。物差しは揃いました。次は国ごとに、なぜその順位なのかを構造で読みます。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              FIBAユース世界ランキング（男子29位・439.5点／女子6位・658.2点）：FIBA公式ランキングページ（2027年1月1日確認。ページに更新日の表示なし）
              https://www.fiba.basketball/en/ranking/boys ／ https://www.fiba.basketball/en/ranking/girls
            </li>
            <li>
              FIBAシニア世界ランキング（男子22位・573.9点／女子9位・572.9点）：FIBA公式ランキングページ（同日確認）
              https://www.fiba.basketball/en/ranking/men ／ https://www.fiba.basketball/en/ranking/women
            </li>
            <li>
              U16アジアカップ2025男子（日本4位、3位決定戦92対93対ニュージーランド、オーストラリア4連覇）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-achieve-unprecedented-fiba-u16-asia-cup-four-peat
            </li>
            <li>
              U16アジアカップ2025女子（日本3位、中国に71対58、竹内美亜が大会MVP）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-complete-historic-four-peat-bid
            </li>
            <li>
              U18アジアカップ2026男子（日本5位、イランに88対83、オーストラリア優勝、中国2位、ニュージーランド3位、韓国4位）：FIBA公式ニュース
              https://www.fiba.basketball/en/events/fiba-u18-asia-cup-2026/news/australia-defend-title-with-unbeaten-run-at-fiba-u18-asia-cup-2026
            </li>
            <li>
              U18女子アジアカップ2026（日本2位、決勝82対83対オーストラリア、竹内美亜がMVP、中国3位、韓国4位）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-clinch-third-straight-fiba-u18-womens-asia-cup-title
            </li>
            <li>
              U18女子アジアカップ2024（日本3位、韓国に69対54、オーストラリア優勝、中国2位、韓国4位）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-secure-back-to-back-fiba-u18-womens-asia-cup-titles
            </li>
            <li>
              U19ワールドカップ2023男子（日本8位、過去最高成績）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/world-u19-2023-news-spain-crowned-fiba-u19-basketball-world-cup-2023-champs-after-downing-france-in-ot-thriller
            </li>
            <li>数値の照合：RBA編集部「世界ベンチマーク・データ層」（2027年1月1日確認）</li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          この記事を他の言語で読む：<Link className={styles.textLink} href="/zh-cn/media/world-position">简体中文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">한국어（世界・アジアデスク）</Link>
        </p>
      </div>
      <MediaNextNav current="world-position" />
    </article>
  );
}

/*
 * World desk profile #3 — Korea, Japanese edition.
 * Verified facts are limited to the Asia Cup record and RBA's decided
 * 2027 clinic. The structural reading (school-type system, community-club
 * shift ahead of Japan) is the desk's framing and is written as framing.
 * The 2022 U18 final is flagged as secondary material in the text.
 */
export function MediaWorldKorea() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界の育成事情 / WORLD 03 — KOREA
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            世界の育成事情③ 韓国——学校型のまま、地域移行を先に経験した隣国
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
            <br />
            連載「世界の育成事情」：同じ項目で、国ごとの育成の姿を記録します。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。RBAは2027年に韓国でのクリニック開催を決めています。その事実は本文に明記しました。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>韓国は、飛行機で2時間の隣国です。育成の形も、日本に近い。</p>
          <p>
            学校スポーツが育成の中心にある点は、日本と同じです。このデスクでは、韓国を「学校型のまま、地域移行を先に経験した国」として読みます。学校クラブから地域クラブへ受け皿を移す動きが、日本より先に進んだ。その読み方を前提に、まず順位表から入ります。
          </p>

          <h2>順位表の中の韓国——2022年は決勝でぶつかった</h2>
          <p>
            U18アジアカップ2022（テヘラン）の決勝は、韓国対日本でした。結果は73対77。韓国が優勝し、日本は2位です（大会史のまとめによる二次資料として扱います）。
          </p>
          <p>
            直近の大会でも、韓国は日本の前後にいます。U18アジアカップ2026（男子）で韓国は4位。U19ワールドカップへの最後の1枠を取り、日本は5位でその後ろでした。U18女子アジアカップ2024では韓国は4位で、3位決定戦で日本に69対54で敗れています。勝ったり負けたりの距離です。順位表の上では、韓国は日本とほぼ同じ高さに立つ国です。
          </p>

          <h2>構造の読み方——学校型と、地域移行の先行</h2>
          <p>
            数字の裏側にある構造は、このデスクの読み方として書きます。韓国の学校スポーツの組み立ては、日本の部活動と似た性格を持ちます。学校が選手を抱え、学校の大会が育成の中心になる形です。
          </p>
          <p>
            違うのは、その先です。学校クラブの役割を地域のクラブへ移す改革は、韓国では日本より先に議論され、先に動きました。日本で2026年度から2031年度を「改革実施期間」として部活動の地域移行が進むとき、韓国は同じ問いへの答えを数年分先に持っている国になります。受け皿をどう作ったか。指導者をどう確保したか。家庭の負担はどう変わったか。答えの検証はこれからの取材で積みます。この記事では、韓国の連盟登録総数など、一次資料で確認できていない数字は出しません。
          </p>

          <h2>RBAとの接点——2027年、ソウル・京畿道へ</h2>
          <p>
            RBAは、2027年にソウル・京畿道でクリニックを開くことを決めています。日程と会場は調整中です。決まっているのは、そこまでです。
          </p>
          <p>
            接点は現場だけではありません。この記事の韓国語版を、世界デスクの韓国語ページで出します。韓国の指導者が日本の現在地を読み、日本の指導者が韓国の構造を読む。その往復の片側を、このメディア自身が担います。
          </p>

          <h2>日本との違い／持ち帰れるもの</h2>
          <p>
            日本との違いは、実力の差ではありません。順位表ではほぼ互角です。違いは、改革の時計の進み方にあります。
          </p>
          <p>
            日本の地域移行の議論で繰り返し出る問いは、3つです。受け皿のクラブを誰が作るのか。指導者の質をどう揃えるのか。無料だった部活が有料のクラブになったとき、払えない家庭の子どもはどこへ行くのか。韓国は、この3つに日本より先に直面した国です。答えが正しかったかどうかは別として、先に直面した事実は、日本の現場の判断材料になります。
          </p>
          <p>
            持ち帰れるのは、答えそのものではありません。問いの順番です。受け皿を作る前に指導者の確保を考えるのか、負担の設計を先に置くのか。韓国の経過を追うことは、日本の2031年までの道のりを、他国の失敗と工夫込みで先読みすることです。私たちは韓国の現場で、その経過を直接聞きます。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              U18アジアカップ2022男子決勝（韓国優勝、日本2位、73対77）：大会史のまとめによる二次資料。一次資料での照合は未了のため、本文でも二次資料として明記しました
            </li>
            <li>
              U18アジアカップ2026男子（韓国4位、日本5位、オーストラリア優勝）：FIBA公式ニュース
              https://www.fiba.basketball/en/events/fiba-u18-asia-cup-2026/news/australia-defend-title-with-unbeaten-run-at-fiba-u18-asia-cup-2026
            </li>
            <li>
              U18女子アジアカップ2024（日本3位、韓国に69対54、韓国4位）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-secure-back-to-back-fiba-u18-womens-asia-cup-titles
            </li>
            <li>RBAの韓国クリニック（2027年、ソウル・京畿道、日程・会場は調整中）：RBA編集部の記録（2027年1月1日時点）</li>
            <li>数値の照合：RBA編集部「世界ベンチマーク・データ層」（2027年1月1日確認）</li>
          </ol>
          <h2 className={styles.serif}>確認できなかったこと（本文に入れていない）</h2>
          <ul>
            <li>韓国バスケットボール協会の登録選手・登録チームの総数（このデスクでは一次公表を確認できていません）</li>
            <li>韓国の学校クラブ・地域クラブにおける家庭の負担額の公表値</li>
          </ul>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          この記事を他の言語で読む：<Link className={styles.textLink} href="/zh-cn/media/world-korea">简体中文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">한국어（世界・アジアデスク）</Link>
        </p>
      </div>
      <MediaNextNav current="world-korea" />
    </article>
  );
}

/*
 * World desk field note — Malaysia. This is RBA's own activity record,
 * written and disclosed as such. Field impressions are marked as field
 * impressions, not statistics. Malaysian federation registration totals
 * were NOT verified by this desk and the text says so.
 */
export function MediaWorldMalaysia() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界デスク 現場編 / FIELD NOTE — MALAYSIA
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            マレーシア——ペナンの体育館で続く、指導の往復
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            この記事は統計の国別プロフィールではなく、現場の記録です。現場の実感と、確認済みの事実は分けて書きました。
          </p>
          <p className={styles.disclosure}>
            開示：これは、RBA自身の活動の記録です。主催者・当事者が書いています。宣伝ではなく、続いている指導の往復を残すための「現場編」として公開します。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>ペナンの体育館には、もう何度も立っています。</p>
          <p>
            RBAはこれまで、ペナンとクアラルンプールでクリニックを何度も開いてきました。単発の訪問ではありません。同じ体育館に繰り返し通い、同じ指導者と顔を合わせる。その積み重ねが、この現場編の材料です。
          </p>

          <h2>2026年12月——州代表の女子と、合同キャンプ</h2>
          <p>
            2026年12月には、ペナン州代表の女子チームと合同キャンプを行いました。運営は、現地の指導者と一緒です。私たちが一方的に教える形ではなく、現地のコーチと並んでコートに立つ形を取りました。
          </p>
          <p>
            継続の支援も続いています。ペナンのU15女子に対して、スタッフ向けの指導ガイドの提供、スカウティングの支援、3x3の教材の共有を行っています。キャンプの週だけの関係で終わらせないための、普段の往復です。
          </p>
          <p>
            通う回数が増えると、現場の会話が変わります。最初の訪問では練習メニューの話だったものが、回を重ねると選手の成長の話になります。名前と顔が一致する選手が増え、前回からの変化が見える。クリニックの成果は、その変化の見え方で測るものです。
          </p>

          <h2>現場の実感——学校とクラブが混ざる場所</h2>
          <p>
            ここからは、統計ではなく現場の実感として書きます。マレーシアの育成の現場は、学校のチームと民間のクラブが混ざって動いています。日本の部活のように学校一辺倒でもなく、ドイツのようにクラブ一辺倒でもない。大会や練習の受け皿が、学校とクラブの両方に散らばっている印象です。
          </p>
          <p>
            正直に書きます。マレーシアの連盟が公表する登録選手の総数は、このデスクでは確認できていません。だからこの記事に、土台の数字はありません。数字のない国別編は不完全です。その不完全さを隠さず、確認できた現場の記録だけで1本にしました。
          </p>

          <h2>日本は、マレーシアから読まれている</h2>
          <p>
            往復は、指導だけではありません。マレーシアの独立系ライター「The Jordan Letters」は、日本のガードの育成を繰り返し分析しています。河村勇輝ら日本のガードがどう育ったかを、マレーシアの側から読む文章です（https://www.jordanyap.com/japan-guard-development-kawamura-tanaka/）。
          </p>
          <p>
            日本の育成は、私たちが思うより外から読まれています。身長の不利を、ガードの技術と判断でどう埋めるのか。その問いに日本の現場が積み上げてきた答えを、ペナンの指導者も読んでいる。教える側と教わる側は、固定されていません。
          </p>

          <h2>これからの話</h2>
          <p>
            2027年3月には、マレーシア北部を回るキャンプを現地側と協議しています。決まった話ではありません。協議中、とだけ書きます。
          </p>
          <p>
            ペナンで続いているのは、大会の記録ではなく指導の往復です。行って教え、読まれて学ぶ。その往復の回数が、この現場の実績です。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>RBAのマレーシアでの活動記録（ペナン／クアラルンプールでのクリニック、2026年12月のペナン州代表女子との合同キャンプ、ペナンU15女子への継続支援）：RBA編集部の記録（2027年1月1日時点）。当事者の記録です</li>
            <li>
              The Jordan Letters「日本のガード育成」分析（河村勇輝ほか）
              https://www.jordanyap.com/japan-guard-development-kawamura-tanaka/
            </li>
          </ol>
          <h2 className={styles.serif}>確認できなかったこと（本文に入れていない）</h2>
          <ul>
            <li>マレーシアの連盟登録選手・登録チームの総数（このデスクでは未確認）</li>
            <li>マレーシアの育成年代における家庭の負担額の公表値</li>
          </ul>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          この記事を他の言語で読む：<Link className={styles.textLink} href="/zh-cn/media/world-malaysia">简体中文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">한국어（世界・アジアデスク）</Link>
        </p>
      </div>
      <MediaNextNav current="world-malaysia" />
    </article>
  );
}

/*
 * World desk profile #4 — China, Japanese edition.
 * Asia Cup results and the Zhang Ziyu figure are FIBA-published. The
 * Feb 2027 Shenzhen exchange is stated as decided; Japanese opponent
 * teams and venues are never named. China federation registration
 * totals were NOT verified by this desk and the text says so.
 * No product announcement, no prices, no solicitation.
 */
export function MediaWorldChina() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界の育成事情 / WORLD 04 — CHINA
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            世界の育成事情④ 中国——体育学校とアカデミーが並走する、巨大な育成圏
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            数値はすべて出典を明記しています。出典の性質（一次資料／二次集計）も区別しました。
            <br />
            連載「世界の育成事情」：同じ項目で、国ごとの育成の姿を記録します。
          </p>
          <p className={styles.disclosure}>
            開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。2027年2月の深圳チームの来日交流はRBAが関わる事業であり、その事実は本文に明記しました。対戦相手と会場は公表しません。編集方針は「<Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
          </p>
        </header>

        <div className={styles.body}>
          <p>アジアの順位表で、日本の前に必ず名前がある国です。</p>
          <p>
            このデスクでは、中国の育成を「体育学校・クラブ・アカデミーが並走する育成圏」として整理します。国家が運営する体育学校の路、民間のクラブとアカデミーの路。その複数が同じ年代に重なって走る、巨大な圏です。まず順位表で、その厚みを確認します。
          </p>

          <h2>順位表の中の中国——決勝の常連</h2>
          <p>
            男子のU16アジアカップ2025で、中国は2位でした。決勝はオーストラリアに58対85。U18アジアカップ2026でも2位で、決勝はオーストラリアに79対89。2大会続けて、アジアの決勝に立っています。
          </p>
          <p>
            女子も同じです。U18女子アジアカップ2024（深圳）で中国は2位、決勝はオーストラリアに79対96。2026年大会では3位に入りました。シニアのFIBAランキングでも、女子の中国は7位で、日本の9位の前にいます（FIBA公式ランキング、2027年1月1日確認）。
          </p>
          <p>
            個人の数字も、公表値として残っています。張子宇は身長2.20mのセンターで、U18女子アジアカップ2024のFIBA公式記事に記録されています。これは平均の話ではありません。1人の選手の公表値です。ただし、2.20mのセンターが育成年代の大会に出てくる。その事実自体が、母数の巨大さを物語ります。
          </p>
          <p>
            正直に書きます。中国の連盟が公表する登録選手の総数は、このデスクでは確認できていません。母数の実数は、公の数字ではまだ測れていません。順位表と個人の記録から読める範囲で、この記事は書きます。
          </p>

          <h2>2027年2月——深圳のチームが、日本に来る</h2>
          <p>
            2027年2月11日から16日まで、深圳のユースチームが来日し、育成交流を行います。実施は決まっています。日本の対戦相手と会場は、この記事では公表しません。
          </p>
          <p>
            交流の前に、データの往復は始まっています。RBAは中国語の白皮書『日本青少年篮球发展白皮书 2027』をこのサイトで公開しました（<a href="/downloads/japan-youth-basketball-whitepaper-2027-cn.pdf">PDF</a>）。日本の登録選手の数、育成の構造、進路の形。中国の読者は、日本のデータをすでに中国語で読んでいます。順位表の相手の言語で、日本の現在地を先に出しておく。その準備をしたうえでの来日交流です。
          </p>
          <p>
            次に作るのは、指導者同士の学びの場です。選手の交流の先に、コーチが互いの練習と判断を持ち寄る往復を置く。私たちが中国編で進めるのは、その方向です。
          </p>

          <h2>日本との違い／持ち帰れるもの</h2>
          <p>
            日本との違いは、路の本数です。日本の育成は、学校の部活という太い1本の路が中心にあります。中国は、体育学校、クラブ、アカデミーが並走し、年代ごとに複数の路が重なります。1本の路の太さで勝負する日本と、路の多さで母数を抱える中国。構造が違えば、強い選手の出方も違います。
          </p>
          <p>
            持ち帰れるのは、並走の発想です。日本の地域移行は、部活という1本の路の受け皿をどこに作るかの議論になっています。中国の姿は、路が複数ある状態では、選手の行き先も指導者の仕事も分散する実例です。日本の路を何本にするのか。その設計の議論に、中国編は並走という選択肢を置きます。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              U16アジアカップ2025男子（中国2位、決勝58対85対オーストラリア）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-achieve-unprecedented-fiba-u16-asia-cup-four-peat
            </li>
            <li>
              U18アジアカップ2026男子（中国2位、決勝79対89対オーストラリア）：FIBA公式ニュース
              https://www.fiba.basketball/en/events/fiba-u18-asia-cup-2026/news/australia-defend-title-with-unbeaten-run-at-fiba-u18-asia-cup-2026
            </li>
            <li>
              U18女子アジアカップ2024（中国2位、決勝79対96対オーストラリア）／張子宇の身長2.20m（個人の公表値）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-secure-back-to-back-fiba-u18-womens-asia-cup-titles
            </li>
            <li>
              U18女子アジアカップ2026（中国3位、オーストラリア優勝、日本2位）：FIBA公式ニュース
              https://www.fiba.basketball/en/news/australia-clinch-third-straight-fiba-u18-womens-asia-cup-title
            </li>
            <li>
              FIBAシニア女子ランキング（中国7位、日本9位）：FIBA公式ランキングページ（2027年1月1日確認）
              https://www.fiba.basketball/en/ranking/women
            </li>
            <li>
              白皮書：RBA『日本青少年篮球发展白皮书 2027』（このサイトで公開）
              /downloads/japan-youth-basketball-whitepaper-2027-cn.pdf
            </li>
            <li>深圳ユースチームの来日交流（2027年2月11日〜16日、実施決定）：RBA編集部の記録。対戦相手・会場は非公表</li>
            <li>数値の照合：RBA編集部「世界ベンチマーク・データ層」（2027年1月1日確認）</li>
          </ol>
          <h2 className={styles.serif}>確認できなかったこと（本文に入れていない）</h2>
          <ul>
            <li>中国バスケットボール協会の登録選手・登録チームの総数（このデスクでは未確認）</li>
            <li>体育学校・クラブ・アカデミー別の育成年代の人数内訳</li>
          </ul>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          この記事を他の言語で読む：<Link className={styles.textLink} href="/zh-cn/media/world-china">简体中文版</Link> ／ <Link className={styles.textLink} href="/ko/media/world">한국어（世界・アジアデスク）</Link>
        </p>
      </div>
      <MediaNextNav current="world-china" />
    </article>
  );
}
